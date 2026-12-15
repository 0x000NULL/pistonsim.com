#!/usr/bin/env node
// Writes lib/engines.generated.json: for each engine in the release's accuracy table, the config
// file and reference figure that data/validation/fleet_reference.csv names for it, and the bore,
// stroke, compression ratio and cam timing of that config. /docs/accuracy/ renders it.
//   node scripts/engine-facts.mjs <extracted release package> > lib/engines.generated.json
// With --check <json>, exits 1 if the committed JSON no longer matches the package.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const pkg = process.argv[2]
if (!pkg || pkg.startsWith('--') || !existsSync(join(pkg, 'data/validation/fleet_reference.csv')))
  throw new Error('engine-facts: pass the extracted release package folder first')

const lines = readFileSync(join(pkg, 'data/validation/fleet_reference.csv'), 'utf8')
  .split(/\r?\n/)
  .filter((l) => l.trim() && !l.startsWith('#'))
const keys = lines[0].split(',')
const validationDir = join(pkg, 'data/validation')
const validationFiles = readdirSync(validationDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) =>
    readdirSync(join(validationDir, d.name)).map((f) => `data/validation/${d.name}/${f}`)
  )

const engines = lines.slice(1).map((line) => {
  const cells = line.split(',')
  // data_notes is the last column, so a comma inside it belongs to it
  const row = Object.fromEntries(
    keys.map((k, i) => [k, i < keys.length - 1 ? cells[i] : cells.slice(i).join(',')])
  )
  const config = JSON.parse(readFileSync(join(pkg, row.config_path), 'utf8'))
  const { geometry: g, valvetrain: v = {} } = config
  if (!g?.cylinders || !g.bore_mm || !g.stroke_mm || !g.compression_ratio)
    throw new Error(
      `engine-facts: ${row.config_path} has no cylinders, bore, stroke or compression ratio`
    )
  // The CSV names a validation entry only where the reference is a digitized measured chart
  const entry = row.data_notes.match(/\bentry (\w+)/)?.[1]
  const validation = entry && validationFiles.find((f) => f.endsWith(`/${entry}.json`))
  if (entry && !validation) throw new Error(`engine-facts: no validation file for entry ${entry}`)
  const cam = {
    intakeDurationDeg: v.intake_cam_duration_deg,
    exhaustDurationDeg: v.exhaust_cam_duration_deg,
    lobeSeparationDeg: v.lobe_separation_angle_deg,
    intakeCenterlineDeg: v.intake_centerline_deg,
  }
  return {
    engine: row.name,
    config: row.config_path,
    slug: row.config_path.replace(/^.*\/|\.json$/g, '').replace(/_/g, '-'),
    cylinders: g.cylinders,
    boreMm: g.bore_mm,
    strokeMm: g.stroke_mm,
    compressionRatio: g.compression_ratio,
    cam: Object.values(cam).every((x) => typeof x === 'number') ? cam : null,
    referenceHpRpm: Number(row.real_hp_rpm),
    referenceTqRpm: Number(row.real_tq_rpm),
    referenceSource: row.data_source,
    referenceNotes: row.data_notes,
    validation: validation ?? null,
  }
})

const json = JSON.stringify(engines, null, 2) + '\n'
const i = process.argv.indexOf('--check')
if (i > 0) {
  // Compare data, not bytes, so `npm run format` reflowing the JSON is not drift
  if (
    JSON.stringify(JSON.parse(readFileSync(process.argv[i + 1], 'utf8'))) !==
    JSON.stringify(engines)
  ) {
    console.error(
      `engine-facts: ${process.argv[i + 1]} does not match the release package; regenerate it`
    )
    process.exit(1)
  }
  console.log('engine-facts: committed facts match the release package')
} else process.stdout.write(json)

#!/usr/bin/env node
// Turns the accuracy report shipped inside a release package into lib/accuracy.generated.json.
//   unzip -p public/downloads/<v>/PISTON-<v>-win64.zip '*/docs/validation/accuracy.generated.md' \
//     | node scripts/release-facts.mjs --version <v> > lib/accuracy.generated.json
// With --check <json>, exits 1 if the committed JSON no longer matches the shipped report.
import { readFileSync } from 'node:fs'

const md = readFileSync(0, 'utf8')
const one = (re, what) => {
  const m = md.match(re)
  if (!m) throw new Error(`release-facts: no ${what} in the report`)
  return m[1]
}
const pct = (s) => (s === '-' ? null : Number(s.replace('%', '')))

const vi = process.argv.indexOf('--version')
const version = vi > 0 ? process.argv[vi + 1] : undefined
if (!version) throw new Error('release-facts: pass --version <release>, the release the report shipped in')

const facts = {
  version,
  generated: one(/Generated \(UTC\):\s*(\S+)/, 'generation date'),
  engines: Number(one(/Engines:\s*(\d+)/, 'engine count')),
  method: {
    correction: one(/\*\*(SAE J\d+) corrected\*\*/, 'correction standard'),
    correctionFactor: Number(one(/corrected\*\* \(factor ([\d.]+)\)/, 'correction factor')),
    pressureKpa: Number(one(/Conditions:\s*([\d.]+) kPa/, 'ambient pressure')),
    temperatureC: Number(one(/Conditions:[^\n]*?, ([\d.]+) C,/, 'ambient temperature')),
    humidityPct: Number(one(/Conditions:[^\n]*?, ([\d.]+)% RH/, 'humidity')),
    sweepFromRpm: Number(one(/Sweep:\s*(\d+) RPM to/, 'sweep start')),
    sweepStepRpm: Number(one(/Sweep:[^\n]*?, (\d+) RPM steps/, 'sweep step')),
  },
  fleet: [...md.matchAll(/^\|\s*(MAPE|RMSE) \(([^)]+)\)\s*\|\s*([\d.]+%)\s*\|\s*([\d.]+%|-)\s*\|$/gm)].map(
    (m) => ({ metric: m[1], population: m[2], power: pct(m[3]), torque: pct(m[4]) })
  ),
  // A '*' after the swept-to RPM marks a peak that landed on the redline (the report's footnote)
  perEngine: [
    ...md.matchAll(
      /^\| ([^|]+?) \| (NA|SC|turbo) \| (\w+) \| (\d+)(\*?) \| (\d+) \| (\d+) \| ([+-]?[\d.]+)% \| (\d+) \| (\d+) \| ([+-]?[\d.]+)% \|$/gm
    ),
  ].map((m) => ({
    engine: m[1], aspiration: m[2], reference: m[3], realHp: +m[6], simHp: +m[7], hpError: +m[8],
    realTq: +m[9], simTq: +m[10], tqError: +m[11], peakAtRedline: m[5] === '*',
  })),
}
// A report this script cannot read must fail loudly, not publish an empty table.
if (facts.fleet.length < 2 || facts.perEngine.length !== facts.engines)
  throw new Error(`release-facts: parsed ${facts.fleet.length} fleet rows, ${facts.perEngine.length}/${facts.engines} engines`)

const json = JSON.stringify(facts, null, 2) + '\n'
const i = process.argv.indexOf('--check')
if (i > 0) {
  // Compare data, not bytes, so `npm run format` reflowing the JSON is not drift
  const committed = JSON.stringify(JSON.parse(readFileSync(process.argv[i + 1], 'utf8')))
  if (committed !== JSON.stringify(facts)) {
    console.error(`release-facts: ${process.argv[i + 1]} does not match the shipped accuracy report; regenerate it`)
    process.exit(1)
  }
  console.log('release-facts: committed facts match the shipped report')
} else process.stdout.write(json)

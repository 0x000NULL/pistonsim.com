import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * The example report on /docs/examples/ford-coyote-50/. `file` is `piston report` output, kept
 * byte for byte as the release binary wrote it; the page reads its figures from that file.
 * When a release ships, regenerate the file with `command` from the new release package.
 */
export const exampleReport = {
  file: '/docs/examples/ford-coyote-50/coyote.html',
  /** Run in the folder the portable ZIP unpacks to */
  command: 'bin\\piston.exe report -c data\\engines\\ford_coyote_50.json -o coyote.html',
  /** What the command printed, unedited */
  console: String.raw`================================================================================
                             PISTON - Report Export
================================================================================
[INFO] Loading: data\engines\ford_coyote_50.json
[INFO] Sweeping to redline: 7500 RPM
[INFO] Running detailed-cycle simulation...
[OK] Report written to: coyote.html
[OK] Peak: 444.1 HP @ 7000 RPM, 394.4 lb-ft @ 4750 RPM`,
}

const KW_PER_HP = 0.745699872 // mechanical horsepower

const decode = (s: string): string =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')

export interface ExampleReport {
  engine: string
  /** The report's header line: version, phase, date generated, correction */
  meta: string
  peaks: { value: string; label: string }[]
  /** [label, value] rows */
  spec: string[][]
  /** Header row first, then one row per RPM */
  curve: string[][]
  /** The report's own SVG chart */
  chart: string
  /** The report's closing note, as HTML */
  disclaimer: string
  /** Peak power in kW and peak torque in N·m, for readers who use metric units */
  metric: { kW: string; nm: string }
}

/** Reads the report's parts from its HTML, which has a fixed layout and no scripts. */
export function readExampleReport(
  html = readFileSync(join(process.cwd(), 'public', exampleReport.file), 'utf8')
): ExampleReport {
  const one = (re: RegExp): string => {
    const m = html.match(re)
    if (!m) throw new Error(`The example report has no match for ${re}`)
    return m[1]
  }
  const rows = (table: string): string[][] =>
    Array.from(table.matchAll(/<tr>([\s\S]*?)<\/tr>/g), (row) =>
      Array.from(row[1].matchAll(/<t[hd][^>]*>([^<]*)<\/t[hd]>/g), (cell) => decode(cell[1]))
    )
  const [spec, curve] = Array.from(html.matchAll(/<table>([\s\S]*?)<\/table>/g), (t) => rows(t[1]))
  const peaks = Array.from(
    html.matchAll(/<div class="v">([^<]*)<\/div><div class="k">([^<]*)<\/div>/g),
    (m) => ({ value: decode(m[1]), label: decode(m[2]) })
  )
  const hp = parseFloat(peaks[0]?.value)
  // N·m comes from the curve table's own row at the torque peak's RPM, not from a conversion
  const torqueRpm = peaks[1]?.label.match(/@ (\d+) RPM/)?.[1]
  const peakRow = curve?.find((r) => r[0] === torqueRpm)
  if (!spec || !peakRow || peaks.length !== 2 || !(hp > 0))
    throw new Error('The example report does not have the expected layout')
  return {
    engine: decode(one(/<h1>([^<]*)<\/h1>/)),
    meta: decode(one(/<div class="meta">([^<]*)<\/div>/)),
    peaks,
    spec,
    curve,
    chart: one(/(<svg[\s\S]*?<\/svg>)/),
    disclaimer: one(/<p class="disclaimer">([\s\S]*?)<\/p>/),
    metric: { kW: (hp * KW_PER_HP).toFixed(1), nm: peakRow[1] },
  }
}

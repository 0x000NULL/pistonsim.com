/**
 * The current PISTON release, as published on this site.
 *
 * The files live in public/downloads/<version>/ and are copied unchanged from the
 * release build. The SHA-256 values must match the .sha256 files next to them;
 * update all of this together when a new release is published.
 */

export interface ReleaseFile {
  /** What the file is, as shown to the user */
  label: string
  /** File name inside public/downloads/<version>/ */
  name: string
  /** Size in bytes */
  bytes: number
  /** Lower-case hex SHA-256 of the file */
  sha256: string
}

export const release = {
  version: '0.1.0-alpha',
  date: '2026-09-23',
  installer: {
    label: 'Windows installer',
    name: 'PISTON-0.1.0-alpha-win64.exe',
    bytes: 6523352,
    sha256: 'd779caa13d3a158777d4f1e04b2711ea311d83453e380724e562359a4e8f6dba',
  } satisfies ReleaseFile,
  portable: {
    label: 'Portable ZIP',
    name: 'PISTON-0.1.0-alpha-win64.zip',
    bytes: 7593182,
    sha256: '7bfda6d91cf9d6da4fefe1ff437dac3a4518478c48d164710fafbd6f77eaa784',
  } satisfies ReleaseFile,
  /** What the release package bundles: files in data/engines and data/fuels, rows in the parts database */
  contents: { engines: 32, parts: 267, fuels: 15, dieselEngines: 3 },
} as const

/** Shown wherever the files were linked while they are not served. */
export const downloadNote = 'The download is down for now. A signed version is coming.'

/** Site-relative URL of a release file */
export function downloadUrl(file: ReleaseFile): string {
  return `/downloads/${release.version}/${file.name}`
}

/** File size in MB, one decimal */
export function sizeMB(file: ReleaseFile): string {
  return (file.bytes / 1_000_000).toFixed(1)
}

/**
 * Accuracy of this release, copied from docs/validation/accuracy.generated.md inside the release
 * package. Never take these from another build: the engine repo's newer report describes
 * unreleased code. Update together with `release` at every release.
 */
export const accuracy = {
  generated: '2026-09-23',
  engines: 22,
  powerMape: 9.8, // %, all 22 engines
  torqueMape: 8.7, // %
  measuredRefs: 2, // LS3 and LT4: GM dyno charts digitized from published images
  worstUnder: -16.2, // Ford Flathead 239, peak power
  worstOver: 35.5, // Honda B18C, peak power
} as const

/** Who publishes PISTON: the publisher, owner and copyright holder named on this site. */
export const PUBLISHER = 'Fimil, Inc.'

/** The per-engine accuracy table as CSV (CC BY 4.0), written by scripts/accuracy-csv.mjs */
export const accuracyCsvUrl = `/data/piston-${release.version}-accuracy.csv`

/** The attribution the CC BY 4.0 licence of the accuracy data asks for */
export const accuracyCredit = `PISTON ${release.version} accuracy data, ${PUBLISHER}`

/** The one definition of PISTON. Every page that defines PISTON uses this text. */
export const definition = `PISTON is a free, physics-based engine simulator and virtual dyno for 64-bit Windows. Describe an engine, run a simulated dyno pull, and get power and torque curves. It is an early alpha (v${release.version.replace(/-.*$/, '')}, released ${release.date}).`

/** The one answer to "Is PISTON free?", taken from the EULA shipped with the release. */
export const freeAnswer =
  'PISTON is free. The end-user licence shipped with each release lets you install and run it on machines you control for any purpose, including commercial work, with no account and no payment. The source code is proprietary: the licence does not allow redistribution, modification or reverse engineering. Each release is governed by the licence text shipped inside it, and there is no paid tier today.'

/** The one accuracy paragraph, built from `accuracy` so the figures live in one place. */
export const accuracyParagraph = `For release ${release.version}, PISTON's simulated peak power differs from the reference figure by ${accuracy.powerMape}% on average across ${accuracy.engines} engines, and peak torque by ${accuracy.torqueMape}%. Individual engines range from ${Math.round(-accuracy.worstUnder)}% under to ${Math.round(accuracy.worstOver)}% over. The comparison covers peak values at wide-open throttle only. Two references are GM dyno charts (LS3 and LT4) digitized from published images; the other ${accuracy.engines - accuracy.measuredRefs} are manufacturer ratings or historical estimates. Curve shape and part throttle are not validated, and nothing is certified.`

/** Platform line shown under download buttons. */
export const platformLine =
  'For 64-bit Windows PCs. There is no Mac, Linux, ChromeOS, Android, iPhone or web version.'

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
  version: '0.2.1-alpha',
  date: '2026-12-24',
  installer: {
    label: 'Windows installer',
    name: 'PISTON-0.2.1-alpha-win64.exe',
    bytes: 5972792,
    sha256: 'fc60f1391eadf9f29c3aa818bab2c40783038d6fb50c35a66b86b51fb4bbad4f',
  } satisfies ReleaseFile,
  portable: {
    label: 'Portable ZIP',
    name: 'PISTON-0.2.1-alpha-win64.zip',
    bytes: 6868843,
    sha256: 'ad44db57bdb7ec834be55f06c1f3af98c2dc3746d57be78956f941a0e49a7860',
  } satisfies ReleaseFile,
  /** What the release package bundles: files in data/engines and data/fuels, rows in the parts database */
  contents: { engines: 32, parts: 266, fuels: 15, dieselEngines: 3 },
} as const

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
  generated: '2026-12-25',
  engines: 22,
  powerMape: 8.7, // %, all 22 engines
  torqueMape: 4.4, // %
  measuredRefs: 3, // LS3, LT4 and K20A: the makers' own charts digitized from published images
  worstUnder: -20.7, // Toyota 2JZ-GTE 3.0L I6, peak power
  worstOver: 34.3, // Ford Flathead V8 239, peak power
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
export const accuracyParagraph = `For release ${release.version}, PISTON's simulated peak power differs from the reference figure by ${accuracy.powerMape}% on average across ${accuracy.engines} engines, and peak torque by ${accuracy.torqueMape}%. Individual engines range from ${Math.round(-accuracy.worstUnder)}% under to ${Math.round(accuracy.worstOver)}% over. The comparison covers peak values at wide-open throttle only. Three references are the makers' own charts (GM for the LS3 and LT4, Honda for the K20A Type R) digitized from published images; the other ${accuracy.engines - accuracy.measuredRefs} are manufacturer ratings or historical estimates. Curve shape and part throttle are not validated, and nothing is certified.`

/** Platform line shown under download buttons. */
export const platformLine =
  'For 64-bit Windows PCs. There is no Mac, Linux, ChromeOS, Android, iPhone or web version.'

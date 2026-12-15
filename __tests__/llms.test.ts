import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import { accuracy, release, sizeMB } from '@/lib/release'

// `npm run build` writes out/llms.txt from app/llms.txt/route.ts. Without a build there is
// nothing to check; after one, the file must exist and carry the figures of lib/release.ts.
const out = join(__dirname, '..', 'out')

;(existsSync(out) ? describe : describe.skip)('out/llms.txt', () => {
  const file = join(out, 'llms.txt')

  it('is written by the static export', () => {
    expect(existsSync(file)).toBe(true)
  })

  it('states the figures of lib/release.ts and no others', () => {
    const text = readFileSync(file, 'utf8')
    const { installer, portable, contents } = release
    for (const figure of [
      `v${release.version.replace(/-.*$/, '')}, released ${release.date}`,
      `${sizeMB(installer)} MB, SHA-256 ${installer.sha256}`,
      `${sizeMB(portable)} MB, SHA-256 ${portable.sha256}`,
      `${accuracy.powerMape}% on average across ${accuracy.engines} engines`,
      `peak torque by ${accuracy.torqueMape}%`,
      `${contents.engines} engine configurations`,
      `${contents.parts}-part catalogue`,
      `${contents.fuels} fuels`,
    ])
      expect(text).toContain(figure)

    expect(text.match(/\b[0-9a-f]{64}\b/g)).toEqual([installer.sha256, portable.sha256])
    const percents = [
      accuracy.powerMape,
      accuracy.torqueMape,
      Math.round(-accuracy.worstUnder),
      Math.round(accuracy.worstOver),
    ].map(String)
    for (const [, n] of text.matchAll(/(\d+(?:\.\d+)?)%/g)) expect(percents).toContain(n)
  })

  it('links only to pages and files the export built', () => {
    const text = readFileSync(file, 'utf8')
    const paths = [...text.matchAll(/\]\(https:\/\/pistonsim\.com(\/[^)#]*)/g)].map((m) => m[1])
    expect(paths.length).toBeGreaterThan(10)
    const built = (p: string): boolean =>
      existsSync(join(out, /\.[a-z0-9]+$/i.test(p) ? p : `${p}index.html`))
    expect(paths.filter((p) => !built(p))).toEqual([])
  })
})

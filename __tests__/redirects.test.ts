import { readFileSync } from 'fs'
import { join } from 'path'
import { downloadUrl, release } from '@/lib/release'

// public/_redirects points /downloads/latest/ at the current release. A release that updates
// lib/release.ts without these lines, or the other way round, fails here.
describe('/downloads/latest/ aliases in public/_redirects', () => {
  const rules = readFileSync(join(__dirname, '..', 'public', '_redirects'), 'utf8')
    .split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter(([from]) => from.startsWith('/downloads/latest/'))

  it('redirect with 302 to the current version of each file and its checksum', () => {
    const expected = [release.installer, release.portable].flatMap((file) =>
      ['', '.sha256'].map((ext) => [
        `/downloads/latest/${file.name.replace(`-${release.version}`, '')}${ext}`,
        `${downloadUrl(file)}${ext}`,
        '302',
      ])
    )
    expect(rules).toEqual(expected)
  })
})

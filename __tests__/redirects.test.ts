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

// The bare folder paths have no index page. Exact 301s send them to /download/; a splat would
// shadow the files inside the folders, so none may exist.
describe('/downloads folder paths in public/_redirects', () => {
  const rules = readFileSync(join(__dirname, '..', 'public', '_redirects'), 'utf8')
    .split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter(([from]) => from.startsWith('/downloads') && !from.startsWith('/downloads/latest/'))

  it('redirect with 301 to /download/, with no splat', () => {
    expect(rules).toEqual(
      [
        '/downloads',
        '/downloads/',
        '/downloads/0.1.0-alpha/',
        `/downloads/${release.version}/`,
      ].map((from) => [from, '/download/', '301'])
    )
  })
})

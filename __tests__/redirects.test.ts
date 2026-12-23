import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import { release } from '@/lib/release'

// The release files are not served for now, so the stable links must not lead anywhere.
describe('release files while the download is down', () => {
  it('have no /downloads/latest/ alias and no file in public/downloads', () => {
    const rules = readFileSync(join(__dirname, '..', 'public', '_redirects'), 'utf8')
    expect(rules).not.toMatch(/^\/downloads\/latest\//m)
    expect(existsSync(join(__dirname, '..', 'public', 'downloads'))).toBe(false)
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
      ['/downloads', '/downloads/', `/downloads/${release.version}/`].map((from) => [
        from,
        '/download/',
        '301',
      ])
    )
  })
})

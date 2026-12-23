/** @jest-environment node */
import { onRequest } from '@/functions/downloads/0.1.0-alpha/[[path]]'
import { release } from '@/lib/release'

describe('the function for /downloads/0.1.0-alpha/', () => {
  it('answers 404 for the installer, the ZIP and their hashes, and lets nothing cache it', () => {
    expect(release.version).toBe('0.1.0-alpha')
    const names = [release.installer, release.portable].flatMap(({ name }) => [
      name,
      `${name}.sha256`,
    ])
    expect(names).toHaveLength(4)
    for (const name of [...names, 'a/deeper/path']) {
      const response = onRequest({ params: { path: name.split('/') } })
      expect(response.status).toBe(404)
      expect(response.headers.get('cache-control')).toBe('no-store')
    }
  })

  it('sends the bare folder to /download/', () => {
    for (const path of [undefined, [], '']) {
      const response = onRequest({ params: { path } })
      expect(response.status).toBe(301)
      expect(response.headers.get('location')).toBe('/download/')
    }
  })
})

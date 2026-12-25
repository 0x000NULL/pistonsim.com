/** @jest-environment node */
import { onRequest } from '@/functions/downloads/0.1.0-alpha/[[path]]'

describe('the function for /downloads/0.1.0-alpha/', () => {
  it('answers 404 for the installer, the ZIP and their hashes, and lets nothing cache it', () => {
    const names = ['exe', 'zip'].flatMap((ext) => [
      `PISTON-0.1.0-alpha-win64.${ext}`,
      `PISTON-0.1.0-alpha-win64.${ext}.sha256`,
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

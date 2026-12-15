/**
 * @jest-environment node
 */
import { onRequestPost, validateShopApplication } from '@/functions/api/newsletter'

const application = {
  type: 'shop-application',
  name: '  Pat Doe ',
  shop: 'Doe Racing',
  email: 'pat@example.com',
  dyno: 'engine',
  build: 'LS3, ported heads and a bigger cam, on E85',
  consent: true,
  website: '',
}

describe('validateShopApplication', () => {
  it('accepts a complete application and trims the answers', () => {
    expect(validateShopApplication(application)).toEqual({
      application: {
        name: 'Pat Doe',
        shop: 'Doe Racing',
        email: 'pat@example.com',
        dyno: 'engine',
        build: 'LS3, ported heads and a bigger cam, on E85',
      },
    })
  })

  it.each([
    ['no name', { name: '   ' }],
    ['a name over 100 characters', { name: 'x'.repeat(101) }],
    ['a line break in the shop name', { shop: 'Doe Racing\nBcc: someone@example.com' }],
    ['no shop name', { shop: undefined }],
    ['an invalid email', { email: 'pat@' }],
    ['an email that is not a string', { email: ['pat@example.com'] }],
    ['an unknown dyno type', { dyno: 'hub' }],
    ['no build description', { build: '' }],
    ['a build description over 2,000 characters', { build: 'x'.repeat(2001) }],
    ['no consent to publish', { consent: false }],
    ['consent sent as a string', { consent: 'true' }],
  ])('rejects %s', (_, change) => {
    expect(validateShopApplication({ ...application, ...change })).toHaveProperty('error')
  })
})

describe('POST /api/newsletter with type shop-application', () => {
  const fetchMock = jest.fn()
  let client = 0

  // Each request comes from its own address, so the per-IP rate limit never interferes
  const post = (body: unknown): Promise<Response> =>
    onRequestPost({
      request: new Request('https://pistonsim.com/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': `203.0.113.${++client}`,
        },
        body: JSON.stringify(body),
      }),
      env: { RESEND_API_KEY: 'test-key', RESEND_AUDIENCE_ID: 'test-audience' },
      waitUntil: () => {},
    })

  beforeEach(() => {
    fetchMock.mockReset()
    global.fetch = fetchMock
  })

  it('emails a valid application to the support inbox through Resend', async () => {
    fetchMock.mockResolvedValue(new Response('{"id":"1"}', { status: 200 }))

    const res = await post(application)

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ success: true, message: 'Application sent.' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://api.resend.com/emails')
    const email = JSON.parse(init.body)
    expect(email).toMatchObject({
      to: ['support@pistonsim.com'],
      reply_to: 'pat@example.com',
      subject: 'Validation partner application: Doe Racing',
    })
    for (const line of ['Name: Pat Doe', 'Shop: Doe Racing', 'Dyno: engine', application.build])
      expect(email.text).toContain(line)
  })

  it('sends nothing for a filled honeypot, and still answers success', async () => {
    const res = await post({ ...application, website: 'https://spam.example' })

    expect(res.status).toBe(200)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects an invalid application with 400 and sends nothing', async () => {
    const res = await post({ ...application, consent: false })

    expect(res.status).toBe(400)
    expect((await res.json()).error).toMatch(/published in full/)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reports a Resend failure instead of claiming success', async () => {
    fetchMock.mockResolvedValue(new Response('{"message":"domain not verified"}', { status: 403 }))
    jest.spyOn(console, 'error').mockImplementation(() => {})

    const res = await post(application)

    expect(res.status).toBe(502)
    expect((await res.json()).success).toBe(false)
  })

  it('still treats a body without the type as a newsletter signup', async () => {
    fetchMock.mockResolvedValue(new Response('{"id":"1"}', { status: 200 }))

    await post({ email: 'pat@example.com' })

    expect(fetchMock.mock.calls[0][0]).toBe('https://api.resend.com/contacts')
  })
})

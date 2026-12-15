'use client'

import { useState, FormEvent } from 'react'
import { FiSend, FiCheck, FiAlertTriangle } from '@/lib/icons'

const NOT_SENT = 'Your application was not sent. Please try again, or email support@pistonsim.com.'

const field = `
  w-full px-4 py-3 bg-background-secondary border-2 border-dashed border-border
  hover:border-border-hover text-text-primary placeholder-text-tertiary rounded-lg
  transition-colors duration-200 focus:outline-none focus:border-accent-primary font-body
`
const label = 'block font-mono text-sm text-text-primary mb-2'

/**
 * The /shops/ validation-partner application. It posts to the newsletter Pages Function with
 * `type: 'shop-application'`, which validates the answers again and emails them to the
 * support inbox. The browser checks required fields and lengths before sending.
 */
export default function ShopApplicationForm(): React.ReactElement {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setStatus('sending')
    setError(null)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'shop-application',
          name: form.get('name'),
          shop: form.get('shop'),
          email: form.get('email'),
          dyno: form.get('dyno'),
          build: form.get('build'),
          consent: form.get('consent') === 'yes',
          website: form.get('website'),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus('sent')
        return
      }
      setError(data.error || NOT_SENT)
    } catch {
      setError(NOT_SENT)
    }
    setStatus('idle')
  }

  return (
    <>
      {/* Mounted from the start, so screen readers announce the message when it appears */}
      <div role="status">
        {status === 'sent' && (
          <div className="flex items-start gap-3 p-6 border-2 border-dashed border-accent-primary text-text-primary">
            <FiCheck className="w-5 h-5 mt-1 flex-shrink-0 text-green-500" aria-hidden="true" />
            <p>
              Application sent. No confirmation email is sent automatically. If we can use your
              build, we will reply to the email address you gave.
            </p>
          </div>
        )}
      </div>
      <form
        id="shop-application"
        hidden={status === 'sent'}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label htmlFor="shop-name" className={label}>
            Your name
          </label>
          <input
            id="shop-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="shop-shop" className={label}>
            Shop name
          </label>
          <input
            id="shop-shop"
            name="shop"
            required
            maxLength={100}
            autoComplete="organization"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="shop-email" className={label}>
            Email
          </label>
          <input
            id="shop-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
          />
        </div>
        <fieldset>
          <legend className={label}>Dyno</legend>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-text-secondary">
            {[
              ['engine', 'Engine dyno'],
              ['chassis', 'Chassis dyno'],
              ['none', 'No dyno'],
            ].map(([value, text]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input type="radio" name="dyno" value={value} required />
                {text}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="shop-build" className={label}>
            The build
          </label>
          <textarea
            id="shop-build"
            name="build"
            required
            maxLength={2000}
            rows={5}
            aria-describedby="shop-build-hint"
            className={field}
          />
          <p id="shop-build-hint" className="text-text-tertiary text-sm mt-2">
            The engine, the parts and the fuel, and when it is due on the dyno. Up to 2,000
            characters.
          </p>
        </div>
        <label className="flex items-start gap-3 text-text-secondary">
          <input type="checkbox" name="consent" value="yes" required className="mt-1.5" />
          <span>
            I agree that if this build becomes a validation result, it is published in full,
            whatever it shows: the engine config, the prediction, the shop that ran the dyno and the
            dyno sheet. I will get my customer&apos;s agreement before the prediction is locked.
          </span>
        </label>
        {/* Honeypot: hidden from people and screen readers; the Function ignores a filled one */}
        <div aria-hidden="true" className="absolute -left-[10000px] w-px h-px overflow-hidden">
          <label htmlFor="shop-website">Leave this empty</label>
          <input id="shop-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {error && (
          <div className="flex items-start gap-2 text-red-500 text-sm" role="alert">
            <FiAlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-primary hover:bg-accent-secondary text-white font-display font-semibold rounded-lg transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-primary"
        >
          <FiSend className="w-4 h-4" aria-hidden="true" />
          {status === 'sending' ? 'Sending...' : 'Send application'}
        </button>
      </form>
    </>
  )
}

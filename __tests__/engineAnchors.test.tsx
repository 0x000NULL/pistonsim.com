/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from 'react-dom/server'
import AccuracyPage from '@/app/docs/accuracy/page'
import facts from '@/lib/accuracy.generated.json'
import engines from '@/lib/engines.generated.json'

// next.config.ts sets trailingSlash; next/link reads it from here, so links render as exported
process.env.__NEXT_TRAILING_SLASH = 'true'

describe('/docs/accuracy/ engine anchors', () => {
  const html = renderToStaticMarkup(<AccuracyPage />)

  it('has config facts for exactly the engines in the accuracy table', () => {
    expect(engines.map((e) => e.engine)).toEqual(facts.perEngine.map((e) => e.engine))
  })

  it.each(engines.map((e) => [e.engine, e.slug]))(
    '%s has exactly one anchor, linked from its table row',
    (_, slug) => {
      expect(html.split(`id="engine-${slug}"`)).toHaveLength(2)
      expect(html).toContain(`href="#engine-${slug}"`)
    }
  )
})

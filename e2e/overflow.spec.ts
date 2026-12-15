import { test, expect } from '@playwright/test'

// Long breadcrumbs, doc tables and code blocks must scroll or wrap inside the page, not widen it
const PAGES = [
  '/',
  '/download/',
  '/vs/',
  '/faq/',
  '/docs/',
  '/docs/cli/',
  '/docs/accuracy/',
  '/docs/examples/ford-coyote-50/',
  '/docs/physics/thermodynamics/',
  '/docs/physics/volumetric-efficiency/',
]

test.use({ viewport: { width: 375, height: 800 } })

for (const path of PAGES)
  test(`${path} is no wider than a 375 px screen`, async ({ page }) => {
    await page.goto(path)
    const width = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(width).toBeLessThanOrEqual(375)
  })

import { test, expect } from '@playwright/test'

// A <button> may hold only phrasing content, so the accordions put the heading around the
// button: <h2><button aria-expanded aria-controls>…</button></h2>.
for (const path of ['/docs/', '/help/']) {
  test(`${path} has no heading inside a button`, async ({ page }) => {
    await page.goto(path)
    const toggles = page.locator('main button[aria-expanded]')
    await expect(toggles.first()).toBeAttached()

    await expect(page.locator('button :is(h1, h2, h3, h4, h5, h6)')).toHaveCount(0)
    await expect(page.locator('main :is(h2, h3) > button[aria-expanded]')).toHaveCount(
      await toggles.count()
    )
  })
}

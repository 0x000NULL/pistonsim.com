import { test, expect, type Page } from '@playwright/test'

/** The crank-angle readout of the homepage's piston animation */
const crankAngle = (page: Page) =>
  page.getByText('CRANK °').locator('xpath=following-sibling::span[1]')

/** True when the readout holds one value over about half a second (it changes every frame while running) */
async function isStill(page: Page): Promise<boolean> {
  const seen = new Set<string | null>()
  for (let i = 0; i < 5; i++) {
    seen.add(await crankAngle(page).textContent())
    await page.waitForTimeout(120)
  }
  return seen.size === 1
}

/** Wait until React has hydrated the animation's controls */
async function waitForHydration(page: Page) {
  await page.waitForFunction(() => {
    const button = document.querySelector('button[aria-label="Increase RPM"]')
    return !!button && Object.keys(button).some((key) => key.startsWith('__reactFiber'))
  })
}

test.describe('Piston animation', () => {
  test('runs only while on screen and while the tab is visible', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)

    // Below the fold at the top of the page: no frames
    expect(await isStill(page)).toBe(true)

    await crankAngle(page).scrollIntoViewIfNeeded()
    await expect.poll(() => isStill(page)).toBe(false)

    // The observer reports asynchronously, so poll; smooth scrolling would keep it in view longer
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect.poll(() => isStill(page)).toBe(true)

    // A hidden tab stops it too
    await crankAngle(page).scrollIntoViewIfNeeded()
    await expect.poll(() => isStill(page)).toBe(false)
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await expect.poll(() => isStill(page)).toBe(true)
  })

  test('starts paused under reduced motion; its controls still work', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await waitForHydration(page)

    const run = page.getByRole('button', { name: 'RUN', exact: true })
    await run.scrollIntoViewIfNeeded()
    await expect(run).toBeVisible()
    expect(await isStill(page)).toBe(true)

    await page.getByRole('button', { name: 'Increase RPM' }).click()
    await expect(page.getByText('1000 RPM')).toBeVisible()

    await run.click()
    await expect(page.getByRole('button', { name: 'PAUSE', exact: true })).toBeVisible()
    await expect.poll(() => isStill(page)).toBe(false)
  })
})

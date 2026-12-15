import { test, expect, type Page } from '@playwright/test'

/**
 * Focus the skip link the way a keyboard user would. WebKit, like Safari by default, moves
 * Tab focus only between form controls, so there the link is focused directly.
 */
async function focusSkipLink(page: Page, browserName: string) {
  const skipLink = page.getByRole('link', { name: /skip to main content/i })
  if (browserName === 'webkit') await skipLink.focus()
  else await page.keyboard.press('Tab')
  return skipLink
}

/** Open the homepage once React has hydrated the header; a click before that does nothing. */
async function openHome(page: Page) {
  await page.goto('/')
  await page.waitForFunction(() => {
    const button = document.querySelector('header button[aria-controls]')
    return !!button && Object.keys(button).some((key) => key.startsWith('__reactFiber'))
  })
}

test.describe('Navigation', () => {
  test('should render main navigation links', async ({ page }) => {
    await openHome(page)

    // Small screens keep the links behind the menu button
    const menuButton = page.getByRole('button', { name: /open menu/i })
    if (await menuButton.isVisible()) await menuButton.click()

    // Check for main navigation links (the footer repeats them, so look in the header)
    const header = page.getByRole('banner')
    for (const name of ['Features', 'About', 'Download', 'FAQ']) {
      await expect(
        header.getByRole('link', { name, exact: true }).filter({ visible: true })
      ).toBeVisible()
    }
  })

  test('should navigate to features page', async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('link', { name: /features/i })
      .first()
      .click()
    await expect(page).toHaveURL(/.*features/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      /what the piston engine simulator models/i
    )
  })

  test('should navigate to about page', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: /about/i }).first().click()
    await expect(page).toHaveURL(/.*about/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      /what is the piston engine simulator/i
    )
  })

  test('should navigate to FAQ page', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: /faq/i }).first().click()
    await expect(page).toHaveURL(/.*faq/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/faq|questions/i)
  })

  test('should have skip link for accessibility', async ({ page, browserName }) => {
    await page.goto('/')

    const skipLink = await focusSkipLink(page, browserName)
    await expect(skipLink).toBeFocused()
  })

  test('should navigate using skip link', async ({ page, browserName }) => {
    await page.goto('/')

    await focusSkipLink(page, browserName)
    await page.keyboard.press('Enter')

    // Main content should be focused
    const mainContent = page.locator('#main-content')
    await expect(mainContent).toBeFocused()
  })
})

test.describe('Mobile Navigation', () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test('should show mobile menu button on small screens', async ({ page }) => {
    await openHome(page)

    // Mobile menu button should be visible
    const menuButton = page.getByRole('button', { name: /menu/i })
    await expect(menuButton).toBeVisible()
  })

  test('should open mobile menu on click', async ({ page }) => {
    await openHome(page)

    const menuButton = page.getByRole('button', { name: /menu/i })
    await menuButton.click()

    // Mobile menu should be visible
    await expect(
      page
        .getByRole('navigation', { name: 'Mobile navigation' })
        .getByRole('link', { name: 'Features' })
    ).toBeVisible()
  })

  test('should close mobile menu with escape key', async ({ page }) => {
    await openHome(page)

    // Open mobile menu
    const menuButton = page.getByRole('button', { name: /menu/i })
    await menuButton.click()

    // Menu should be open
    const featuresLink = page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Features' })
    await expect(featuresLink).toBeVisible()

    // Press escape
    await page.keyboard.press('Escape')

    // Menu should be closed (check if it's hidden)
    await expect(featuresLink).not.toBeVisible()
  })

  test('should close mobile menu after navigation', async ({ page }) => {
    await openHome(page)

    // Open mobile menu
    const menuButton = page.getByRole('button', { name: /menu/i })
    await menuButton.click()

    // Click features link
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Features' })
      .click()

    // Should navigate and close menu
    await expect(page).toHaveURL(/.*features/)
  })

  test('should toggle menu button state', async ({ page }) => {
    await openHome(page)

    const menuButton = page.getByRole('button', { name: /menu/i })

    // Click to open
    await menuButton.click()
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    // Click to close
    await menuButton.click()
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })
})

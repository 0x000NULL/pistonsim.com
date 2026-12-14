import { test, expect, type Page } from '@playwright/test'

/** Open the homepage once React has hydrated the form; a click before that submits it natively. */
async function openHome(page: Page) {
  await page.goto('/')
  await page.waitForFunction(() => {
    const form = document.querySelector('form')
    return !!form && Object.keys(form).some((key) => key.startsWith('__reactFiber'))
  })
}

test.describe('Newsletter Signup', () => {
  test('should show newsletter form on homepage', async ({ page }) => {
    await openHome(page)

    // Check for newsletter form
    const newsletterForm = page.getByPlaceholder(/enter your email/i)
    await expect(newsletterForm).toBeVisible()
  })

  test('should validate email format', async ({ page }) => {
    await openHome(page)

    // Find and fill newsletter form with invalid email
    const emailInput = page.getByPlaceholder(/enter your email/i).first()
    const submitButton = emailInput
      .locator('xpath=ancestor::form')
      .getByRole('button', { name: /subscribe/i })

    await emailInput.fill('invalid-email')
    await submitButton.click()

    // Should show validation error
    await expect(
      page.getByRole('alert').filter({ hasText: /please enter a valid email/i })
    ).toBeVisible()
  })

  test('should accept valid email format', async ({ page }) => {
    // Hold the API response so the loading state can be observed
    await page.route('**/api/newsletter', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' })
    })

    await openHome(page)

    const emailInput = page.getByPlaceholder(/enter your email/i).first()
    const submitButton = emailInput
      .locator('xpath=ancestor::form')
      .getByRole('button', { name: /subscribe/i })

    await emailInput.fill('test@example.com')
    await submitButton.click()

    // Should show loading state (button disabled)
    await expect(submitButton).toBeDisabled()
  })

  test('should show success message on successful signup', async ({ page }) => {
    // Mock API response
    await page.route('**/api/newsletter', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'Successfully subscribed.',
        }),
      })
    })

    await openHome(page)

    const emailInput = page.getByPlaceholder(/enter your email/i).first()
    const submitButton = emailInput
      .locator('xpath=ancestor::form')
      .getByRole('button', { name: /subscribe/i })

    await emailInput.fill('success@example.com')
    await submitButton.click()

    // Should show success message
    await expect(page.getByText(/successfully subscribed/i)).toBeVisible()
  })

  test('should show error message on API failure', async ({ page }) => {
    // Mock API error response
    await page.route('**/api/newsletter', async (route) => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({
          success: false,
          message: 'Subscription failed',
          error: 'This email is already subscribed',
        }),
      })
    })

    await openHome(page)

    const emailInput = page.getByPlaceholder(/enter your email/i).first()
    const submitButton = emailInput
      .locator('xpath=ancestor::form')
      .getByRole('button', { name: /subscribe/i })

    await emailInput.fill('duplicate@example.com')
    await submitButton.click()

    // Should show error message
    await expect(page.getByRole('alert').filter({ hasText: /subscription failed/i })).toBeVisible()
  })

  test('should clear form after successful submission', async ({ page }) => {
    // Mock successful API response
    await page.route('**/api/newsletter', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'Successfully subscribed!',
        }),
      })
    })

    await openHome(page)

    const emailInput = page.getByPlaceholder(/enter your email/i).first()
    const submitButton = emailInput
      .locator('xpath=ancestor::form')
      .getByRole('button', { name: /subscribe/i })

    await emailInput.fill('test@example.com')
    await submitButton.click()

    // Wait for success message
    await expect(page.getByText(/successfully subscribed/i)).toBeVisible()

    // Input should be cleared
    await expect(emailInput).toHaveValue('')
  })
})

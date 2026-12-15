import { test, expect } from '@playwright/test'

test.describe('Shop application', () => {
  test('sends the answers to the Function and says no confirmation email is sent', async ({
    page,
  }) => {
    let sent: Record<string, unknown> | null = null
    await page.route('**/api/newsletter', async (route) => {
      sent = route.request().postDataJSON()
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Application sent.' }),
      })
    })

    await page.goto('/shops/')
    // A click before React hydrates the form would submit it natively
    await page.waitForFunction(() => {
      const form = document.getElementById('shop-application')
      return !!form && Object.keys(form).some((key) => key.startsWith('__reactFiber'))
    })

    await page.getByLabel('Your name').fill('Pat Doe')
    await page.getByLabel('Shop name').fill('Doe Racing')
    await page.getByLabel('Email', { exact: true }).fill('pat@example.com')
    await page.getByLabel('Engine dyno').check()
    await page.getByLabel('The build').fill('LS3 with ported heads, on E85')
    await page.getByLabel(/published in full/).check()
    await page.getByRole('button', { name: 'Send application' }).click()

    await expect(page.getByRole('status').filter({ hasText: 'Application sent' })).toContainText(
      'No confirmation email is sent'
    )
    expect(sent).toMatchObject({
      type: 'shop-application',
      name: 'Pat Doe',
      shop: 'Doe Racing',
      email: 'pat@example.com',
      dyno: 'engine',
      consent: true,
      website: '',
    })
  })
})

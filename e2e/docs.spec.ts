import { test, expect } from '@playwright/test'
import { release } from '../lib/release'

test('the docs hub leads to a docs page, and its next link to the following one', async ({
  page,
}) => {
  await page.goto('/docs/')
  await page.getByRole('main').getByRole('link', { name: 'Quick start', exact: true }).click()

  await expect(page).toHaveURL(/\/docs\/quick-start\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PISTON Quickstart')
  await expect(
    page.getByText(`Applies to the PISTON engine simulator ${release.version} (${release.date}).`, {
      exact: false,
    })
  ).toBeVisible()

  await page
    .getByRole('navigation', { name: 'Previous and next pages' })
    .getByRole('link', { name: /Engine configuration/ })
    .click()
  await expect(page).toHaveURL(/\/docs\/engine-configuration\/$/)
})

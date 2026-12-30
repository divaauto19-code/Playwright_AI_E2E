import { expect, test } from '@playwright/test'

test("Test Run @master", async ({ page }) => {
    await page.goto('http://localhost/opencart/upload/')
    const MyAccountHeading = page.getByRole('heading', { name: 'My Account', exact: true })
    expect(MyAccountHeading).toBeVisible()


    await page.waitForTimeout(3000)
})
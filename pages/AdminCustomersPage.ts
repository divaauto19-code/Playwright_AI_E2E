import { Page, Locator } from '@playwright/test'

export class AdminCustomersPage {
  private readonly page: Page
  private readonly usernameInput: Locator
  private readonly passwordInput: Locator
  private readonly loginButton: Locator

  constructor(page: Page) {
    this.page = page
    this.usernameInput = page.getByRole('textbox', { name: 'Username' })
    this.passwordInput = page.getByRole('textbox', { name: 'Password' })
    this.loginButton = page.getByRole('button', { name: /Login/ })
  }

  /**
   * Opens the Admin Portal and signs in with the configured administrator credentials.
   * @param adminUrl - Admin Portal URL
   * @param username - Administrator username
   * @param password - Administrator password
   */
  async login(adminUrl: string, username: string, password: string): Promise<void> {
    await this.page.goto(adminUrl)
    await this.usernameInput.fill(username)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
    await this.page.waitForURL(url => url.searchParams.get('route') === 'common/dashboard')

    const securityNoticeClose = this.page.locator('#modal-security .close')
    if (await securityNoticeClose.isVisible()) {
      await securityNoticeClose.click()
    }
  }

  /**
   * Navigates to the Customers list from the Admin sidebar.
   */
  async navigateToCustomers(): Promise<void> {
    await this.page.locator('#menu-customer > a').click()
    await this.page.locator('#menu-customer a[href*="route=customer/customer&"]').click()
    await this.page.waitForURL(url => url.searchParams.get('route') === 'customer/customer')
  }

  /**
   * Searches the Admin customer list by email.
   * @param email - Unique customer email address
   */
  async searchByEmail(email: string): Promise<void> {
    await this.page.locator('#input-email').fill(email)
    await this.page.locator('#button-filter').click()
    await this.page.locator('#form-customer tbody tr').first().waitFor()
  }

  /**
   * Returns the Admin table row matching the customer email.
   * @param email - Unique customer email address
   * @returns Matching customer row locator
   */
  getCustomerRow(email: string): Locator {
    return this.page.locator('#form-customer tbody tr').filter({ hasText: email })
  }
}

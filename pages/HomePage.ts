import { Page, Locator } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly linkMyAccount: Locator;
  private readonly linkRegister: Locator;
  private readonly linkLogin: Locator;

  constructor(page: Page) {
  this.page = page;

  // Initialize locators with Playwright preferred selectors
  const accountNavigation = page.locator('#top-links');
  this.linkMyAccount = accountNavigation.getByRole('link', { name: /My Account/ });
  this.linkRegister = accountNavigation.getByRole('link', { name: 'Register' });
  this.linkLogin = accountNavigation.getByRole('link', { name: 'Login' });
  }

  /**
  * Clicks the My Account link to open the dropdown
  */
  async clickMyAccount(): Promise<void> {
  await this.linkMyAccount.click();
  }

  /**
  * Clicks the Register link from the My Account dropdown
  */
  async clickRegister(): Promise<void> {
  await this.linkRegister.click();
  }

  /**
  * Clicks the Login link from the My Account dropdown
  */
  async clickLogin(): Promise<void> {
  await this.linkLogin.click();
  }

  /**
  * Verifies that the My Account link is visible
  * @returns Promise<boolean> - true if the My Account link is visible
  */
  async isMyAccountLinkVisible(): Promise<boolean> {
  try {
  return await this.linkMyAccount.isVisible();
  } catch (error) {
  console.log(`Error checking My Account link: ${error}`);
  return false;
  }
  }
}

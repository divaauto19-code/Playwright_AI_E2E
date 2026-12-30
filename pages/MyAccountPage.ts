import { Page, Locator, expect } from '@playwright/test';

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly headingMyAccount: Locator;
  private readonly linkLogout: Locator;
  private readonly linkLogin: Locator;
  private readonly linkRegister: Locator;
  private readonly linkMyAccountNav: Locator;

  constructor(page: Page) {
  this.page = page;

  // Initialize locators with Playwright preferred selectors
  this.headingMyAccount = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
  this.linkLogout = page.getByRole('link', { name: 'Logout' });
  this.linkLogin = page.getByRole('link', { name: 'Login' });
  this.linkRegister = page.getByRole('link', { name: 'Register' });
  this.linkMyAccountNav = page.getByRole('link', { name: 'My Account' });
  }

  /**
  * Verifies that the My Account page is displayed
  * @returns Promise<boolean> - true if the My Account heading is visible
  */
  async isMyAccountPageExists(): Promise<boolean> {
  try {
  return await this.headingMyAccount.isVisible();
  } catch (error) {
  console.log(`Error checking My Account page: ${error}`);
  return false;
  }
  }

  /**
  * Verifies that the Logout link is available (indicating logged-in state)
  * @returns Promise<boolean> - true if the Logout link is visible
  */
  async isLogoutLinkVisible(): Promise<boolean> {
  try {
  return await this.linkLogout.isVisible();
  } catch (error) {
  console.log(`Error checking Logout link: ${error}`);
  return false;
  }
  }
}

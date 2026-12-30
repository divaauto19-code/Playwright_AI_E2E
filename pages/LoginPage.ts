import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly txtEmail: Locator;
  private readonly txtPassword: Locator;
  private readonly btnLogin: Locator;
  private readonly headingReturningCustomer: Locator;
  private readonly warningMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with Playwright preferred selectors
    this.txtEmail = page.getByLabel('E-Mail Address');
    this.txtPassword = page.getByLabel('Password');
    this.btnLogin = page.getByRole('button', { name: 'Login', exact: true });
    this.headingReturningCustomer = page.getByRole('heading', { name: 'Returning Customer' });
    this.warningMessage = page.getByText('Warning: No match for E-Mail Address and/or Password.', { exact: true });
  }

  /**
   * Fills the login fields
   * @param email - Email address to enter
   * @param password - Password to enter
   */
  async fillCredentials(email: string, password: string): Promise<void> {
    await this.txtEmail.fill(email);
    await this.txtPassword.fill(password);
  }

  /**
   * Submits the login form
   */
  async submitLogin(): Promise<void> {
    await this.btnLogin.click();
  }

  /**
   * Verifies that the returning-customer login form is displayed
   * @returns Promise<boolean> - true if the login form heading is visible
   */
  async isLoginPageDisplayed(): Promise<boolean> {
    try {
      return await this.headingReturningCustomer.isVisible();
    } catch (error) {
      console.log(`Error checking login page: ${error}`);
      return false;
    }
  }

  /**
   * Verifies that OpenCart displayed the invalid-credentials warning
   * @returns Promise<boolean> - true if the warning is visible
   */
  async isInvalidCredentialsWarningDisplayed(): Promise<boolean> {
    try {
      return await this.warningMessage.isVisible();
    } catch (error) {
      console.log(`Error checking login warning: ${error}`);
      return false;
    }
  }
}

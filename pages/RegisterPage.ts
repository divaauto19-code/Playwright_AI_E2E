import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly txtFirstName: Locator;
  private readonly txtLastName: Locator;
  private readonly txtEmail: Locator;
  private readonly txtTelephone: Locator;
  private readonly txtPassword: Locator;
  private readonly txtPasswordConfirm: Locator;
  private readonly chkPrivacyPolicy: Locator;
  private readonly btnContinue: Locator;
  private readonly headingRegisterAccount: Locator;
  private readonly txtSuccessMessage: Locator;
  private readonly linkMyAccount: Locator;
  private readonly linkLogout: Locator;
  private readonly linkContinue: Locator;

  constructor(page: Page) {
  this.page = page;

  // Initialize locators with Playwright preferred selectors
  this.txtFirstName = page.getByLabel('First Name');
  this.txtLastName = page.getByLabel('Last Name');
  this.txtEmail = page.getByLabel('E-Mail');
  this.txtTelephone = page.getByLabel('Telephone');
  this.txtPassword = page.locator('#input-password');
  this.txtPasswordConfirm = page.locator('#input-confirm');
  this.chkPrivacyPolicy = page.locator('input[name="agree"]');
  this.btnContinue = page.getByRole('button', { name: 'Continue' });
  this.headingRegisterAccount = page.getByRole('heading', { name: 'Register Account' });
  this.txtSuccessMessage = page.getByText('Your Account Has Been Created!');
  this.linkMyAccount = page.locator('#top-links').getByRole('link', { name: /My Account/ });
  this.linkLogout = page.getByRole('link', { name: 'Logout' });
  this.linkContinue = page.getByRole('link', { name: 'Continue', exact: true });
  }

  /**
  * Fills the First Name field
  * @param firstName - First name to enter
  */
  async setFirstName(firstName: string): Promise<void> {
  await this.txtFirstName.fill(firstName); 
  }

  /**
  * Fills the Last Name field
  * @param lastName - Last name to enter
  */
  async setLastName(lastName: string): Promise<void> {
  await this.txtLastName.fill(lastName);
  }

  /**
  * Fills the E-Mail field
  * @param email - Email address to enter
  */
  async setEmail(email: string): Promise<void> {
  await this.txtEmail.fill(email);
  }

  /**
  * Fills the Telephone field
  * @param telephone - Telephone number to enter
  */
  async setTelephone(telephone: string): Promise<void> {
  await this.txtTelephone.fill(telephone);
  }

  /**
  * Fills the Password field
  * @param password - Password to enter
  */
  async setPassword(password: string): Promise<void> {
  await this.txtPassword.fill(password);
  }

  /**
  * Fills the Password Confirmation field
  * @param passwordConfirm - Password confirmation to enter
  */
  async setPasswordConfirm(passwordConfirm: string): Promise<void> {
  await this.txtPasswordConfirm.fill(passwordConfirm);
  }

  /**
  * Accepts the Privacy Policy checkbox
  */
  async acceptPrivacyPolicy(): Promise<void> {
  if (!(await this.chkPrivacyPolicy.isChecked())) {
  await this.chkPrivacyPolicy.check();
  }
  }

  /**
  * Verifies that the success message is displayed
  * @returns Promise<boolean> - true if the success message is visible
  */
  async isSuccessMessageDisplayed(): Promise<boolean> {
  try {
  await this.txtSuccessMessage.waitFor({ state: 'visible' });
  return await this.txtSuccessMessage.isVisible();
  } catch (error) {
  console.log(`Error checking success message: ${error}`);
  return false;
  }
  }

  /**
  * Submits the registration form by clicking Continue
  * @returns Promise<boolean> - true if the button was clickable
  */
  async submitRegistration(): Promise<boolean> {
  await this.btnContinue.click();
  return true;
  }

  /**
  * Waits for the registration success page to load
  */
  async waitForRegistrationSuccess(): Promise<void> {
  await this.page.waitForURL(url => url.searchParams.get('route') === 'account/success');
  }

  /**
  * Verifies that registration navigated to the success page
  * @returns Promise<boolean> - true if the success page is displayed
  */
  async isRegistrationSuccessPage(): Promise<boolean> {
  return new URL(this.page.url()).searchParams.get('route') === 'account/success';
  }

  /**
  * Continues from the registration success page to the account page
  */
  async continueToMyAccount(): Promise<void> {
  await this.linkContinue.click();
  }

  /**
  * Fills all registration fields with the provided data
  * @param firstName - First name
  * @param lastName - Last name
  * @param email - Email address
  * @param telephone - Telephone number
  * @param password - Password
  */
  async fillRegistrationForm(
  firstName: string,
  lastName: string,
  email: string,
  telephone: string,
  password: string
  ): Promise<void> {
  await this.setFirstName(firstName);
  await this.setLastName(lastName);
  await this.setEmail(email);
  await this.setTelephone(telephone);
  await this.setPassword(password);
  await this.setPasswordConfirm(password);
  }

  /**
  * Verifies that the Register Account heading is displayed
  * @returns Promise<boolean> - true if the heading is visible
  */
  async isRegisterPageDisplayed(): Promise<boolean> {
  try {
  await this.headingRegisterAccount.waitFor({ state: 'visible' });
  return await this.headingRegisterAccount.isVisible();
  } catch (error) {
  console.log(`Error checking register page: ${error}`);
  return false;
  }
  }

  /**
  * Verifies that the My Account link is available in the navigation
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

/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to the application URL
 * 2) Navigate to My Account -> Register
 * 3) Verify that the registration page is displayed
 * 4) Generate a unique customer email
 * 5) Enter valid values for all registration fields
 * 6) Accept the Privacy Policy
 * 7) Submit the registration form
 * 8) Verify that registration succeeds
 * 9) Verify the account-created confirmation message
 * 10) Verify that the newly created account is available through account navigation
 */

import { test, expect } from '../../fixtures/pageFixtures'
import { RandomDataUtil } from '../../utils/dataGenerator'

test('User Registration Flow @master @sanity @regression @web', async ({ homePage, registerPage, myAccountPage }) => {
  const firstName = RandomDataUtil.getFirstName()
  const lastName = RandomDataUtil.getLastName()
  const email = `customer-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`
  const telephone = '1234567890'
  const password = 'TestPass123'

  await test.step('1) Navigate to the application URL', async () => {
  expect(await homePage.isMyAccountLinkVisible()).toBeTruthy()
  })

  await test.step('2) Navigate to My Account -> Register', async () => {
  await homePage.clickMyAccount()
  await homePage.clickRegister() 
  })

  await test.step('3) Verify that the registration page is displayed', async () => {
  expect(await registerPage.isRegisterPageDisplayed()).toBeTruthy()
  })

  await test.step('4) Generate a unique customer email', async () => {
  expect(email).toContain('@example.com')
  })

  await test.step('5) Enter valid values for all registration fields', async () => {
  await registerPage.fillRegistrationForm(firstName, lastName, email, telephone, password)
  })

  await test.step('6) Accept the Privacy Policy', async () => {
  await registerPage.acceptPrivacyPolicy()
  })

  await test.step('7) Submit the registration form', async () => {
  await registerPage.submitRegistration()
  await registerPage.waitForRegistrationSuccess()
  })

  await test.step('8) Verify that registration succeeds', async () => {
  expect(await registerPage.isRegistrationSuccessPage()).toBeTruthy()
  })

  await test.step('9) Verify the account-created confirmation message', async () => {
  expect(await registerPage.isSuccessMessageDisplayed()).toBeTruthy()
  })

  await test.step('10) Verify that the newly created account is available through account navigation', async () => {
  await registerPage.continueToMyAccount()
  expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy()
  })

  console.log('✅ ✔️ User Registration Flow completed successfully!')
})

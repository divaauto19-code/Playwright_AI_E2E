import { test as base } from '@playwright/test'
import dotenv from 'dotenv'
dotenv.config()

import { HomePage } from '../pages/HomePage'
import { RegisterPage } from '../pages/RegisterPage'
import { LoginPage } from '../pages/LoginPage'
import { MyAccountPage } from '../pages/MyAccountPage'

type PageFixtures = {
  homePage: HomePage
  registerPage: RegisterPage
  loginPage: LoginPage
  myAccountPage: MyAccountPage
}

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
  const appUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/'
  await page.goto(appUrl)
  await use(new HomePage(page))
  },
  registerPage: async ({ page }, use) => {
  await use(new RegisterPage(page))
  },
  loginPage: async ({ page }, use) => {
  await use(new LoginPage(page))
  },
  myAccountPage: async ({ page }, use) => {
  await use(new MyAccountPage(page))
  },
})

test.afterEach(async ({ page }) => {
  if (!page.isClosed()) {
  await page.close()
  }
})

export { expect } from '@playwright/test'

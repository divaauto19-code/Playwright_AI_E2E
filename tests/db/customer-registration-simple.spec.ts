import { test, expect } from '../../fixtures/pageFixtures'
import { RandomDataUtil } from '../../utils/dataGenerator'
import { executeQuery } from '../../utils/dbClient'
import { AdminCustomersPage } from '../../pages/AdminCustomersPage'
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

interface CustomerRow extends RowDataPacket {
  firstname: string
  lastname: string
  email: string
  status: number
  date_added?: string | Date | null
}

interface ColumnRow extends RowDataPacket {
  COLUMN_NAME: string
}

let emailToCleanUp: string | undefined

test.afterEach(async () => {
  if (emailToCleanUp) {
    await executeQuery<ResultSetHeader>('DELETE FROM oc_customer WHERE email = ?', [emailToCleanUp])
    emailToCleanUp = undefined
  }
})

test('Simple customer registration UI, Admin, and DB test @master @regression @end-to-end @db', 
  async ({ page, homePage, registerPage }) => {
  const firstName = RandomDataUtil.getFirstName()
  const lastName = RandomDataUtil.getLastName()
  const email = `customer-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`
  emailToCleanUp = email
  const telephone = RandomDataUtil.getPhoneNumber()
  const password = RandomDataUtil.getPassword(12)
  const appUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/'
  const adminUrl = new URL('admin/index.php', appUrl).toString()
  const adminUsername = process.env.ADMIN_USERNAME
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminUsername || !adminPassword) {
    throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be configured')
  }

  await test.step('Register the customer in the storefront', async () => {
    await homePage.clickMyAccount()
    await homePage.clickRegister()
    await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible()
    await registerPage.fillRegistrationForm(firstName, lastName, email, telephone, password)
    await registerPage.acceptPrivacyPolicy()
    await registerPage.submitRegistration()
    await registerPage.waitForRegistrationSuccess()
    await expect(page.getByText('Your Account Has Been Created!')).toBeVisible()
  })

  const admin = new AdminCustomersPage(page)
  await test.step('Find the customer in Admin', async () => {
    await admin.login(adminUrl, adminUsername, adminPassword)
    await admin.navigateToCustomers()
    await admin.searchByEmail(email)
    console.log('admin: ', admin)

    const customer = admin.getCustomerRow(email)
    await expect(customer).toHaveCount(1)
    await expect(customer).toContainText(firstName)
    await expect(customer).toContainText(lastName)
    await expect(customer).toContainText('Enabled') 
    console.log('Customer: ', customer)
  })

  await test.step('Check the customer in MySQL', async () => {
    const hasDateAdded = (await executeQuery<ColumnRow[]>(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'oc_customer'
         AND COLUMN_NAME = 'date_added'`
    )).length > 0
    const columns = `firstname, lastname, email, status${hasDateAdded ? ', date_added' : ''}`
    const customers = await executeQuery<CustomerRow[]>(
      `SELECT ${columns} FROM oc_customer WHERE email = ?`,
      [email]
    )

    expect(customers).toHaveLength(1)
    expect(customers[0].firstname).toBe(firstName)
    expect(customers[0].lastname).toBe(lastName)
    expect(customers[0].email).toBe(email)
    expect(Number(customers[0].status)).toBe(1)
    if (hasDateAdded) expect(customers[0].date_added).toBeTruthy()
  })

  console.log('Customer registration passed in the storefront, Admin, and MySQL.')
})

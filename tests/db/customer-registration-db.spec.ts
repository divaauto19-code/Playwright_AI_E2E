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

let customerEmailForCleanup: string | undefined

test.afterEach(async () => {
  if (!customerEmailForCleanup) {
    return
  }

  await executeQuery<ResultSetHeader>(
    'DELETE FROM oc_customer WHERE email = ?',
    [customerEmailForCleanup]
  )
  customerEmailForCleanup = undefined
})

test('Customer registration across UI, Admin, and MySQL @master @regression @end-to-end @db', async ({ page, homePage, registerPage }) => {
  const firstName = RandomDataUtil.getFirstName()
  const lastName = RandomDataUtil.getLastName()
  const email = `customer-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`
  customerEmailForCleanup = email
  const telephone = RandomDataUtil.getPhoneNumber()
  const password = RandomDataUtil.getPassword(12)
  const webAppUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/'
  const adminUrl = new URL('admin/index.php', webAppUrl).toString()
  const adminUsername = process.env.ADMIN_USERNAME
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminUsername || !adminPassword) {
    throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be configured')
  }

  await test.step('1) Register a unique customer through the frontend', async () => {
    await homePage.clickMyAccount()
    await homePage.clickRegister()
    await expect(page).toHaveURL(/route=account\/register/)
    await expect(page.getByRole('heading', { name: 'Register Account' }), 'Registration page should be displayed').toBeVisible()

    await registerPage.fillRegistrationForm(firstName, lastName, email, telephone, password)
    await registerPage.acceptPrivacyPolicy()
    await registerPage.submitRegistration()
    await registerPage.waitForRegistrationSuccess()

    expect(await registerPage.isRegistrationSuccessPage(), 'Registration should reach the success page').toBeTruthy()
    expect(await registerPage.isSuccessMessageDisplayed(), 'Account-created confirmation should be displayed').toBeTruthy()
  })

  const adminCustomersPage = new AdminCustomersPage(page)

  await test.step('2) Verify the registered customer in the Admin Portal', async () => {
    await adminCustomersPage.login(adminUrl, adminUsername, adminPassword)
    await adminCustomersPage.navigateToCustomers()
    await adminCustomersPage.searchByEmail(email)

    const customerRow = adminCustomersPage.getCustomerRow(email)
    await expect(customerRow, 'Exactly one matching Admin customer should be listed').toHaveCount(1)
    await expect(customerRow).toContainText(firstName)
    await expect(customerRow).toContainText(lastName)
    await expect(customerRow).toContainText(email)
    await expect(customerRow, 'Newly registered customer should be Enabled').toContainText('Enabled')
  })

  await test.step('3) Verify the registered customer in MySQL', async () => {
    const dateAddedColumn = await executeQuery<ColumnRow[]>(
      `SELECT COLUMN_NAME
       FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'oc_customer'
         AND COLUMN_NAME = 'date_added'`
    )
    const hasDateAdded = dateAddedColumn.length > 0
    const selectedColumns = 'firstname, lastname, email, status' + (hasDateAdded ? ', date_added' : '')
    const customers = await executeQuery<CustomerRow[]>(
      `SELECT ${selectedColumns} FROM oc_customer WHERE email = ?`,
      [email]
    )

    expect(customers, 'Exactly one matching MySQL customer should be found').toHaveLength(1)
    const customer = customers[0]
    expect(customer.firstname, 'Database first name should match the registered value').toBe(firstName)
    expect(customer.lastname, 'Database last name should match the registered value').toBe(lastName)
    expect(customer.email, 'Database email should match the registered value').toBe(email)
    expect(Number(customer.status), 'Database status should be Enabled (1)').toBe(1)

    if (hasDateAdded) {
      expect(customer.date_added, 'Database date_added should be populated when the column exists').toBeTruthy()
    }
  })

  console.log('Customer registration was validated in the frontend, Admin Portal, and MySQL.')
})

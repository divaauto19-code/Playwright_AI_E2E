import path from 'node:path'
import { test, expect } from '../../fixtures/pageFixtures'
import { dataProvider } from '../../utils/DataReader'

type LoginData = {
  testName: string
  email: string
  password: string
  expected: 'success' | 'failure'
}

const [, ...rows] = dataProvider.readExcel(
  path.resolve(process.cwd(), 'testdata/opencart_logindata.xlsx'),
) as string[][]

const loginData: LoginData[] = rows.map(([testName, email, password, expected]) => ({
  testName,
  email,
  password,
  expected: expected as LoginData['expected'],
}))

for (const [index, data] of loginData.entries()) {
  test(`${data.testName} (Excel row ${index + 2}) @master @sanity @regression @web @datadriven`, async ({
    homePage,
    loginPage,
    myAccountPage,
  }) => {
    await homePage.clickMyAccount()
    await homePage.clickLogin()
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy()

    await loginPage.fillCredentials(
      data.email.trim() ? data.email : '',
      data.password.trim() ? data.password : '',
    )
    await loginPage.submitLogin()

    if (data.expected === 'success') {
      expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy()
    } else {
      expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy()
    }
  })
}

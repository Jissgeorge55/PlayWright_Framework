const { test } = require('@playwright/test');
const loginPage = require('../Page/LoginPage');
const commonUtils = require('../../core/CommonUtils/commonUtils');

// ─── Load test data ────────────────────────────────────────────────────────
const testData = commonUtils.readJsonFile('./project/Data/testData.json');

test.describe('Login Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    await loginPage.goto(page);
  });

  test('TC-001 | Verify login page is displayed', async ({ page }) => {
    await loginPage.assertLoginPageVisible(page);
  });

  test('TC-002 | Login with valid credentials', async ({ page }) => {
    const { username, password } = testData.login.validUser;

    await loginPage.login(page, username, password);
    await loginPage.assertFlashMessage(page, 'You logged into a secure area!');
    await loginPage.assertLoggedIn(page);
  });

  test('TC-003 | Login with invalid credentials', async ({ page }) => {
    const { username, password } = testData.login.invalidUser;

    await loginPage.login(page, username, password);
    await loginPage.assertFlashMessage(page, 'Your username is invalid!');
  });

  test('TC-004 | Logout after successful login', async ({ page }) => {
    const { username, password } = testData.login.validUser;

    await loginPage.login(page, username, password);
    await loginPage.assertLoggedIn(page);
    await loginPage.clickLogout(page);
    await loginPage.assertFlashMessage(page, 'You logged out of the secure area!');
  });
});

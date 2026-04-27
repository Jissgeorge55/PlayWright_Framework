const pwAction = require('../../core/PwUtils/pwAction');
const pwAssertion = require('../../core/PwUtils/pwAssertion');

/**
 * LoginPage — Page Object for the Herokuapp login page.
 * @see https://the-internet.herokuapp.com/login
 */
class LoginPage {

  // ─── Locators ────────────────────────────────────────────────────────────
  locators = {
    usernameInput: '#username',
    passwordInput: '#password',
    loginButton: 'button[type="submit"]',
    flashMessage: '#flash',
    logoutButton: 'a[href="/logout"]',
    loginPageHeader: 'h2',
  };

  // ─── URL ─────────────────────────────────────────────────────────────────
  url = '/login';

  // ─── Actions ─────────────────────────────────────────────────────────────

  /**
   * Navigate to the login page.
   * @param {import('@playwright/test').Page} page
   */
  async goto(page) {
    await pwAction.navigate(page, this.url);
  }

  /**
   * Enter username.
   * @param {import('@playwright/test').Page} page
   * @param {string} username
   */
  async enterUsername(page, username) {
    await pwAction.fill(page, this.locators.usernameInput, username);
  }

  /**
   * Enter password.
   * @param {import('@playwright/test').Page} page
   * @param {string} password
   */
  async enterPassword(page, password) {
    await pwAction.fill(page, this.locators.passwordInput, password);
  }

  /**
   * Click the Login button.
   * @param {import('@playwright/test').Page} page
   */
  async clickLogin(page) {
    await pwAction.click(page, this.locators.loginButton);
  }

  /**
   * Perform a full login flow.
   * @param {import('@playwright/test').Page} page
   * @param {string} username
   * @param {string} password
   */
  async login(page, username, password) {
    await this.enterUsername(page, username);
    await this.enterPassword(page, password);
    await this.clickLogin(page);
  }

  /**
   * Click the Logout button.
   * @param {import('@playwright/test').Page} page
   */
  async clickLogout(page) {
    await pwAction.click(page, this.locators.logoutButton);
  }

  // ─── Assertions ──────────────────────────────────────────────────────────

  /**
   * Assert the flash message contains expected text.
   * @param {import('@playwright/test').Page} page
   * @param {string} text
   */
  async assertFlashMessage(page, text) {
    await pwAssertion.assertContainsText(page, this.locators.flashMessage, text);
  }

  /**
   * Assert the login page header is visible.
   * @param {import('@playwright/test').Page} page
   */
  async assertLoginPageVisible(page) {
    await pwAssertion.assertContainsText(page, this.locators.loginPageHeader, 'Login Page');
  }

  /**
   * Assert Logout button is visible (user is logged in).
   * @param {import('@playwright/test').Page} page
   */
  async assertLoggedIn(page) {
    await pwAssertion.assertVisible(page, this.locators.logoutButton);
  }
}

module.exports = new LoginPage();

/**
 * PwAction — Reusable Playwright action wrappers.
 *
 * Every method accepts a Playwright `page` object as the first argument
 * so the helpers stay stateless and can be shared across any Page class.
 */
class PwAction {

  /**
   * Navigate to a URL (absolute or relative to baseURL).
   * @param {import('@playwright/test').Page} page
   * @param {string} url
   * @param {import('@playwright/test').NavigationOptions} [options]
   */
  async navigate(page, url, options = {}) {
    await page.goto(url, { waitUntil: 'domcontentloaded', ...options });
  }

  /**
   * Click an element identified by a locator string.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {object} [options]
   */
  async click(page, locator, options = {}) {
    await page.locator(locator).click(options);
  }

  /**
   * Double‑click an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async doubleClick(page, locator) {
    await page.locator(locator).dblclick();
  }

  /**
   * Right‑click (context‑click) an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async rightClick(page, locator) {
    await page.locator(locator).click({ button: 'right' });
  }

  /**
   * Type text into an input field (clears existing value first).
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} text
   * @param {object} [options]
   */
  async fill(page, locator, text, options = {}) {
    await page.locator(locator).fill(text, options);
  }

  /**
   * Type text character‑by‑character (useful for auto-suggest / keystrokes).
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} text
   * @param {object} [options]
   */
  async type(page, locator, text, options = {}) {
    await page.locator(locator).pressSequentially(text, options);
  }

  /**
   * Clear an input field.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async clear(page, locator) {
    await page.locator(locator).clear();
  }

  /**
   * Select an option from a <select> dropdown by its value, label, or index.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string | { label?: string, value?: string, index?: number }} option
   */
  async selectOption(page, locator, option) {
    await page.locator(locator).selectOption(option);
  }

  /**
   * Check a checkbox or radio button.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async check(page, locator) {
    await page.locator(locator).check();
  }

  /**
   * Uncheck a checkbox.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async uncheck(page, locator) {
    await page.locator(locator).uncheck();
  }

  /**
   * Hover over an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async hover(page, locator) {
    await page.locator(locator).hover();
  }

  /**
   * Press a keyboard key (e.g. "Enter", "Tab", "Control+A").
   * @param {import('@playwright/test').Page} page
   * @param {string} key
   */
  async pressKey(page, key) {
    await page.keyboard.press(key);
  }

  /**
   * Upload file(s) via file chooser input.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string | string[]} filePaths
   */
  async uploadFile(page, locator, filePaths) {
    await page.locator(locator).setInputFiles(filePaths);
  }

  /**
   * Wait for an element to be visible on the page.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {number} [timeout=10000]
   */
  async waitForElement(page, locator, timeout = 10000) {
    await page.locator(locator).waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for an element to disappear from the page.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {number} [timeout=10000]
   */
  async waitForElementHidden(page, locator, timeout = 10000) {
    await page.locator(locator).waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for page to reach a specific load state.
   * @param {import('@playwright/test').Page} page
   * @param {'load' | 'domcontentloaded' | 'networkidle'} [state='networkidle']
   */
  async waitForPageLoad(page, state = 'networkidle') {
    await page.waitForLoadState(state);
  }

  /**
   * Get the inner text of an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<string>}
   */
  async getText(page, locator) {
    return await page.locator(locator).innerText();
  }

  /**
   * Get the value of an input element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<string>}
   */
  async getInputValue(page, locator) {
    return await page.locator(locator).inputValue();
  }

  /**
   * Get an attribute value from an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} attribute
   * @returns {Promise<string|null>}
   */
  async getAttribute(page, locator, attribute) {
    return await page.locator(locator).getAttribute(attribute);
  }

  /**
   * Get the count of elements matching a locator.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<number>}
   */
  async getElementCount(page, locator) {
    return await page.locator(locator).count();
  }

  /**
   * Check if an element is visible.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<boolean>}
   */
  async isVisible(page, locator) {
    return await page.locator(locator).isVisible();
  }

  /**
   * Check if an element is enabled.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<boolean>}
   */
  async isEnabled(page, locator) {
    return await page.locator(locator).isEnabled();
  }

  /**
   * Check if a checkbox / radio is checked.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<boolean>}
   */
  async isChecked(page, locator) {
    return await page.locator(locator).isChecked();
  }

  /**
   * Scroll an element into view.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async scrollIntoView(page, locator) {
    await page.locator(locator).scrollIntoViewIfNeeded();
  }

  /**
   * Accept (OK) a browser dialog / alert.
   * @param {import('@playwright/test').Page} page
   * @param {string} [promptText] — optional text to type into a prompt dialog
   */
  async acceptDialog(page, promptText) {
    page.on('dialog', async (dialog) => {
      if (promptText) {
        await dialog.accept(promptText);
      } else {
        await dialog.accept();
      }
    });
  }

  /**
   * Dismiss (Cancel) a browser dialog / alert.
   * @param {import('@playwright/test').Page} page
   */
  async dismissDialog(page) {
    page.on('dialog', async (dialog) => {
      await dialog.dismiss();
    });
  }

  /**
   * Switch to a new tab / popup and return the new page.
   * @param {import('@playwright/test').Page} page
   * @param {string} triggerLocator — locator of the element that opens the new tab
   * @returns {Promise<import('@playwright/test').Page>}
   */
  async switchToNewTab(page, triggerLocator) {
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.locator(triggerLocator).click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }

  /**
   * Take a screenshot and return the buffer.
   * @param {import('@playwright/test').Page} page
   * @param {string} [path] — optional file path to save
   * @returns {Promise<Buffer>}
   */
  async takeScreenshot(page, path) {
    return await page.screenshot({ path, fullPage: true });
  }

  /**
   * Drag an element and drop it on another element.
   * @param {import('@playwright/test').Page} page
   * @param {string} sourceLocator
   * @param {string} targetLocator
   */
  async dragAndDrop(page, sourceLocator, targetLocator) {
    await page.locator(sourceLocator).dragTo(page.locator(targetLocator));
  }

  /**
   * Execute a JavaScript expression in the browser context.
   * @param {import('@playwright/test').Page} page
   * @param {string | Function} script
   * @param {*} [arg]
   * @returns {Promise<*>}
   */
  async evaluate(page, script, arg) {
    return await page.evaluate(script, arg);
  }

  /**
   * Focus an element.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async focus(page, locator) {
    await page.locator(locator).focus();
  }

  /**
   * Get all text contents of elements matching a locator.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @returns {Promise<string[]>}
   */
  async getAllTexts(page, locator) {
    return await page.locator(locator).allInnerTexts();
  }
}

module.exports = new PwAction();

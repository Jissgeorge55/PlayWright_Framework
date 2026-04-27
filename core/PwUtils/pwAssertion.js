const { expect } = require('@playwright/test');

/**
 * PwAssertion — Reusable Playwright assertion wrappers.
 *
 * All methods accept a Playwright `page` and a locator string,
 * keeping the helpers stateless and shareable across Page classes.
 */
class PwAssertion {

  // ──────────────────────────── Text Assertions ────────────────────────────

  /**
   * Assert element has exact text.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} expectedText
   */
  async assertText(page, locator, expectedText) {
    await expect(page.locator(locator)).toHaveText(expectedText);
  }

  /**
   * Assert element contains text (substring match).
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} text
   */
  async assertContainsText(page, locator, text) {
    await expect(page.locator(locator)).toContainText(text);
  }

  /**
   * Assert an input / textarea has a specific value.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} expectedValue
   */
  async assertInputValue(page, locator, expectedValue) {
    await expect(page.locator(locator)).toHaveValue(expectedValue);
  }

  // ──────────────────────────── Visibility / State ─────────────────────────

  /**
   * Assert element is visible.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertVisible(page, locator) {
    await expect(page.locator(locator)).toBeVisible();
  }

  /**
   * Assert element is hidden / not visible.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertHidden(page, locator) {
    await expect(page.locator(locator)).toBeHidden();
  }

  /**
   * Assert element is enabled.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertEnabled(page, locator) {
    await expect(page.locator(locator)).toBeEnabled();
  }

  /**
   * Assert element is disabled.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertDisabled(page, locator) {
    await expect(page.locator(locator)).toBeDisabled();
  }

  /**
   * Assert a checkbox / radio is checked.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertChecked(page, locator) {
    await expect(page.locator(locator)).toBeChecked();
  }

  /**
   * Assert a checkbox / radio is NOT checked.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   */
  async assertNotChecked(page, locator) {
    await expect(page.locator(locator)).not.toBeChecked();
  }

  // ──────────────────────────── Attribute / CSS ────────────────────────────

  /**
   * Assert element has a specific attribute value.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} attribute
   * @param {string | RegExp} value
   */
  async assertAttribute(page, locator, attribute, value) {
    await expect(page.locator(locator)).toHaveAttribute(attribute, value);
  }

  /**
   * Assert element has a specific CSS property value.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string} property
   * @param {string} value
   */
  async assertCSSProperty(page, locator, property, value) {
    await expect(page.locator(locator)).toHaveCSS(property, value);
  }

  /**
   * Assert element has a specific CSS class.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {string | RegExp} className
   */
  async assertHasClass(page, locator, className) {
    await expect(page.locator(locator)).toHaveClass(className);
  }

  // ──────────────────────────── Count ──────────────────────────────────────

  /**
   * Assert the number of elements matching the locator.
   * @param {import('@playwright/test').Page} page
   * @param {string} locator
   * @param {number} count
   */
  async assertElementCount(page, locator, count) {
    await expect(page.locator(locator)).toHaveCount(count);
  }

  // ──────────────────────────── Page‑level ─────────────────────────────────

  /**
   * Assert the page title.
   * @param {import('@playwright/test').Page} page
   * @param {string | RegExp} title
   */
  async assertTitle(page, title) {
    await expect(page).toHaveTitle(title);
  }

  /**
   * Assert the current URL.
   * @param {import('@playwright/test').Page} page
   * @param {string | RegExp} url
   */
  async assertURL(page, url) {
    await expect(page).toHaveURL(url);
  }

  /**
   * Assert URL contains a substring.
   * @param {import('@playwright/test').Page} page
   * @param {string} substring
   */
  async assertURLContains(page, substring) {
    await expect(page).toHaveURL(new RegExp(substring));
  }

  // ──────────────────────────── Soft / Generic ─────────────────────────────

  /**
   * Soft‑assert (non‑blocking) that a condition is true.
   * @param {*} actual
   * @param {*} expected
   * @param {string} [message]
   */
  assertSoftEqual(actual, expected, message = '') {
    expect.soft(actual, message).toBe(expected);
  }

  /**
   * Assert two values are strictly equal.
   * @param {*} actual
   * @param {*} expected
   * @param {string} [message]
   */
  assertEqual(actual, expected, message = '') {
    expect(actual, message).toBe(expected);
  }

  /**
   * Assert a value is truthy.
   * @param {*} value
   * @param {string} [message]
   */
  assertTrue(value, message = '') {
    expect(value, message).toBeTruthy();
  }

  /**
   * Assert a value is falsy.
   * @param {*} value
   * @param {string} [message]
   */
  assertFalse(value, message = '') {
    expect(value, message).toBeFalsy();
  }

  /**
   * Assert an array / string contains an item.
   * @param {*} container
   * @param {*} item
   * @param {string} [message]
   */
  assertContains(container, item, message = '') {
    expect(container, message).toContain(item);
  }

  /**
   * Assert a value matches a regular expression.
   * @param {string} value
   * @param {RegExp} regex
   * @param {string} [message]
   */
  assertMatches(value, regex, message = '') {
    expect(value, message).toMatch(regex);
  }
}

module.exports = new PwAssertion();

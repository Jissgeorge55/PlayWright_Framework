const fs = require('fs');
const path = require('path');

/**
 * CommonUtils — General‑purpose helpers shared across the framework.
 */
class CommonUtils {

  // ──────────────────────────── Data Helpers ────────────────────────────────

  /**
   * Read a JSON file and return the parsed object.
   * @param {string} filePath — relative or absolute path to the JSON file
   * @returns {object}
   */
  readJsonFile(filePath) {
    const absolutePath = path.resolve(filePath);
    const raw = fs.readFileSync(absolutePath, 'utf-8');
    return JSON.parse(raw);
  }

  /**
   * Write data to a JSON file.
   * @param {string} filePath
   * @param {object} data
   */
  writeJsonFile(filePath, data) {
    const absolutePath = path.resolve(filePath);
    fs.writeFileSync(absolutePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  // ──────────────────────────── String Helpers ─────────────────────────────

  /**
   * Generate a random string of a given length.
   * @param {number} [length=10]
   * @returns {string}
   */
  generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate a random email address.
   * @param {string} [domain='test.com']
   * @returns {string}
   */
  generateRandomEmail(domain = 'test.com') {
    return `user_${this.generateRandomString(8)}@${domain}`.toLowerCase();
  }

  /**
   * Generate a random integer between min and max (inclusive).
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ──────────────────────────── Date / Time ────────────────────────────────

  /**
   * Return the current date–time as a formatted string.
   * @param {string} [format='YYYY-MM-DD'] — simple token-based format
   * @returns {string}
   */
  getCurrentDateTime(format = 'YYYY-MM-DD') {
    const now = new Date();
    const map = {
      YYYY: now.getFullYear(),
      MM: String(now.getMonth() + 1).padStart(2, '0'),
      DD: String(now.getDate()).padStart(2, '0'),
      HH: String(now.getHours()).padStart(2, '0'),
      mm: String(now.getMinutes()).padStart(2, '0'),
      ss: String(now.getSeconds()).padStart(2, '0'),
    };
    let result = format;
    for (const [token, value] of Object.entries(map)) {
      result = result.replace(token, String(value));
    }
    return result;
  }

  /**
   * Return a Unix‑epoch timestamp (milliseconds).
   * @returns {number}
   */
  getTimestamp() {
    return Date.now();
  }

  // ──────────────────────────── Wait / Delay ───────────────────────────────

  /**
   * Pause execution for a given duration (use sparingly in tests).
   * @param {number} ms — milliseconds
   * @returns {Promise<void>}
   */
  async wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // ──────────────────────────── Environment ────────────────────────────────

  /**
   * Read an environment variable with an optional fallback.
   * @param {string} name
   * @param {string} [defaultValue='']
   * @returns {string}
   */
  getEnvVar(name, defaultValue = '') {
    return process.env[name] ?? defaultValue;
  }

  // ──────────────────────────── File System ────────────────────────────────

  /**
   * Ensure a directory exists, creating it recursively if needed.
   * @param {string} dirPath
   */
  ensureDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  /**
   * Delete a file if it exists.
   * @param {string} filePath
   */
  deleteFile(filePath) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

module.exports = new CommonUtils();

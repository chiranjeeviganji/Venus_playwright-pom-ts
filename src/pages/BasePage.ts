import { expect, Locator } from "@playwright/test";
import {
  click,
  fill,
  waitFor,
  validateVisible,
  validateNotVisible,
  validateText,
  validateContainsText,
  validateEnabled
} from "../utils/validation";
import { safeLog } from "../utils/logger";

type XPath = string;

interface IExpectPollOptions {
  pollFunction?: () => Promise<boolean>;
  pollTimeout?: number;
  pollIntervals?: number[];
}

/**
 * BasePage – abstract base for all Page Objects.
 *
 * Usage in child pages:
 *   // Declare locator + label pair:
 *   private loginBtn    = this.page.locator('#login-btn');
 *   private loginBtnLbl = 'Login Button';
 *
 *   // Use base methods:
 *   await this.click(this.loginBtn, this.loginBtnLbl);
 *   // → logs: [LoginPage] ▶ Clicking → Login Button
 *   // →       [LoginPage] ✅ Clicked  → Login Button
 */
export abstract class BasePage {
  protected page: any;

  /**
   * Page name used as a prefix in all log lines.
   * Override in child class: protected pageName = 'LoginPage';
   */
  protected pageName: string = '';

  // ─── Constructor ────────────────────────────────────────────────────────────
  constructor(page: any) {
    this.page = page;
    this._attachListeners();
  }

  private _attachListeners(): void {
    // Log browser console errors
    this.page.on('console', (msg: any) => {
      if (msg.type() === 'error') {
        safeLog('error', `[${this.pageName || 'Browser'}] [Console Error] ${msg.text()}`);
      }
    });
    // Log failed network requests
    this.page.on('requestfailed', (req: any) => {
      safeLog('error', `[${this.pageName || 'Network'}] ❌ Request failed: ${req.method()} ${req.url()} — ${req.failure()?.errorText}`);
    });
  }

  // ─── Navigation ─────────────────────────────────────────────────────────────
  async navigateTo(url: string): Promise<void> {
    await safeLog('info', `[${this.pageName}] Navigating to: ${url}`);
    await this.page.goto(url);
  }

  // ─── Centralized Action Helpers ──────────────────────────────────────────────
  /**
   * Click an element.
   * @param locator  Playwright locator
   * @param label    Human-readable element name, e.g. "Login Button"
   *
   * Log output: [LoginPage] ▶ Clicking → Login Button
   *             [LoginPage] ✅ Clicked  → Login Button
   */
  async click(locator: Locator, label: string): Promise<void> {
    await click(locator, label, this.pageName);
  }

  /**
   * Fill an input field.
   * @param locator  Playwright locator
   * @param value    Value to type
   * @param label    Human-readable field name, e.g. "Username Field"
   *
   * Log output: [LoginPage] ▶ Filling "admin" → Username Field
   *             [LoginPage] ✅ Filled "admin"  → Username Field
   */
  async fill(locator: Locator, value: string, label: string): Promise<void> {
    await fill(locator, value, label, this.pageName);
  }

  /**
   * Wait for element to be visible or hidden.
   * @param locator Playwright locator
   * @param label   Human-readable element name
   * @param state   'visible' | 'hidden'
   */
  async wait(
    locator: Locator,
    label: string,
    state: 'visible' | 'hidden' = 'visible'
  ): Promise<void> {
    await waitFor(locator, state, label, this.pageName);
  }

  /** Validate element is visible */
  async validateVisible(locator: Locator, label: string): Promise<void> {
    await validateVisible(locator, label, this.pageName);
  }

  /** Validate element is NOT visible */
  async validateNotVisible(locator: Locator, label: string): Promise<void> {
    await validateNotVisible(locator, label, this.pageName);
  }

  /** Validate element has exact text */
  async validateText(locator: Locator, expected: string, label: string): Promise<void> {
    await validateText(locator, expected, label, this.pageName);
  }

  /** Validate element contains partial text */
  async validateContainsText(locator: Locator, partial: string, label: string): Promise<void> {
    await validateContainsText(locator, partial, label, this.pageName);
  }

  /** Validate element is enabled */
  async validateEnabled(locator: Locator, label: string): Promise<void> {
    await validateEnabled(locator, label, this.pageName);
  }

  // ─── Screenshot ──────────────────────────────────────────────────────────────
  async captureScreenshot(name: string = 'screenshot'): Promise<void> {
    try {
      const fs = await import('fs');
      const pathMod = await import('path');
      const dir = pathMod.resolve('screenshots');
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const filePath = pathMod.join(dir, `${name}-${Date.now()}.png`);
      await this.page.screenshot({ path: filePath });
      await safeLog('info', `[${this.pageName}] 📸 Screenshot saved: ${filePath}`);
    } catch (e) {
      await safeLog('error', `[${this.pageName}] Failed to capture screenshot: ${e}`);
    }
  }

  // ─── Legacy / Internal Helpers ───────────────────────────────────────────────
  /** Element state constants */
  public static readonly ElementState = {
    VISIBLE: 'visible',
    HIDDEN: 'hidden',
  } as const;

  /** Keyboard action constants */
  public static readonly ActionType = {
    Escape: 'Escape',
    ArrowDown: 'ArrowDown',
    ArrowUp: 'ArrowUp',
    Enter: 'Enter',
  } as const;

  protected getDynamicLocatorFromChild(
    xpaths: Record<string, string>,
    key: string,
    ...args: string[]
  ): Locator {
    const template = xpaths[key];
    if (!template) throw new Error(`XPath for key "${key}" not found`);
    const resolvedXPath = args.reduce(
      (acc, arg, index) => acc.replace(`{${index}}`, arg),
      template
    );
    return this.page.locator(resolvedXPath);
  }

  protected async clickOnElement(
    locator1: Locator,
    locator2?: Locator | Locator[],
    options?: { state?: keyof typeof BasePage.ElementState; blur?: boolean }
  ) {
    const { state, blur = false } = options || {};
    await locator1.click();
    if (blur) await locator1.blur();
    if (locator2) {
      for (const loc of Array.isArray(locator2) ? locator2 : [locator2]) {
        await this.waitForLocatorState(loc, state);
      }
    }
  }

  protected async doubleClickOnElement(
    locator1: Locator,
    locator2?: Locator | Locator[],
    options?: { state?: keyof typeof BasePage.ElementState; blur?: boolean }
  ) {
    const { state, blur = false } = options || {};
    await locator1.dblclick();
    if (blur) await locator1.blur();
    if (locator2) {
      for (const loc of Array.isArray(locator2) ? locator2 : [locator2]) {
        await this.waitForLocatorState(loc, state);
      }
    }
  }

  protected async enterValueForInputElement(
    locator1: Locator,
    value: string,
    options?: {
      state?: keyof typeof BasePage.ElementState;
      locator2?: Locator | Locator[];
      pressSequence?: boolean;
      blur?: boolean;
    }
  ) {
    const { state, locator2, pressSequence = false } = options || {};
    if (pressSequence) {
      await locator1.pressSequentially(value, { delay: 200 });
    } else {
      await locator1.fill(value);
    }
    await locator1.blur();
    if (locator2) {
      for (const loc of Array.isArray(locator2) ? locator2 : [locator2]) {
        await this.waitForLocatorState(loc, state);
      }
    }
  }

  protected async enterValueForInputElementWithOptions(
    locator1: Locator,
    value: string,
    options?: {
      state?: keyof typeof BasePage.ElementState;
      locator2?: Locator | Locator[];
      pressSequence?: boolean;
      blur?: boolean;
    } & IExpectPollOptions
  ) {
    const { pollFunction, pollTimeout = 5000, pollIntervals = [100] } = options || {};
    if (pollFunction) {
      await expect.poll(pollFunction, { timeout: pollTimeout, intervals: pollIntervals });
    }
    await this.enterValueForInputElement(locator1, value, options);
  }

  protected async keyboardType(locator1: Locator, value: string) {
    await locator1.click();
    await this.page.keyboard.type(value, { delay: 200 });
  }

  protected async waitForListOfElementsToBeVisibleOrHidden(
    locators: Locator[],
    options?: { state?: 'visible' | 'hidden' | 'VISIBLE' | 'HIDDEN' | string }
  ): Promise<void> {
    const state = (options?.state?.toString().toLowerCase() as 'visible' | 'hidden') || 'visible';
    for (const locator of locators) {
      if (state === 'visible') {
        await expect(locator).toBeVisible();
      } else if (state === 'hidden') {
        await expect(locator).not.toBeVisible();
      }
    }
  }

  protected async waitForListOfElementstoBeVisibleorHidden(
    locators: Locator[],
    options?: { state?: 'visible' | 'hidden' | 'VISIBLE' | 'HIDDEN' | string }
  ): Promise<void> {
    return this.waitForListOfElementsToBeVisibleOrHidden(locators, options);
  }

  protected async getTextContents(locator: Locator): Promise<string[]> {
    const elements = await locator.all();
    return Promise.all(elements.map(el => el.textContent().then(text => text || '')));
  }

  protected async hoverOverElementandVerifyElements(locator: Locator): Promise<void> {
    await locator.hover();
  }

  protected async listOfExpectedResultStatements(
    locators: Locator[],
    expectations: ((locator: Locator) => Promise<void>)[]
  ): Promise<void> {
    if (locators.length !== expectations.length) {
      throw new Error(
        `Locator count (${locators.length}) does not match expectations count (${expectations.length}).`
      );
    }
    for (let i = 0; i < locators.length; i++) {
      await expectations[i](locators[i]);
    }
  }

  protected async performKeyboardAction(
    action: keyof typeof BasePage.ActionType,
    locators?: Locator[],
    state?: keyof typeof BasePage.ElementState
  ): Promise<void> {
    await this.page.keyboard.press(action);
    if (locators) {
      for (const loc of locators) {
        await this.waitForLocatorState(loc, state);
      }
    }
  }

  protected async doesElementExist(locator: Locator): Promise<boolean> {
    return (await locator.count()) > 0;
  }

  protected async waitForUrlToContainText(text: string): Promise<void> {
    await this.page.waitForURL((url: URL) => url.toString().includes(text));
  }

  protected async clearInputField(locator: Locator): Promise<void> {
    await locator.fill('');
  }

  protected async waitForNetworkRequest(urlSubstring: string): Promise<void> {
    await this.page.waitForRequest((req: any) => req.url().includes(urlSubstring));
  }

  protected async waitForNetworkResponse(urlSubstring: string): Promise<void> {
    await this.page.waitForResponse((res: any) => res.url().includes(urlSubstring));
  }

  private async waitForLocatorState(
    locator: Locator,
    state?: keyof typeof BasePage.ElementState
  ): Promise<void> {
    if (state === 'VISIBLE') {
      await locator.waitFor({ state: 'visible' });
    } else if (state === 'HIDDEN') {
      await locator.waitFor({ state: 'hidden' });
    }
  }

  protected async selectGivenoptions(
    locator1: Locator,
    value: string,
    options?: {
      state?: keyof typeof BasePage.ElementState;
      locator2?: Locator | Locator[];
    }
  ): Promise<void> {
    const { state, locator2 } = options || {};
    await locator1.selectOption({ label: value });
    if (locator2) {
      for (const loc of Array.isArray(locator2) ? locator2 : [locator2]) {
        await this.waitForLocatorState(loc, state);
      }
    }
  }

  protected async enterValueAndClickOption(
    inputLocator: Locator,
    optionLocator: Locator,
    value: string
  ) {
    await inputLocator.waitFor({ state: 'visible' });
    await inputLocator.click();
    await inputLocator.pressSequentially(value, { delay: 200 });
    await optionLocator.waitFor({ state: 'visible', timeout: 60000 });
    await optionLocator.scrollIntoViewIfNeeded();
    await optionLocator.click();
  }
}

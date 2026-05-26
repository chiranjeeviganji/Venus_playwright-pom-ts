// src/utils/validation.ts
import { Locator, expect } from '@playwright/test';
import { logAction, logSuccess, logValidation, logError, safeLog } from './logger';
import { handleException } from './exceptionHelper';

/**
 * Centralized click with human-readable logging and exception handling.
 * @param locator  - Playwright locator
 * @param label    - Human-readable element name, e.g. "Login Button"
 * @param pageName - Optional page name for log prefix, e.g. "LoginPage"
 */
export async function click(locator: Locator, label: string, pageName: string = ''): Promise<void> {
  try {
    await logAction('Clicking', label, pageName);
    await locator.click();
    await logSuccess('Clicked', label, pageName);
  } catch (e) {
    await logError('Click', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.click(${label})`);
  }
}

/**
 * Centralized fill with human-readable logging.
 * @param locator  - Playwright locator
 * @param value    - Value to fill
 * @param label    - Human-readable element name, e.g. "Username Field"
 * @param pageName - Optional page name
 */
export async function fill(locator: Locator, value: string, label: string, pageName: string = ''): Promise<void> {
  try {
    await logAction(`Filling "${value}"`, label, pageName);
    await locator.fill(value);
    await logSuccess(`Filled "${value}"`, label, pageName);
  } catch (e) {
    await logError('Fill', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.fill(${label})`);
  }
}

/**
 * Wait for locator to be visible or hidden.
 */
export async function waitFor(
  locator: Locator,
  state: 'visible' | 'hidden' = 'visible',
  label: string,
  pageName: string = ''
): Promise<void> {
  try {
    await logAction(`Waiting for ${state}`, label, pageName);
    await locator.waitFor({ state });
    await logSuccess(`Is ${state}`, label, pageName);
  } catch (e) {
    await logError(`WaitFor ${state}`, label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.waitFor(${label})`);
  }
}

/**
 * Validate that element is visible.
 */
export async function validateVisible(locator: Locator, label: string, pageName: string = ''): Promise<void> {
  try {
    await logValidation('Is Visible', label, pageName);
    await expect(locator).toBeVisible();
    await logSuccess('Visible ✓', label, pageName);
  } catch (e) {
    await logError('ValidateVisible', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.validateVisible(${label})`);
  }
}

/**
 * Validate element text content.
 */
export async function validateText(
  locator: Locator,
  expected: string,
  label: string,
  pageName: string = ''
): Promise<void> {
  try {
    await logValidation(`Text equals "${expected}"`, label, pageName);
    await expect(locator).toHaveText(expected);
    await logSuccess(`Text "${expected}" ✓`, label, pageName);
  } catch (e) {
    await logError('ValidateText', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.validateText(${label})`);
  }
}

/**
 * Validate element is enabled.
 */
export async function validateEnabled(locator: Locator, label: string, pageName: string = ''): Promise<void> {
  try {
    await logValidation('Is Enabled', label, pageName);
    await expect(locator).toBeEnabled();
    await logSuccess('Enabled ✓', label, pageName);
  } catch (e) {
    await logError('ValidateEnabled', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.validateEnabled(${label})`);
  }
}

/**
 * Validate element is not visible.
 */
export async function validateNotVisible(locator: Locator, label: string, pageName: string = ''): Promise<void> {
  try {
    await logValidation('Is Not Visible', label, pageName);
    await expect(locator).not.toBeVisible();
    await logSuccess('Not Visible ✓', label, pageName);
  } catch (e) {
    await logError('ValidateNotVisible', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.validateNotVisible(${label})`);
  }
}

/**
 * Validate element contains text.
 */
export async function validateContainsText(
  locator: Locator,
  partial: string,
  label: string,
  pageName: string = ''
): Promise<void> {
  try {
    await logValidation(`Contains text "${partial}"`, label, pageName);
    await expect(locator).toContainText(partial);
    await logSuccess(`Contains "${partial}" ✓`, label, pageName);
  } catch (e) {
    await logError('ValidateContainsText', label, e, pageName);
    await handleException((locator as any).page(), e, `${pageName}.validateContainsText(${label})`);
  }
}

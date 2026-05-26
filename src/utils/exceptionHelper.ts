// src/utils/exceptionHelper.ts
import { Page } from '@playwright/test';
import { logError, safeLog } from './logger';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Capture a screenshot and save to ./screenshots folder.
 */
export async function captureAndAttachScreenshot(page: Page, name: string = 'error'): Promise<void> {
  try {
    const screenshotDir = path.resolve('screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });
    const filePath = path.join(screenshotDir, `${name}-${Date.now()}.png`);
    await page.screenshot({ path: filePath, fullPage: true });
    await safeLog('info', `📸 Screenshot captured: ${filePath}`);
  } catch (e) {
    await safeLog('error', `Failed to capture screenshot: ${e}`);
  }
}

/**
 * Centralized exception handler.
 * Logs the error with full context, captures a screenshot, then re-throws.
 *
 * @param page    - Active Playwright page
 * @param error   - The caught error object
 * @param context - Human-readable context string, e.g. "LoginPage.click(Login Button)"
 */
export async function handleException(page: Page, error: any, context: string): Promise<void> {
  const message = error?.message || String(error);
  const stack   = error?.stack || '';

  // Log structured error
  await logError('Exception', context, error, 'Framework');
  await safeLog('error', `  ↳ Message : ${message}`);
  if (stack) await safeLog('error', `  ↳ Stack   : ${stack.split('\n').slice(0, 3).join(' | ')}`);

  // Capture screenshot evidence
  await captureAndAttachScreenshot(page, `exception_${context.replace(/[^a-zA-Z0-9]/g, '_')}`);

  // Re-throw so the test fails with the original error
  throw error;
}

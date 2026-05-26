import { defineConfig } from '@playwright/test';
import { readFileSync, existsSync } from 'fs';

const env = process.env.ENV ?? 'uat';
const configFile = `./src/configs/${env}.json`;
if (!existsSync(configFile)) {
  throw new Error(`Config file not found: ${configFile} (ENV=${env})`);
}
interface Config {
  baseUrl: string;
}
const config: Config = JSON.parse(readFileSync(configFile, 'utf-8'));

export default defineConfig({
  testDir: './src/tests',
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  reporter: [
    ['list'],
    ['allure-playwright'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['monocart-reporter', { name: 'Enterprise Test Report', outputFile: './monocart-report/index.html' }]
  ],
  use: {
    baseURL: config.baseUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chrome',
      use: {
        channel: 'chrome',
        headless: false,
        viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
      },
    },
  ],
});
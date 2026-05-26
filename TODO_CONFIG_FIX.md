# Playwright Config Fix TODO

Status: Pending

## Information Gathered
- Error on line 6 of playwright.config.ts (env from process.env.ENV || 'uat')
- Likely TS strict error (env may be undefined)
- Additional issues: No existsSync for configFile, case mismatch config.baseURL vs json 'baseUrl', unneeded 'playwright' dep causing version conflict.

## Steps
1. Edit playwright.config.ts:
   - Fix env: process.env.ENV ?? 'uat'
   - Import existsSync, add file check
   - Type interface Config { baseUrl: string }
   - Fix use.baseURL: config.baseUrl (match json camelCase)
2. Edit package.json:
   - Remove "playwright": "^1.56.1" from dependencies
   - Update "@playwright/test": "^1.48.0"
3. Execute: cd Venus_playwright-pom-ts && npm install
4. Execute: npx playwright test to verify
5. Merge to main TODO.md if success, delete this file
6. Restart TS server in VSCode

Next step pending confirmation.

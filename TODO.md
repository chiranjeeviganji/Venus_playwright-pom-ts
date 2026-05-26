# Playwright Project Fix Steps
## Current Status: Fixes Complete, Verifying 2 Errors (TS/IDE likely from duplicates)

### Steps:
- [ ] Step 1: Install/update dependencies (cd Venus_playwright-pom-ts && npm install)
- [ ] Step 2: Delete duplicate .js files in src/pages/
- [ ] Step 3: Fix syntax in src/tests/e2e/login.spec.ts (remove space in assetPage.clickAddAsset)
- [ ] Step 4: Run npx playwright test to verify
- [ ] Step 5: Update TODO.md and generate Allure report if pass
- [ ] Step 6: Restart TS server in VSCode (Cmd/Ctrl+Shift+P > TypeScript: Restart TS Server)

**Note:** Tests run successfully per user, targeting 2 remaining errors (likely TS linting from .js dupes).


import { test } from '@playwright/test';

test('screenshot', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  // Wait a bit for animations if any
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'verification.png', fullPage: true });
});

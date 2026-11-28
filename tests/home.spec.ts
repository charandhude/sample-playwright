import { test, expect } from '@playwright/test';

test('runs Speedtest for 40 seconds', async ({ page }) => {
  test.setTimeout(90_000);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Speedtest/);

  const privacyDialog = page.getByRole('dialog', {
    name: 'Your privacy is important to us.',
  });
  if (await privacyDialog.isVisible()) {
    await privacyDialog.getByRole('button', { name: 'Continue' }).click();
  }

  await page.getByRole('button', { name: /start speed test/i }).click();

  await page.waitForTimeout(40_000);
});

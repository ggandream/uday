import { test, expect } from '@playwright/test';

test('shows the picture for a specific date', async ({ page }) => {
  await page.goto('/?date=2024-01-01');

  await expect(page.locator('.loader')).toBeHidden();
  await expect(page.getByRole('heading').first()).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
});

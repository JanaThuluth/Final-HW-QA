import { test as setup, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

setup('Login to SauceDemo', async ({ page }) => {
  // Navigate to base URL
  await page.goto('/');

  // Fill login credentials
  await page.fill('[data-test="username"]', process.env.username1!);
  await page.fill('[data-test="password"]', process.env.password!);

  // Click login button
  await page.click('[data-test="login-button"]');

  // Assert that user is on inventory page
  await expect(page).toHaveURL(/.*inventory/);

  // Save storage state
  await page.context().storageState({ path: 'storageState.json' });
});
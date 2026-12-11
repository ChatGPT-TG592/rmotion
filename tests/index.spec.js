const { test, expect } = require('@playwright/test');

test('loads home route', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#app-viewport')).toBeVisible();
  await expect(page).toHaveTitle(/Rinormotion/i);
});

test('navigates to all routes via History API', async ({ page }) => {
  await page.goto('/');
  for (const route of [
    'vereine',
    'firmen',
    'personal-training',
    'trainer-werden',
  ]) {
    await page.locator(`[data-route="${route}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`/${route}$`));
    await expect(page.locator('#app-viewport')).toBeVisible();
  }
});

test('browser back works', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-route="vereine"]').first().click();
  await expect(page).toHaveURL(/\/vereine$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
});

test('skip link targets main content', async ({ page }) => {
  await page.goto('/');
  const skipLink = page.locator('.skip-link');
  await skipLink.focus();
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveAttribute('href', '#app-viewport');
});

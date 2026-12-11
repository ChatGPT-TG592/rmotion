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
  await expect(page.locator('#app-viewport h1')).toContainText('Athletik, Diagnostik');
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#app-viewport h1')).toContainText('Bewegung neu gedacht.');
});

test('navigates forward again after browser back', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-route="vereine"]').first().click();
  await page.goBack();
  await expect(page.locator('#app-viewport h1')).toContainText('Bewegung neu gedacht.');
  await page.goForward();
  await expect(page).toHaveURL(/\/vereine$/);
  await expect(page.locator('#app-viewport h1')).toContainText('Athletik, Diagnostik');
});

test('loads deep-link routes with query parameters', async ({ page }) => {
  await page.goto('/#vereine?utm_source=test');
  await expect(page.locator('#app-viewport h1')).toContainText('Athletik, Diagnostik');
});

test('has no uncaught JavaScript errors across routes', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  for (const route of [
    'vereine',
    'firmen',
    'personal-training',
    'trainer-werden',
    'kontakt',
  ]) {
    await page.locator(`[data-route="${route}"]`).first().click();
  }

  expect(pageErrors).toEqual([]);
});

test('skip link targets main content', async ({ page }) => {
  await page.goto('/');
  const skipLink = page.locator('.skip-link');
  await skipLink.focus();
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveAttribute('href', '#app-viewport');
});

test('service worker installs with its precached assets', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);

  const cacheEntries = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    await registration.update();
    const cacheNames = await caches.keys();
    const appCacheName = cacheNames.find((name) => name.startsWith('rmotion-'));
    if (!appCacheName) return [];

    const cache = await caches.open(appCacheName);
    return (await cache.keys()).map((request) => new URL(request.url).pathname);
  });

  expect(cacheEntries).toContain('/index.html');
  expect(cacheEntries).toContain('/dist/styles.css');
  expect(cacheEntries).toContain('/dist/inline-icons.js');
});

test('keeps unsent contact input when a new version activates', async ({
  page,
}) => {
  await page.goto('/');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.locator('[data-route="kontakt"]').click();

  const nameInput = page.locator(
    '#app-viewport input[placeholder="Vor- und Nachname"]'
  );
  await nameInput.fill('Testperson');
  await page.evaluate(() =>
    navigator.serviceWorker.dispatchEvent(new Event('controllerchange'))
  );

  await expect(page.getByRole('status')).toContainText(
    'Eine neue Version ist verfügbar'
  );
  await expect(nameInput).toHaveValue('Testperson');
});

test('reloads automatically when the contact form has no draft', async ({
  page,
}) => {
  await page.goto('/');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.locator('[data-route="kontakt"]').click();

  const reload = page.waitForNavigation({ waitUntil: 'load' });
  await page.evaluate(() =>
    navigator.serviceWorker.dispatchEvent(new Event('controllerchange'))
  );
  await reload;

  await expect(page.locator('#service-worker-update-notice')).toHaveCount(0);
});

test('email fallback includes all entered contact details', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-route="kontakt"]').click();
  await page.locator('#inquiry-name').fill('Testperson');
  await page.locator('#inquiry-email').fill('test@example.com');
  await page.locator('#inquiry-phone').fill('01781234567');
  await page.locator('#inquiry-city').fill('Kreuztal');
  await page.locator('#inquiry-organization').fill('Testverein');
  await page.locator('#app-viewport button[type="submit"]').click();

  await expect(page.locator('#form-email-fallback')).toBeVisible();
  const body = await page
    .locator('#form-email-link')
    .getAttribute('href')
    .then((href) => new URL(href).searchParams.get('body'));
  expect(body).toContain('name: Testperson');
  expect(body).toContain('email: test@example.com');
  expect(body).toContain('organization: Testverein');
});

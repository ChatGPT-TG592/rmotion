const { test, expect } = require('@playwright/test');
const axeCore = require('axe-core');

test('page meets WCAG 2.1 AA and axe best-practice checks', async ({ page }) => {
  await page.goto('/');
  await page.addScriptTag({ content: axeCore.source });

  const violations = [];
  for (const route of [
    'home',
    'vereine',
    'firmen',
    'personal-training',
    'trainer-werden',
    'kontakt',
  ]) {
    if (route !== 'home') {
      await page.locator(`[data-route="${route}"]`).first().click();
    }

    const results = await page.evaluate(() =>
      axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2aa', 'wcag21aa', 'best-practice'],
        },
      })
    );
    violations.push(
      ...results.violations.map(({ id, impact, help, nodes }) => ({
        route,
        id,
        impact,
        help,
        nodes: nodes.map(({ target }) => target),
      }))
    );
  }

  expect(violations).toEqual([]);
});

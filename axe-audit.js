const { chromium } = require('@playwright/test');
const axeCore = require('axe-core');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.goto('file://' + process.cwd() + '/index.html', {
      waitUntil: 'networkidle0',
    });
    await page.addScriptTag({ content: axeCore.source });
    const results = await page.evaluate(() =>
      axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2aa', 'wcag21aa', 'best-practice'],
        },
      })
    );

    if (results.violations.length) {
      console.error('Accessibility violations found:');
      for (const violation of results.violations) {
        console.error(
          `[${violation.impact}] ${violation.help} (${violation.nodes.length} nodes)`
        );
        for (const node of violation.nodes.slice(0, 20)) {
          console.error(`  -> ${node.target.join(' ')}`);
        }
      }
      process.exitCode = 1;
    } else {
      console.log('No accessibility violations (WCAG 2.1 AA)');
    }
  } finally {
    await browser.close();
  }
})();

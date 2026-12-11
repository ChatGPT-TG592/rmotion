const fs = require('fs');
const path = require('path');

const spaRoutes = new Set([
  '/',
  '/vereine',
  '/firmen',
  '/personal-training',
  '/trainer-werden',
  '/kontakt',
]);
const failures = [];

for (const file of ['index.html', '404.html']) {
  const html = fs.readFileSync(file, 'utf8');
  const references = [...html.matchAll(/(?:href|src|action)=["']([^"']+)["']/gi)]
    .map((match) => match[1]);

  for (const reference of references) {
    if (
      reference.startsWith('#') ||
      /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(reference)
    ) {
      continue;
    }

    if (reference.startsWith('/') && spaRoutes.has(reference)) continue;

    const cleanReference = reference.split(/[?#]/)[0].replace(/^\/+/, '');
    if (!cleanReference) continue;
    if (!fs.existsSync(path.resolve(cleanReference))) {
      failures.push(`${file}: missing local target "${reference}"`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('No missing local links or assets found.');

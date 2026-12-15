#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function generateSitemap() {
  const routes = {
    home: { canonical: '/rmotion/', changefreq: 'weekly', priority: 1.0 },
    vereine: { canonical: '/rmotion/vereine', changefreq: 'monthly', priority: 0.9 },
    firmen: { canonical: '/rmotion/firmen', changefreq: 'monthly', priority: 0.9 },
    'personal-training': { canonical: '/rmotion/personal-training', changefreq: 'monthly', priority: 0.9 },
    'trainer-werden': { canonical: '/rmotion/trainer-werden', changefreq: 'monthly', priority: 0.8 },
    kontakt: { canonical: '/rmotion/kontakt', changefreq: 'weekly', priority: 0.9 },
    impressum: { canonical: '/rmotion/impressum', changefreq: 'yearly', priority: 0.3 },
    datenschutz: { canonical: '/rmotion/datenschutz', changefreq: 'yearly', priority: 0.3 }
  };

  const baseUrl = 'https://rmotion.ebase.ynh.fr';
  const lastmod = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  for (const [route, config] of Object.entries(routes)) {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}${config.canonical}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${config.changefreq}</changefreq>\n`;
    xml += `    <priority>${config.priority}</priority>\n`;
    xml += `    <xhtml:link rel="alternate" hreflang="de" href="${baseUrl}${config.canonical}" />\n`;
    xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${config.canonical}" />\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  return xml;
}

try {
  const sitemap = generateSitemap();
  const outputPath = path.resolve(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outputPath, sitemap);
  console.log(`✅ Generated ${outputPath}`);
} catch (err) {
  console.error('❌ Failed to generate sitemap:', err);
  process.exit(1);
}
#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.resolve(__dirname, '../node_modules/lucide-static/icons');
const outputFile = path.resolve(__dirname, '../src/scripts/icons.js');

const ICON_NAMES = [
  'compass', 'trophy', 'building-2', 'activity', 'graduation-cap',
  'message-circle', 'arrow-up-right', 'instagram', 'mail', 'map-pin',
  'phone', 'x', 'arrow-right', 'sparkles', 'check-circle-2', 'cpu',
  'shield-check', 'zap', 'bar-chart-3', 'check', 'menu', 'chevron-down',
  'chevron-up', 'chevron-left', 'chevron-right', 'send', 'loader',
  'alert-circle', 'alert-triangle', 'info', 'external-link', 'download',
  'upload', 'clock', 'feather', 'flame', 'layers', 'heart-pulse',
  'timer', 'refresh-cw', 'log-in', 'log-out', 'save', 'trash-2',
  'refresh-ccw', 'shield-alert', 'eye', 'eye-off', 'user', 'users',
  'settings', 'database', 'server', 'globe', 'link', 'unlink',
  'copy', 'edit', 'delete', 'plus', 'minus', 'search', 'filter',
  'sort', 'grid', 'list', 'home', 'archive', 'folder', 'file',
  'image', 'video', 'music', 'code', 'terminal', 'git-branch',
  'git-commit', 'git-merge', 'git-pull-request', 'github', 'twitter',
  'linkedin', 'facebook', 'youtube', 'mail', 'phone', 'map-pin',
  'calendar', 'clock', 'bell', 'bell-off', 'alert-triangle',
  'check-circle', 'x-circle', 'info', 'help-circle', 'chevron-down',
  'chevron-up', 'chevron-left', 'chevron-right', 'more-horizontal',
  'more-vertical', 'menu', 'x', 'arrow-left', 'arrow-right',
  'arrow-up', 'arrow-down', 'external-link', 'download', 'upload',
  'send', 'share', 'share-2', 'link', 'unlink', 'anchor', 'bookmark',
  'tag', 'tags', 'star', 'heart', 'thumbs-up', 'thumbs-down',
  'flag', 'bookmark', 'archive', 'trash', 'trash-2', 'edit', 'edit-2',
  'edit-3', 'save', 'copy', 'clipboard', 'clipboard-check',
  'clipboard-list', 'clipboard-x', 'file', 'file-text', 'file-plus',
  'file-minus', 'file-x', 'folder', 'folder-plus', 'folder-minus',
  'folder-x', 'folder-open', 'archive', 'package', 'package-plus',
  'package-minus', 'package-x', 'package-check', 'package-search',
  'truck', 'shopping-cart', 'shopping-bag', 'credit-card', 'dollar-sign',
  'euro', 'pound', 'yen', 'bitcoin', 'wallet', 'coins', 'receipt',
  'calculator', 'percentage', 'pie-chart', 'bar-chart', 'bar-chart-2',
  'bar-chart-3', 'bar-chart-4', 'trending-up', 'trending-down',
  'activity', 'heart-pulse', 'pulse', 'monitor', 'smartphone', 'tablet',
  'laptop', 'desktop', 'server', 'database', 'hard-drive', 'cpu',
  'memory-stick', 'mouse', 'keyboard', 'headphones', 'mic', 'mic-off',
  'camera', 'camera-off', 'video', 'video-off', 'voicemail', 'phone',
  'phone-call', 'phone-forwarded', 'phone-incoming', 'phone-missed',
  'phone-off', 'phone-outgoing', 'mail', 'mail-open', 'mail-x',
  'message-circle', 'message-square', 'message-square-text',
  'message-square-diff', 'message-square-plus', 'message-square-x',
  'message-square-code', 'message-square-quote', 'message-square-reply',
  'message-square-share', 'message-square-more', 'message-square-lock',
  'message-square-warning', 'message-square-check', 'message-square-x',
  'message-square-diff', 'message-square-plus', 'message-square-code',
  'message-square-quote', 'message-square-reply', 'message-square-share',
  'message-square-more', 'message-square-lock', 'message-square-warning',
  'message-square-check'
];

function toValidIdentifier(str) {
  return str.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
}

function generateIconRegistry() {
  let output = `// Inline icon registry - replaces lucide.createIcons
// Generated at build time from lucide-static
// DO NOT EDIT MANUALLY - run \`npm run build:icons\` instead

export const InlineIcons = {
`;

  for (const name of ICON_NAMES) {
    const fileName = `${name}.svg`;
    const filePath = path.join(iconsDir, fileName);
    
    if (fs.existsSync(filePath)) {
      let svg = fs.readFileSync(filePath, 'utf8');
      svg = svg.replace(/<\?xml[^>]*\?>\s*/, '');
      if (!svg.includes('aria-hidden')) {
        svg = svg.replace('<svg ', '<svg aria-hidden="true" ');
      }
      svg = svg.replace(/`/g, '\\`').replace(/\$/g, '\\$');
      const identifier = toValidIdentifier(name);
      output += `  ${identifier}: \`${svg}\`,\n`;
    }
  }

  output += `};\n`;
  output += `if (typeof window !== 'undefined') window.InlineIcons = InlineIcons;\n`;

  output += `
export function renderIcons(root = document) {
  const icons = typeof window !== 'undefined' ? window.InlineIcons : InlineIcons;
  if (!icons) return;
  root.querySelectorAll('[data-lucide]').forEach(el => {
    const name = el.getAttribute('data-lucide');
    const identifier = name.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
    const svg = icons[identifier];
    if (svg) {
      const classes = el.className;
      const style = el.style.cssText;
      const ariaHidden = el.getAttribute('aria-hidden');
      el.outerHTML = svg.replace('<svg ', \`<svg class="\${classes}" style="\${style}" \${ariaHidden ? \`aria-hidden="\${ariaHidden}"\` : ''} \`);
    }
  });
}
`;

  output += `\nexport default {\n`;
  for (const name of ICON_NAMES) {
    const fileName = `${name}.svg`;
    const filePath = path.join(iconsDir, fileName);
    if (fs.existsSync(filePath)) {
      const identifier = toValidIdentifier(name);
      output += `  '${name}': InlineIcons.${identifier},\n`;
    }
  }
  output += `};\n`;

  return output;
}

try {
  const content = generateIconRegistry();
  fs.writeFileSync(outputFile, content);
  console.log(`✅ Generated ${outputFile} with ${ICON_NAMES.length} icons`);
} catch (err) {
  console.error('❌ Failed to generate icons:', err);
  process.exit(1);
}
const fs = require('fs');
const path = require('path');
const lucide = require('lucide');

const iconMap = {
  'compass': 'Compass',
  'trophy': 'Trophy',
  'building-2': 'Building2',
  'activity': 'Activity',
  'graduation-cap': 'GraduationCap',
  'message-circle': 'MessageCircle',
  'arrow-up-right': 'ArrowUpRight',
  'instagram': 'Instagram',
  'mail': 'Mail',
  'map-pin': 'MapPin',
  'phone': 'Phone',
  'x': 'X',
  'arrow-right': 'ArrowRight',
  'sparkles': 'Sparkles',
  'check-circle-2': 'CheckCircle2',
  'cpu': 'Cpu',
  'shield-check': 'ShieldCheck',
  'zap': 'Zap',
  'bar-chart-3': 'BarChart3',
  'check': 'Check',
  'menu': 'Menu',
  'chevron-down': 'ChevronDown',
  'chevron-up': 'ChevronUp',
  'chevron-left': 'ChevronLeft',
  'chevron-right': 'ChevronRight',
  'send': 'Send',
  'loader': 'Loader2',
  'alert-circle': 'AlertCircle',
  'alert-triangle': 'AlertTriangle',
  'info': 'Info',
  'external-link': 'ExternalLink',
  'download': 'Download',
  'upload': 'Upload',
  'clock': 'Clock',
  'feather': 'Feather',
  'flame': 'Flame',
  'layers': 'Layers',
  'heart-pulse': 'HeartPulse',
  'timer': 'Timer',
  'refresh-cw': 'RefreshCw',
};

const iconBundle = {};

Object.entries(iconMap).forEach(([kebabName, pascalName]) => {
  const IconComponent = lucide[pascalName];
  if (IconComponent) {
    try {
      const elements = IconComponent;
      let svgContent = '';
      
      elements.forEach(([tag, attrs]) => {
        const attrStr = Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ');
        if (tag === 'path' || tag === 'line' || tag === 'circle' || tag === 'rect' || tag === 'polygon' || tag === 'polyline' || tag === 'ellipse') {
          svgContent += `<${tag} ${attrStr}/>`;
        }
      });
      
      iconBundle[kebabName] = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgContent}</svg>`;
    } catch (e) {
      console.warn(`Could not render icon: ${kebabName} (${pascalName})`, e.message);
    }
  } else {
    console.warn(`Icon component not found: ${pascalName} for ${kebabName}`);
  }
});

const outputDir = path.join(__dirname, '../dist');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(
  path.join(outputDir, 'inline-icons.js'),
  `window.InlineIcons = ${JSON.stringify(iconBundle, null, 2)};`
);

console.log(`Built ${Object.keys(iconBundle).length} inline icons to dist/inline-icons.js`);

// Base path for deployment - read from <base> href at runtime
export function getBasePath() {
  const baseEl = document.querySelector('base[href]');
  if (baseEl) {
    const href = baseEl.getAttribute('href');
    return href.endsWith('/') ? href : href + '/';
  }
  return '/';
}

// Route configuration with metadata for SEO and browser history
export const routeConfig = {
  home: {
    title: 'Rinormotion — Athletik, Reha & Performance',
    description: 'Ganzheitliche Sportwissenschaft & Sportphysiotherapie unter der Leitung von Rinor Maxhuni. Maßgeschneiderte Systeme für Sportvereine, zukunftsorientierte Unternehmen und 1:1 Performance.',
    canonical: '/'
  },
  vereine: {
    title: 'Vereine & Teams — Athletik, Diagnostik & Prävention',
    description: 'Sportwissenschaftliche Athletik- & Schnelligkeitstraining, objektive Leistungsdiagnostik sowie strukturierte Verletzungsprävention (Return-to-Play) für Fußball, Handball, Basketball & Leichtathletik.',
    canonical: '/vereine'
  },
  firmen: {
    title: 'Firmen & Corporate Health — BGM, MedX & Active Breaks',
    description: 'Modernes Betriebliches Gesundheitsmanagement für Arbeitgeber: Medizinisches MedX-Rückenkonzept direkt vor Ort, Active Breaks, Ergonomie-Coaching & Krankenkassen-finanzierte Präventionskurse.',
    canonical: '/firmen'
  },
  'personal-training': {
    title: '1:1 Personal Training & Sportphysiotherapie',
    description: 'Kompromisslose Einzelbetreuung für ambitionierte Athleten, Führungskräfte und Klienten nach Verletzungen. Return-to-Sport, Maximalkraft, Schmerzfreiheit & Mobility.',
    canonical: '/personal-training'
  },
  'trainer-werden': {
    title: 'Trainer werden — Karriere & Academy im Rinormotion Netzwerk',
    description: 'Für Sportstudierende, Physiotherapeuten und ambitionierte Coaches: Direktes Mentoring durch Rinor Maxhuni, Praxiseinsätze bei Vereinen & Firmen sowie flexible Honorar- und Minijob-Modelle.',
    canonical: '/trainer-werden'
  },
  kontakt: {
    title: 'Kontakt & Projektanfrage',
    description: 'Direkter Kontakt zu Rinor Maxhuni. Wähle dein Thema – das Formular passt sich automatisch an. WhatsApp, Telefon, E-Mail oder Projektanfrage.',
    canonical: '/kontakt'
  },
  impressum: {
    title: 'Impressum',
    description: 'Rechtliche Angaben gemäß § 5 TMG, § 55 RStV für Rinormotion. Inhaber: Rinor Maxhuni.',
    canonical: '/impressum'
  },
  datenschutz: {
    title: 'Datenschutzerklärung',
    description: 'Datenschutzerklärung gemäß DSGVO für Rinormotion. Informationen zur Verarbeitung personenbezogener Daten.',
    canonical: '/datenschutz'
  },
  admin: {
    title: 'Admin Dashboard',
    description: 'Passwortgeschützter Administrationsbereich für Rinormotion.',
    canonical: '/admin',
    noIndex: true
  }
};

export function parseRouteFromUrl() {
  const path = window.location.pathname.replace(getBasePath(), '').replace(/^\//, '') || 'home';
  const hash = window.location.hash.replace(/^#/, '').split(/[?#]/, 1)[0];
  const route = hash || path;
  return routeConfig[route] ? route : 'home';
}

export function updateDocumentMeta(route) {
  const config = routeConfig[route] || routeConfig.home;
  const basePath = getBasePath();
  const fullUrl = window.location.origin + basePath + config.canonical.replace(/^\//, '');

  document.title = config.title;

  let descMeta = document.querySelector('meta[name="description"]');
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.appendChild(descMeta);
  }
  descMeta.content = config.description;

  let robotsMeta = document.querySelector('meta[name="robots"]');
  if (config.noIndex) {
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, nofollow';
  } else if (robotsMeta) {
    robotsMeta.content = 'index, follow';
  }

  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = fullUrl;

  updateMetaProperty('og:title', config.title);
  updateMetaProperty('og:description', config.description);
  updateMetaProperty('og:url', fullUrl);
  updateMetaProperty('og:type', 'website');
  updateMetaProperty('og:locale', 'de_DE');

  updateMetaName('twitter:card', 'summary_large_image');
  updateMetaName('twitter:title', config.title);
  updateMetaName('twitter:description', config.description);
  updateMetaName('twitter:url', fullUrl);
}

function updateMetaProperty(property, content) {
  let meta = document.querySelector(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function updateMetaName(name, content) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}
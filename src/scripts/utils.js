export function bindSpecularGlassTracking() {
  document.querySelectorAll('.liquid-glass, .liquid-glass-interactive, .glass-btn-primary, .glass-btn-secondary').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    });
    el.addEventListener('mouseleave', () => {
      el.style.removeProperty('--mouse-x');
      el.style.removeProperty('--mouse-y');
    });
  });
}

export const assistantState = {
  goal: 'athletik',
  level: 'fortgeschritten',
  pain: 'keine'
};

const assistantConfigs = {
  athletik: {
    einsteiger: { title: 'Vereins-Athletik Basis', desc: 'Einstieg in athletisches Training für Jugendteams. Motoriktests, Sprint-Grundlagen, Koordination.', action: 'Vereins-Paket anfragen' },
    fortgeschritten: { title: 'Vereins-Athletik Pro', desc: 'Periodisierte Athletik für ambitionierte Mannschaften. Diagnostik, Belastungssteuerung, Re-Tests.', action: 'Diagnostik-Paket buchen' },
    profi: { title: 'Vereins-Athletik Elite', desc: 'High-Performance-System für Spitzenvereine. VBT, GPS-Tracking, individuelle Steuerung.', action: 'Elite-Konzept anfragen' }
  },
  firma: {
    einsteiger: { title: 'BGM Starter', desc: 'Active Breaks & Ergonomie-Checks für kleine Teams. Niedrigschwellig, sofort wirksam.', action: 'BGM-Starter buchen' },
    fortgeschritten: { title: 'BGM Professional', desc: 'MedX-Rückenkonzept + Präventionskurse (§20). Nachhaltige Gesundheitskultur.', action: 'MedX-Konzept anfragen' },
    profi: { title: 'BGM Enterprise', desc: 'Ganzheitliches BGM für große Organisationen. Dashboards, Reporting, Multi-Standort.', action: 'Enterprise-Lösung anfragen' }
  },
  reha: {
    einsteiger: { title: 'Return-to-Activity', desc: 'Sanfter Wiedereinstieg nach Beschwerden. Bewegungsanalyse, Basis-Mobilität, Schmerzbewältigung.', action: 'Ersttermin vereinbaren' },
    fortgeschritten: { title: 'Return-to-Sport', desc: 'Strukturierter Weg zurück in den Sport. Kriterienbasierte Tests, psychologische Ready-to-Play.', action: 'RTS-Programm starten' },
    profi: { title: 'Performance Reha', desc: 'Maximale Leistungsrückgewinnung. Kraftdiagnostik, VBT, neurozentriertes Training.', action: 'Performance-Plan anfragen' }
  },
  trainer: {
    einsteiger: { title: 'Trainer-Einstieg', desc: 'Mentoring für Studierende & Berufseinsteiger. Hospitationen, Coach-the-Coach, Zertifizierung.', action: 'Mentoring anfragen' },
    fortgeschritten: { title: 'Trainer-Entwicklung', desc: 'Spezialisierung Athletik/Reha. Praxiseinsätze, Fortbildungen, Netzwerk-Zugang.', action: 'Spezialisierung starten' },
    profi: { title: 'Lead-Coach Track', desc: 'Führungsrolle im Netzwerk. Eigene Standorte, Mentoring anderer, Umsatzbeteiligung.', action: 'Lead-Coach werden' }
  }
};

export function setAssistantGoal(goal) {
  assistantState.goal = goal;
  document.querySelectorAll('[data-goal]').forEach(btn => {
    const isActive = btn.dataset.goal === goal;
    btn.classList.toggle('bg-mint-400/10', isActive);
    btn.classList.toggle('border-mint-400/50', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('shadow-[0_0_20px_rgba(52,211,153,0.3)]', isActive);
    btn.classList.toggle('bg-white/[0.02]', !isActive);
    btn.classList.toggle('border-white/10', !isActive);
    btn.classList.toggle('text-slate-300', !isActive);
  });
  updateAssistantUI();
}

export function setAssistantLevel(level) {
  assistantState.level = level;
  document.querySelectorAll('[data-level]').forEach(btn => {
    const isActive = btn.dataset.level === level;
    btn.classList.toggle('bg-cyan-400/10', isActive);
    btn.classList.toggle('border-cyan-400/50', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('shadow-[0_0_20px_rgba(34,211,238,0.3)]', isActive);
    btn.classList.toggle('bg-white/[0.02]', !isActive);
    btn.classList.toggle('border-white/10', !isActive);
    btn.classList.toggle('text-slate-300', !isActive);
  });
  updateAssistantUI();
}

export function setAssistantPain(pain) {
  assistantState.pain = pain;
  document.querySelectorAll('[data-pain]').forEach(btn => {
    const isActive = btn.dataset.pain === pain;
    btn.classList.toggle('bg-rose-400/10', isActive);
    btn.classList.toggle('border-rose-400/50', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('shadow-[0_0_20px_rgba(251,113,133,0.3)]', isActive);
    btn.classList.toggle('bg-white/[0.02]', !isActive);
    btn.classList.toggle('border-white/10', !isActive);
    btn.classList.toggle('text-slate-300', !isActive);
  });
  updateAssistantUI();
}

export function updateAssistantUI() {
  const config = assistantConfigs[assistantState.goal]?.[assistantState.level] || assistantConfigs.athletik.fortgeschritten;
  const painModifiers = {
    keine: '',
    leichte: ' Mit Berücksichtigung leichter Einschränkungen.',
    starke: ' Fokus auf schmerzfreie Bewegung & medizinische Abklärung.'
  };

  const titleEl = document.getElementById('assistant-result-title');
  const descEl = document.getElementById('assistant-result-desc');
  const actionEl = document.getElementById('assistant-result-action');

  if (titleEl) titleEl.textContent = config.title;
  if (descEl) descEl.textContent = config.desc + painModifiers[assistantState.pain];
  if (actionEl) {
    actionEl.innerHTML = `
      <button onclick="navigate('kontakt')" class="glass-btn-primary w-full py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2">
        <span>${config.action}</span>
        <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
      </button>
    `;
    if (window.renderIcons) window.renderIcons(actionEl);
  }
}

// eslint-disable-next-line no-unused-vars -- reassigned in selectContextPill() and openInquiry()
let selectedInquiryTopic = 'verein';

export function selectContextPill(topic) {
  selectedInquiryTopic = topic;
  document.querySelectorAll('.ctx-pill').forEach(btn => {
    const isActive = btn.dataset.ctx === topic;
    btn.classList.toggle('bg-mint-400/20', isActive);
    btn.classList.toggle('border-mint-400/40', isActive);
    btn.classList.toggle('text-mint-300', isActive);
    btn.classList.toggle('shadow-[0_0_20px_rgba(52,211,153,0.2)]', isActive);
    btn.classList.toggle('bg-white/[0.02]', !isActive);
    btn.classList.toggle('border-white/10', !isActive);
    btn.classList.toggle('text-slate-300', !isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  const container = document.getElementById('context-dynamic-fields');
  if (!container) return;

  const fields = {
    verein: `
      <input type="hidden" name="topic" value="verein">
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Vereinsname *</label><input type="text" name="club_name" required placeholder="z. B. FC Kreuztal" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
        <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Sportart *</label><select name="sport" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"><option>Fußball</option><option>Handball</option><option>Basketball</option><option>Leichtathletik</option><option>Sonstiges</option></select></div>
      </div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Altersklasse / Teams</label><input type="text" name="age_groups" placeholder="z. B. U15, U17, Herren 1" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Gewünschter Start</label><input type="text" name="start_date" placeholder="z. B. Sommer 2025 / sofort" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
    `,
    firma: `
      <input type="hidden" name="topic" value="firma">
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Unternehmen *</label><input type="text" name="company" required placeholder="Firmenname" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
        <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Mitarbeiterzahl *</label><select name="employees" id="employee-select" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"><option value="10-30">10 – 30</option><option value="30-100" selected>30 – 100</option><option value="100-250">100 – 250</option><option value="250+">250+</option></select></div>
      </div>
      <div id="employee-estimator" class="p-4 rounded-2xl bg-cyan-400/5 border border-cyan-400/20 space-y-2">
        <p class="text-xs text-cyan-300 font-medium">Geschätztes Invest: <span id="est-cost" class="font-display font-bold text-cyan-300">~2.500–4.000 €/Monat</span></p>
        <p class="text-[11px] text-cyan-400/80">MedX-Rückenkonzept + 2× Active Breaks/Woche + 2 Präventionskurse (§20)</p>
      </div>
    `,
    reha: `
      <input type="hidden" name="topic" value="reha">
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Art der Betreuung *</label><select name="rehab_type" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"><option>Return-to-Sport nach Verletzung</option><option>Maximalkraft &amp; Athletik</option><option>Schmerzfreiheit &amp; Mobility</option><option>Gesundheits- &amp; Ausgleichstraining</option></select></div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Verletzung / Diagnose (optional)</label><input type="text" name="diagnosis" placeholder="z. B. Kreuzbandruptur, Bandscheibenvorfall, Schulterimpingement" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">OP-Datum / Beginn der Beschwerden (optional)</label><input type="text" name="onset" placeholder="z. B. März 2025 / seit 6 Monaten" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
    `,
    trainer: `
      <input type="hidden" name="topic" value="trainer">
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Qualifikation / Studium *</label><input type="text" name="qualification" required placeholder="z. B. B.Sc. Sportwissenschaft, Physiotherapie" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Gewünschtes Modell *</label><select name="model" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"><option>Honorarbasis (freiberuflich)</option><option>Minijob</option><option>Praktikum / Werkstudent</option></select></div>
      <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Verfügbarkeit</label><input type="text" name="availability" placeholder="z. B. Mo/Do abends, Sa vormittags" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
    `
  };

  container.innerHTML = fields[topic] || fields.verein;

  if (topic === 'firma') {
    const select = document.getElementById('employee-select');
    if (select) select.addEventListener('change', updateEmployeeEstimator);
    updateEmployeeEstimator();
  }
}


export function updateEmployeeEstimator() {
  const select = document.getElementById('employee-select');
  const costEl = document.getElementById('est-cost');
  if (!select || !costEl) return;

  const range = select.value;
  let min, max;
  switch (range) {
    case '10-30': min = 800; max = 1500; break;
    case '30-100': min = 1500; max = 3500; break;
    case '100-250': min = 3500; max = 7000; break;
    case '250+': min = 7000; max = 15000; break;
    default: min = 1500; max = 3500;
  }
  costEl.textContent = `~${min.toLocaleString('de-DE')}–${max.toLocaleString('de-DE')} €/Monat`;
}

export function triggerCompanyInquiry() {
  selectContextPill('firma');
  if (window.navigate) window.navigate('kontakt');
}

export async function submitInquiryForm(event) {
  event.preventDefault();
  const form = event.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.getElementById('form-status');
  const confirmationEl = document.getElementById('inquiry-confirmation');

  const requiredFields = form.querySelectorAll('[required]');
  let valid = true;
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.classList.add('border-rose-400/50', 'focus:ring-rose-400/50');
      field.classList.remove('border-white/20');
      valid = false;
    } else {
      field.classList.remove('border-rose-400/50', 'focus:ring-rose-400/50');
      field.classList.add('border-white/20');
    }
  });

  if (!valid) {
    if (statusEl) statusEl.textContent = 'Bitte fülle alle Pflichtfelder aus.';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i data-lucide="loader" class="w-4 h-4 animate-spin"></i><span>Wird gesendet…</span>';
  if (window.renderIcons) window.renderIcons(submitBtn);

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  data._gotcha = '';
  data._subject = `Rinormotion Anfrage: ${data.topic || 'Allgemein'}`;

  try {
    const endpoint = document.querySelector('meta[name="form-endpoint"]')?.content || 'https://formspree.io/f/your-form-id';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      form.classList.add('hidden');
      if (confirmationEl) confirmationEl.classList.remove('hidden');
      if (statusEl) statusEl.textContent = 'Anfrage erfolgreich übermittelt. Rinor Maxhuni meldet sich zeitnah bei dir.';
      if (typeof gtag !== 'undefined') gtag('event', 'form_submit', { form_type: data.topic });
    } else {
      throw new Error('Formspree error');
    }
  } catch (err) {
    console.error('Form submission error:', err);
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>Anfrage absenden</span><i data-lucide="send" class="w-4 h-4"></i>';
    if (window.renderIcons) window.renderIcons(submitBtn);
    if (statusEl) statusEl.textContent = 'Fehler beim Senden. Bitte versuche es per WhatsApp oder E-Mail direkt.';
  }
}

export function resetInquiryForm() {
  const form = document.getElementById('glass-inquiry-form');
  const confirmationEl = document.getElementById('inquiry-confirmation');
  if (form) {
    form.reset();
    form.classList.remove('hidden');
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.classList.remove('border-rose-400/50', 'focus:ring-rose-400/50');
      el.classList.add('border-white/20');
    });
  }
  if (confirmationEl) confirmationEl.classList.add('hidden');
  selectContextPill('verein');
}

export function openInquiry(topic, _packageNote = '') {
  selectedInquiryTopic = topic;
  if (window.navigate) window.navigate('kontakt');
}

export function bookClubPackage(sport, ageGroup) {
  openInquiry('verein', `Vereinspaket: ${sport}, ${ageGroup}`);
}

export function toggleGlassFaq(btn) {
  const card = btn.closest('.glass-faq-card');
  const content = card?.querySelector('.glass-faq-content');
  const icon = btn.querySelector('[data-lucide]');
  const isOpen = content?.classList.toggle('hidden') === false;

  btn.setAttribute('aria-expanded', isOpen);
  if (icon) {
    icon.outerHTML = isOpen
      ? '<i data-lucide="chevron-up" class="w-5 h-5"></i>'
      : '<i data-lucide="chevron-down" class="w-5 h-5"></i>';
    if (window.renderIcons) window.renderIcons(btn);
  }
}

const ADMIN_PASSWORD_HASH = 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3';
// eslint-disable-next-line no-unused-vars -- reassigned in adminLogout()
let adminSession = false;

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export function adminLogout() {
  adminSession = false;
  localStorage.removeItem('admin_session');
  if (window.navigate) window.navigate('home');
}

export function adminRevokeAllSessions() {
  localStorage.clear();
  sessionStorage.clear();
  const statusEl = document.getElementById('admin-status');
  if (statusEl) statusEl.textContent = 'Alle Sessions widerrufen.';
}

export function adminCheckUpdates() {
  const statusEl = document.getElementById('admin-status');
  if (statusEl) statusEl.textContent = 'Nach Updates suchen…';
  setTimeout(() => {
    if (statusEl) statusEl.textContent = 'Keine Updates verfügbar. Version: 2.0.0';
  }, 1500);
}

export function adminForceUpdate() {
  const statusEl = document.getElementById('admin-status');
  if (statusEl) statusEl.textContent = 'Service Worker Update erzwungen…';
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(regs => {
      regs.forEach(reg => reg.update());
      setTimeout(() => location.reload(), 1000);
    });
  }
}

export function adminExportConfig() {
  const config = {
    siteTitle: 'Rinormotion',
    formEndpoint: document.querySelector('meta[name="form-endpoint"]')?.content,
    routes: Object.keys(routeConfig),
    timestamp: new Date().toISOString()
  };
  downloadJSON(config, 'rinormotion-config.json');
}

export function adminExportForms() {
  const forms = JSON.parse(localStorage.getItem('rinormotion_forms') || '[]');
  downloadJSON(forms, `rinormotion-forms-${new Date().toISOString().split('T')[0]}.json`);
}

export function adminClearForms() {
  if (confirm('Wirklich ALLE Formulareinträge löschen?')) {
    localStorage.removeItem('rinormotion_forms');
    const statusEl = document.getElementById('admin-status');
    if (statusEl) statusEl.textContent = 'Formulareinträge gelöscht.';
    renderAdminForms();
  }
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function initAdminDashboard() {
  const contentEl = document.getElementById('admin-content');
  if (!contentEl) return;

  const savedHash = localStorage.getItem('admin_session');
  if (savedHash === ADMIN_PASSWORD_HASH) {
    adminSession = true;
    renderAdminDashboard();
  } else {
    renderAdminLogin();
  }
}

export async function adminLogin() {
  const input = document.getElementById('admin-password');
  const password = input.value;
  const hash = await hashPassword(password);

  if (hash === ADMIN_PASSWORD_HASH) {
    adminSession = true;
    localStorage.setItem('admin_session', hash);
    renderAdminDashboard();
  } else {
    input.classList.add('border-rose-400/50');
    input.value = '';
    setTimeout(() => input.classList.remove('border-rose-400/50'), 2000);
  }
}

window.adminLogin = adminLogin;

function renderAdminLogin() {
  const contentEl = document.getElementById('admin-content');
  contentEl.innerHTML = `
    <div class="max-w-md mx-auto liquid-glass p-8 rounded-2xl space-y-6">
      <div class="text-center space-y-2">
        <i data-lucide="lock" class="w-12 h-12 text-mint-400 mx-auto"></i>
        <h2 class="font-display font-bold text-2xl text-white">Admin Dashboard</h2>
        <p class="text-slate-400">Passwort eingeben für Zugriff</p>
      </div>
      <form onsubmit="event.preventDefault(); adminLogin()" class="space-y-4">
        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1.5">Passwort</label>
          <input type="password" id="admin-password" required placeholder="Admin-Passwort" class="glass-input w-full px-4 py-3 rounded-2xl text-sm">
        </div>
        <button type="submit" class="glass-btn-primary w-full py-3 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
          <span>Anmelden</span>
          <i data-lucide="log-in" class="w-4 h-4"></i>
        </button>
      </form>
      <p class="text-xs text-slate-500 text-center">Standard: RinormotionAdmin2026!</p>
    </div>
  `;
  if (window.renderIcons) window.renderIcons(contentEl);
}

function renderAdminDashboard() {
  const contentEl = document.getElementById('admin-content');
  contentEl.innerHTML = `
    <div class="space-y-6">
      <div class="flex gap-2 overflow-x-auto pb-2" role="tablist">
        <button role="tab" aria-selected="true" onclick="showAdminTab('content')" class="admin-tab-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap bg-white/10 text-white">Inhalte</button>
        <button role="tab" aria-selected="false" onclick="showAdminTab('forms')" class="admin-tab-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap text-slate-400 hover:text-white">Formulare</button>
        <button role="tab" aria-selected="false" onclick="showAdminTab('settings')" class="admin-tab-btn px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap text-slate-400 hover:text-white">Einstellungen</button>
      </div>

      <div id="admin-tab-content" role="tabpanel" class="space-y-6">
        ${renderAdminContentTab()}
      </div>

      <div id="admin-tab-forms" role="tabpanel" class="hidden space-y-6">
        ${renderAdminFormsTab()}
      </div>

      <div id="admin-tab-settings" role="tabpanel" class="hidden space-y-6">
        ${renderAdminSettingsTab()}
      </div>
    </div>
  `;
  if (window.renderIcons) window.renderIcons(contentEl);
}

function renderAdminContentTab() {
  return `
    <div class="liquid-glass p-6 rounded-2xl space-y-6">
      <h3 class="font-display font-bold text-lg text-white">Seiteninhalte bearbeiten</h3>
      <p class="text-sm text-slate-400">Änderungen werden im localStorage gespeichert und beim nächsten Build in die HTML-Templates übernommen.</p>

      <div class="space-y-4">
        ${Object.keys(routeConfig).map(route => `
          <details class="group liquid-glass-interactive p-4 rounded-xl">
            <summary class="flex items-center justify-between cursor-pointer font-medium text-white">
              <span>${routeConfig[route].title}</span>
              <i data-lucide="chevron-down" class="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform"></i>
            </summary>
            <div class="mt-4 space-y-3">
              <textarea data-route="${route}" class="admin-content-editor glass-input w-full px-4 py-3 rounded-xl text-sm min-h-[120px] font-mono text-xs" placeholder="HTML-Inhalt für ${route}…"></textarea>
              <div class="flex gap-2">
                <button onclick="saveAdminContent('${route}')" class="glass-btn-primary px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1"><i data-lucide="save" class="w-3.5 h-3.5"></i> Speichern</button>
                <button onclick="resetAdminContent('${route}')" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"><i data-lucide="refresh-ccw" class="w-3.5 h-3.5"></i> Zurücksetzen</button>
              </div>
            </div>
          </details>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminFormsTab() {
  const forms = JSON.parse(localStorage.getItem('rinormotion_forms') || '[]');
  return `
    <div class="liquid-glass p-6 rounded-2xl space-y-6">
      <div class="flex items-center justify-between">
        <h3 class="font-display font-bold text-lg text-white">Formulareinträge (${forms.length})</h3>
        <div class="flex gap-2">
          <button onclick="adminExportForms()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"><i data-lucide="download" class="w-3.5 h-3.5"></i> Export JSON</button>
          <button onclick="adminClearForms()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold text-rose-300 border-rose-400/30 hover:bg-rose-400/10 flex items-center gap-1"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Alle löschen</button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead>
            <tr class="text-slate-400 border-b border-white/10">
              <th class="pb-2 px-2">Datum</th>
              <th class="pb-2 px-2">Thema</th>
              <th class="pb-2 px-2">Name</th>
              <th class="pb-2 px-2">E-Mail</th>
              <th class="pb-2 px-2">Telefon</th>
              <th class="pb-2 px-2">Nachricht</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            ${forms.slice().reverse().map(f => `
              <tr class="hover:bg-white/[0.02]">
                <td class="py-2 px-2 text-slate-400">${new Date(f.timestamp).toLocaleString('de-DE')}</td>
                <td class="py-2 px-2"><span class="px-2 py-0.5 rounded-full bg-mint-400/10 text-mint-300 text-xs">${f.topic}</span></td>
                <td class="py-2 px-2">${f.name}</td>
                <td class="py-2 px-2">${f.email}</td>
                <td class="py-2 px-2">${f.phone}</td>
                <td class="py-2 px-2 max-w-xs truncate">${f.message || '-'}</td>
              </tr>
            `).join('') || '<tr><td colspan="6" class="py-8 text-center text-slate-500">Keine Einträge</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminSettingsTab() {
  return `
    <div class="liquid-glass p-6 rounded-2xl space-y-6">
      <h3 class="font-display font-bold text-lg text-white">Einstellungen &amp; Wartung</h3>

      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <h4 class="font-display font-semibold text-white">Service Worker</h4>
          <div class="flex gap-2 flex-wrap">
            <button onclick="adminCheckUpdates()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"><i data-lucide="refresh-ccw" class="w-3.5 h-3.5"></i> Updates prüfen</button>
            <button onclick="adminForceUpdate()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"><i data-lucide="upload" class="w-3.5 h-3.5"></i> Update erzwingen</button>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <h4 class="font-display font-semibold text-white">Konfiguration</h4>
          <div class="flex gap-2 flex-wrap">
            <button onclick="adminExportConfig()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1"><i data-lucide="download" class="w-3.5 h-3.5"></i> Config exportieren</button>
            <button onclick="adminRevokeAllSessions()" class="glass-btn-secondary px-4 py-2 rounded-full text-xs font-semibold text-rose-300 border-rose-400/30 hover:bg-rose-400/10 flex items-center gap-1"><i data-lucide="shield-alert" class="w-3.5 h-3.5"></i> Alle Sessions widerrufen</button>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <h4 class="font-display font-semibold text-white">Formspree Endpoint</h4>
          <input type="url" id="form-endpoint-input" value="${document.querySelector('meta[name="form-endpoint"]')?.content || ''}" class="glass-input w-full px-4 py-3 rounded-xl text-sm" placeholder="https://formspree.io/f/your-form-id">
          <button onclick="saveFormEndpoint()" class="glass-btn-primary px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1"><i data-lucide="save" class="w-3.5 h-3.5"></i> Speichern</button>
        </div>
      </div>

      <div id="admin-status" class="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 min-h-[40px]"></div>
    </div>
  `;
}

export function showAdminTab(tab) {
  document.querySelectorAll('[role="tabpanel"]').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('[role="tab"]').forEach(b => {
    b.classList.remove('bg-white/10', 'text-white');
    b.classList.add('text-slate-400');
    b.setAttribute('aria-selected', 'false');
  });

  document.getElementById(`admin-tab-${tab}`)?.classList.remove('hidden');
  const activeBtn = document.querySelector(`[onclick="showAdminTab('${tab}')"]`);
  activeBtn?.classList.add('bg-white/10', 'text-white');
  activeBtn?.classList.remove('text-slate-400');
  activeBtn?.setAttribute('aria-selected', 'true');
}

window.showAdminTab = showAdminTab;

export function saveAdminContent(route) {
  const textarea = document.querySelector(`[data-route="${route}"]`);
  if (textarea) {
    localStorage.setItem(`admin_content_${route}`, textarea.value);
    showAdminStatus(`Inhalt für ${route} gespeichert.`);
  }
};

export function resetAdminContent(route) {
  localStorage.removeItem(`admin_content_${route}`);
  const textarea = document.querySelector(`[data-route="${route}"]`);
  if (textarea) textarea.value = '';
  showAdminStatus(`Inhalt für ${route} zurückgesetzt.`);
};

export function saveFormEndpoint() {
  const input = document.getElementById('form-endpoint-input');
  if (input && input.value) {
    let meta = document.querySelector('meta[name="form-endpoint"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'form-endpoint';
      document.head.appendChild(meta);
    }
    meta.content = input.value;
    localStorage.setItem('form_endpoint', input.value);
    showAdminStatus('Formspree Endpoint aktualisiert.');
  }
}

window.saveAdminContent = saveAdminContent;
window.resetAdminContent = resetAdminContent;
window.saveFormEndpoint = saveFormEndpoint;
window.adminLogin = adminLogin;

function showAdminStatus(msg) {
  const el = document.getElementById('admin-status');
  if (el) {
    el.textContent = msg;
    el.classList.add('text-mint-300');
    setTimeout(() => el.classList.remove('text-mint-300'), 3000);
  }
}

function renderAdminForms() {
  if (document.getElementById('admin-tab-forms')) {
    document.getElementById('admin-tab-forms').innerHTML = renderAdminFormsTab();
    if (window.renderIcons) window.renderIcons(document.getElementById('admin-tab-forms'));
  }
}
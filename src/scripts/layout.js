import { getBasePath } from './routes.js';

export function renderHeader() {
  const basePath = getBasePath();
  return `
    <nav class="liquid-glass-header w-full border-b border-white/10" aria-label="Hauptnavigation">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-18">
          <a href="${basePath}" data-route="home" class="flex items-center gap-2.5 shrink-0" aria-label="Rinormotion Startseite">
            <svg class="w-7 h-7 text-mint-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="15" stroke="currentColor" stroke-width="2"/>
              <path d="M21.3 10.7 16 16l-3.3 3.3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M16 16l2.6 2.6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
            <span class="font-display font-extrabold text-lg lg:text-xl text-white tracking-tight">Rinormotion</span>
          </a>

          <div class="hidden lg:flex items-center gap-1">
            <a href="#" data-route="home" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors" aria-current="page">Start</a>
            <a href="#" data-route="vereine" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors">Vereine</a>
            <a href="#" data-route="firmen" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors">Firmen</a>
            <a href="#" data-route="personal-training" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors">1:1 Coaching</a>
            <a href="#" data-route="trainer-werden" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors">Trainer werden</a>
            <a href="#" data-route="kontakt" class="nav-pill px-4 py-2 rounded-full text-sm font-semibold text-slate-400 hover:text-white transition-colors">Kontakt</a>
          </div>

          <div class="hidden lg:flex items-center gap-3">
            <a href="https://wa.me/491788066349" target="_blank" rel="noopener" class="liquid-glass-interactive px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white transition-colors" aria-label="WhatsApp">
              <i data-lucide="message-circle" class="w-4 h-4 inline-block align-middle mr-1"></i>
              0178 8066349
            </a>
            <button onclick="navigate('kontakt')" class="glass-btn-primary px-5 py-2 rounded-full font-display font-bold text-sm flex items-center gap-2">
              <span>Erstgespräch</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <button id="mobile-menu-btn" class="lg:hidden liquid-glass-interactive p-2 rounded-xl" aria-label="Menü öffnen" aria-expanded="false" aria-controls="mobile-dock">
            <i data-lucide="menu" class="w-6 h-6 text-white"></i>
          </button>
        </div>
      </div>
    </nav>
  `;
}

export function renderFooter() {
  const basePath = getBasePath();
  return `
    <footer class="liquid-glass-footer border-t border-white/10 pt-12 pb-8" role="contentinfo">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div class="lg:col-span-1 space-y-4">
            <a href="${basePath}" data-route="home" class="flex items-center gap-2.5" aria-label="Rinormotion Startseite">
              <svg class="w-7 h-7 text-mint-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="15" stroke="currentColor" stroke-width="2"/>
                <path d="M21.3 10.7 16 16l-3.3 3.3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M16 16l2.6 2.6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
              <span class="font-display font-extrabold text-lg text-white tracking-tight">Rinormotion</span>
            </a>
            <p class="text-sm text-slate-400 leading-relaxed">
              Ganzheitliche Sportwissenschaft &amp; Sportphysiotherapie.
              Evidenzbasiert. Persönlich. Nachhaltig.
            </p>
            <div class="flex gap-4 pt-2">
              <a href="https://www.instagram.com/rinormotion/" target="_blank" rel="noopener" class="liquid-glass-interactive p-2 rounded-xl text-slate-400 hover:text-white transition-colors" aria-label="Instagram">
                <i data-lucide="instagram" class="w-5 h-5"></i>
              </a>
              <a href="https://www.linkedin.com/in/rinor-maxhuni/" target="_blank" rel="noopener" class="liquid-glass-interactive p-2 rounded-xl text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          <nav class="space-y-3" aria-label="Leistungen">
            <h3 class="font-display font-bold text-sm text-white uppercase tracking-wider">Leistungen</h3>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="#" data-route="vereine" class="hover:text-white transition-colors">Vereine &amp; Teams</a></li>
              <li><a href="#" data-route="firmen" class="hover:text-white transition-colors">Firmen &amp; MedX</a></li>
              <li><a href="#" data-route="personal-training" class="hover:text-white transition-colors">1:1 Personal Training</a></li>
              <li><a href="#" data-route="trainer-werden" class="hover:text-white transition-colors">Trainer werden</a></li>
            </ul>
          </nav>

          <nav class="space-y-3" aria-label="Rechtliches">
            <h3 class="font-display font-bold text-sm text-white uppercase tracking-wider">Rechtliches</h3>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="#" data-route="impressum" class="hover:text-white transition-colors">Impressum</a></li>
              <li><a href="#" data-route="datenschutz" class="hover:text-white transition-colors">Datenschutz</a></li>
            </ul>
          </nav>

          <div class="space-y-3" aria-label="Kontakt">
            <h3 class="font-display font-bold text-sm text-white uppercase tracking-wider">Kontakt</h3>
            <address class="not-italic text-sm text-slate-400 space-y-2">
              <a href="https://wa.me/491788066349" target="_blank" rel="noopener" class="flex items-center gap-2 hover:text-white transition-colors">
                <i data-lucide="message-circle" class="w-4 h-4 text-green-400 shrink-0"></i>
                <span>WhatsApp: 0178 8066349</span>
              </a>
              <a href="tel:+491788066349" class="flex items-center gap-2 hover:text-white transition-colors">
                <i data-lucide="phone" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                <span>Telefon: 0178 8066349</span>
              </a>
              <a href="mailto:kontakt@rinormotion.de" class="flex items-center gap-2 hover:text-white transition-colors">
                <i data-lucide="mail" class="w-4 h-4 text-cyan-400 shrink-0"></i>
                <span>kontakt@rinormotion.de</span>
              </a>
              <div class="flex items-center gap-2">
                <i data-lucide="map-pin" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                <span>Siegerland · Westerwald · Marburg</span>
              </div>
            </address>
          </div>
        </div>

        <div class="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-xs text-slate-500">
            &copy; ${new Date().getFullYear()} Rinormotion – Rinor Maxhuni. Alle Rechte vorbehalten.
          </p>
          <div class="flex items-center gap-6 text-xs text-slate-500">
            <span>Made with <i data-lucide="heart" class="w-3 h-3 text-rose-400 inline" aria-hidden="true"></i> in NRW</span>
            <a href="#" data-route="impressum" class="hover:text-white transition-colors">Impressum</a>
            <span aria-hidden="true">·</span>
            <a href="#" data-route="datenschutz" class="hover:text-white transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function renderMobileDock() {
  return `
    <div class="liquid-glass-dock border-t border-white/10">
      <div class="flex items-center justify-around h-16">
        <button data-route="home" class="mobile-dock-btn flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-400" aria-label="Startseite" aria-selected="true">
          <i data-lucide="compass" class="w-5 h-5"></i>
          <span class="text-[10px] font-medium">Start</span>
        </button>
        <button data-route="vereine" class="mobile-dock-btn flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-400" aria-label="Vereine" aria-selected="false">
          <i data-lucide="trophy" class="w-5 h-5"></i>
          <span class="text-[10px] font-medium">Vereine</span>
        </button>
        <button data-route="firmen" class="mobile-dock-btn flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-400" aria-label="Firmen" aria-selected="false">
          <i data-lucide="building-2" class="w-5 h-5"></i>
          <span class="text-[10px] font-medium">Firmen</span>
        </button>
        <button data-route="personal-training" class="mobile-dock-btn flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-400" aria-label="1:1 Coaching" aria-selected="false">
          <i data-lucide="activity" class="w-5 h-5"></i>
          <span class="text-[10px] font-medium">1:1</span>
        </button>
        <button data-route="kontakt" class="mobile-dock-btn flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-400" aria-label="Kontakt" aria-selected="false">
          <i data-lucide="message-circle" class="w-5 h-5"></i>
          <span class="text-[10px] font-medium">Kontakt</span>
        </button>
      </div>
    </div>
  `;
}

export function initLayout() {
  document.getElementById('site-header').innerHTML = renderHeader();
  document.getElementById('site-footer').innerHTML = renderFooter();
  document.getElementById('mobile-dock').innerHTML = renderMobileDock();

  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDock = document.getElementById('mobile-dock');
  if (menuBtn && mobileDock) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDock.classList.toggle('translate-y-full');
      menuBtn.setAttribute('aria-expanded', !isOpen);
      menuBtn.innerHTML = isOpen
        ? '<i data-lucide="x" class="w-6 h-6 text-white"></i>'
        : '<i data-lucide="menu" class="w-6 h-6 text-white"></i>';
      if (window.renderIcons) window.renderIcons(menuBtn);
    });
  }
}
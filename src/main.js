import './styles/main.css';
import { views } from './scripts/views.js';
import { routeConfig, parseRouteFromUrl, updateDocumentMeta, getBasePath } from './scripts/routes.js';
import { renderIcons } from './scripts/icons.js';
import { initLayout } from './scripts/layout.js';
import {
  bindSpecularGlassTracking,
  setAssistantGoal,
  setAssistantLevel,
  setAssistantPain,
  updateAssistantUI,
  selectContextPill,
  resetInquiryForm,
  submitInquiryForm,
  openInquiry,
  bookClubPackage,
  updateEmployeeEstimator,
  triggerCompanyInquiry,
  toggleGlassFaq,
  adminLogout,
  adminRevokeAllSessions,
  adminCheckUpdates,
  adminForceUpdate,
  adminExportConfig,
  adminExportForms,
  adminClearForms,
  initAdminDashboard,
  showAdminTab,
  saveAdminContent,
  resetAdminContent,
  saveFormEndpoint,
  adminLogin
} from './scripts/utils.js';

// Handle GitHub Pages 404 redirect (must run before any other code)
(function() {
  const basePath = getBasePath();
  const redirectParam = new URLSearchParams(window.location.search).get('redirect');
  if (redirectParam) {
    // Remove the redirect param and navigate to the intended route
    const cleanUrl = basePath + decodeURIComponent(redirectParam);
    window.history.replaceState({}, '', cleanUrl);
  }
})();

// console.log('[Rinormotion] main.js loaded');

// eslint-disable-next-line no-unused-vars -- reassigned in navigate()
const activeRoute = 'home';
// eslint-disable-next-line prefer-const -- reassigned in navigate()
let selectedInquiryTopic = 'verein';
let selectedPackageNote = '';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (_e) => {
  // Note: prefersReducedMotion is const, but we only read it at render time
});

function renderRoute(route) {
  const viewport = document.getElementById('app-viewport');
  if (!viewport) {
    console.error('[Rinormotion] app-viewport not found');
    return;
  }
  viewport.innerHTML = views[route]();

  document.querySelectorAll('.nav-pill').forEach(pill => {
    if (pill.dataset.route === route) {
      pill.classList.add('bg-white/15', 'text-white', 'shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]');
      pill.setAttribute('aria-current', 'page');
      pill.classList.remove('text-slate-400', 'hover:text-white');
    } else {
      pill.classList.remove('bg-white/15', 'text-white', 'shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]');
      pill.removeAttribute('aria-current');
      pill.classList.add('text-slate-400', 'hover:text-white');
    }
  });

  document.querySelectorAll('.mobile-dock-btn').forEach(btn => {
    if (btn.dataset.route === route) {
      btn.classList.add('bg-white/15', 'text-emerald-300', 'shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]');
      btn.setAttribute('aria-selected', 'true');
      btn.classList.remove('text-slate-400');
    } else {
      btn.classList.remove('bg-white/15', 'text-emerald-300', 'shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]');
      btn.setAttribute('aria-selected', 'false');
      btn.classList.add('text-slate-400');
    }
  });

  const mainContent = document.querySelector('main[id="app-viewport"] > .spatial-view, main[id="app-viewport"] > section, main[id="app-viewport"] > div');
  if (mainContent) {
    mainContent.setAttribute('tabindex', '-1');
    mainContent.focus({ preventScroll: true });
  }

  if (route === 'home') {
    updateAssistantUI();
  } else if (route === 'kontakt') {
    selectContextPill(selectedInquiryTopic);
    if (selectedPackageNote) {
      const msgBox = document.getElementById('inquiry-message-box');
      if (msgBox) msgBox.value = selectedPackageNote;
      selectedPackageNote = '';
    }
  }

  renderIcons();
  bindSpecularGlassTracking();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

  if (route === 'admin') {
    initAdminDashboard();
  }
}

function parseRouteFromUrlLocal() {
  const basePath = getBasePath();
  const path = window.location.pathname.replace(basePath, '').replace(/^\//, '') || 'home';
  const hash = window.location.hash.replace(/^#/, '').split(/[?#]/, 1)[0];
  const route = hash || path;
  return routeConfig[route] ? route : 'home';
}

function navigate(route, pushState = true) {
  if (!views[route]) route = 'home';
  activeRoute = route;

  if (pushState) {
    const config = routeConfig[route] || routeConfig.home;
    const basePath = getBasePath();
    const url = config.canonical === basePath ? basePath : basePath + config.canonical.replace(/^\//, '');
    history.pushState({ route }, '', url);
  }

  updateDocumentMeta(route);
  renderRoute(route);
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-route]');
  if (link && (link.tagName === 'A' || link.tagName === 'BUTTON')) {
    e.preventDefault();
    navigate(link.dataset.route);
  }
});

window.addEventListener('popstate', () => {
  navigate(parseRouteFromUrl(), false);
});

function initLayoutComponents() {
  initLayout();
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    // console.log('[Rinormotion] DOMContentLoaded fired');
    initLayoutComponents();
    const initialRoute = parseRouteFromUrlLocal();
    activeRoute = initialRoute;
    updateDocumentMeta(initialRoute);
    renderRoute(initialRoute);
    // console.log('[Rinormotion] Initialization complete, route:', initialRoute);
  } catch (err) {
    console.error('[Rinormotion] Initialization error:', err);
    showFatalError(err);
  }
});

window.addEventListener('error', (e) => {
  console.error('[Rinormotion] Global error:', e.error);
  showFatalError(e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('[Rinormotion] Unhandled promise rejection:', e.reason);
  showFatalError(e.reason);
});

function showFatalError(err) {
  const viewport = document.getElementById('app-viewport');
  if (viewport) {
    viewport.innerHTML = `
      <div class="liquid-glass p-8 max-w-2xl mx-auto text-center">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-400/20 flex items-center justify-center">
          <i data-lucide="alert-triangle" class="w-8 h-8 text-rose-400"></i>
        </div>
        <h2 class="font-display font-bold text-xl text-white mb-2">Anwendungfehler</h2>
        <p class="text-slate-300 mb-4">Ein unerwarteter Fehler ist aufgetreten:</p>
        <pre class="text-left text-xs bg-rino-950/50 p-4 rounded-xl overflow-auto max-h-64 text-rose-300">${err?.stack || err?.message || String(err)}</pre>
        <button onclick="location.reload()" class="glass-btn-primary mt-4 px-6 py-2 rounded-full">
          <i data-lucide="refresh-cw" class="w-4 h-4 mr-2"></i>Neu laden
        </button>
      </div>
    `;
    renderIcons();
  }
}

window.navigate = navigate;
window.renderIcons = renderIcons;
window.updateAssistantUI = updateAssistantUI;
window.selectContextPill = selectContextPill;
window.resetInquiryForm = resetInquiryForm;
window.submitInquiryForm = submitInquiryForm;
window.openInquiry = openInquiry;
window.bookClubPackage = bookClubPackage;
window.updateEmployeeEstimator = updateEmployeeEstimator;
window.triggerCompanyInquiry = triggerCompanyInquiry;
window.toggleGlassFaq = toggleGlassFaq;
window.adminLogout = adminLogout;
window.adminRevokeAllSessions = adminRevokeAllSessions;
window.adminCheckUpdates = adminCheckUpdates;
window.adminForceUpdate = adminForceUpdate;
window.adminExportConfig = adminExportConfig;
window.adminExportForms = adminExportForms;
window.adminClearForms = adminClearForms;
window.setAssistantGoal = setAssistantGoal;
window.setAssistantLevel = setAssistantLevel;
window.setAssistantPain = setAssistantPain;
window.showAdminTab = showAdminTab;
window.saveAdminContent = saveAdminContent;
window.resetAdminContent = resetAdminContent;
window.saveFormEndpoint = saveFormEndpoint;
window.adminLogin = adminLogin;
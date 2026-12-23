import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { readInitialLanguage } from './context/LanguageContext';
import { installPagePreloading, loadPage } from './pageLoader';
import { markHydration } from './utils/hydration';
import { loadAnalytics } from './utils/analytics';
import { resolvePageLocation } from './utils/routing';
import './index.css';

// Google Maps Platform Tier-1 quota and auth-failure defense listener
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

async function start() {
  const root = document.getElementById('root')!;
  await loadPage(resolvePageLocation(window.location.pathname).route);

  // Prerendered HTML is English. Other saved languages need a full render.
  if (root.hasChildNodes() && readInitialLanguage() === 'en') {
    markHydration();
    hydrateRoot(root, <App />);
  } else {
    createRoot(root).render(<App />);
  }
}

/** Runs non-essential work after the page has loaded and the browser is idle. */
function whenIdle(task: () => void) {
  const schedule = () => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(task, { timeout: 6000 });
    else setTimeout(task, 2500);
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
}

void start();
installPagePreloading();
whenIdle(loadAnalytics);

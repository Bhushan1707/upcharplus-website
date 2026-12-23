import type { PageLocation } from './routing';

/**
 * Privacy rules: send event names and public page paths only. Never pass form values,
 * the selected service or doctor of a request, reference codes or URL query strings.
 */
type AnalyticsEvent =
  | 'page_view'
  | 'service_page_view'
  | 'doctor_profile_view'
  | 'appointment_form_start'
  | 'appointment_submit'
  | 'phone_click'
  | 'whatsapp_click'
  | 'directions_click';

type DataLayerWindow = Window & { dataLayer?: unknown[] };

const GTM_ID = import.meta.env?.VITE_GTM_ID?.trim() ?? '';
const GA_ID = import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim() ?? '';
const isEnabled = Boolean(GTM_ID || GA_ID);

function push(...entry: unknown[]): void {
  const target = window as DataLayerWindow;
  target.dataLayer = target.dataLayer ?? [];
  target.dataLayer.push(entry[0]);
}

/** gtag.js requires the arguments object itself, not an array. */
function gtag(..._args: unknown[]): void {
  // eslint-disable-next-line prefer-rest-params
  push(arguments);
}

export function trackEvent(event: AnalyticsEvent, params: { page_path?: string } = {}): void {
  if (!isEnabled || typeof window === 'undefined') return;
  const payload = { page_path: window.location.pathname, ...params };
  if (GTM_ID) push({ event, ...payload });
  else gtag('event', event, payload);
}

export function trackPageView(location: PageLocation): void {
  const params = { page_path: location.path };
  trackEvent('page_view', params);
  if (location.route === 'service') trackEvent('service_page_view', params);
  if (location.route === 'team-member') trackEvent('doctor_profile_view', params);
}

/** Tracks phone, WhatsApp and directions links anywhere on the site. */
export function installLinkClickTracking(): () => void {
  if (!isEnabled) return () => {};
  const onClick = (event: MouseEvent) => {
    const href = (event.target as Element | null)?.closest?.('a')?.href ?? '';
    if (href.startsWith('tel:')) trackEvent('phone_click');
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent('whatsapp_click');
    else if (/^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(href)) {
      trackEvent('directions_click');
    }
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
}

/** Loads the configured tag after the page is idle. Events recorded earlier are kept in order. */
export function loadAnalytics(): void {
  if (!isEnabled) return;
  const script = document.createElement('script');
  script.async = true;
  if (GTM_ID) {
    push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  } else {
    (window as DataLayerWindow).dataLayer?.unshift(
      toArguments('js', new Date()),
      // Page views are sent by the app so that in-site navigation is counted once
      toArguments('config', GA_ID, { send_page_view: false, allow_google_signals: false })
    );
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  }
  document.head.appendChild(script);
}

function toArguments(..._args: unknown[]): IArguments {
  // eslint-disable-next-line prefer-rest-params
  return arguments;
}

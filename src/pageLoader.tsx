import React, { useEffect, useState } from 'react';
import { resolvePageLocation, type AppRoute } from './utils/routing';

/** One JavaScript chunk per page. The app shell (header, footer, dialogs) stays in the main bundle. */
const PAGE_LOADERS = {
  home: () => import('./components/HomePage').then((m) => m.HomePage),
  about: () => import('./components/about/AboutPage').then((m) => m.AboutPage),
  services: () => import('./components/services/ServicesPage').then((m) => m.ServicesPage),
  service: () => import('./components/services/ServiceDetailPage').then((m) => m.ServiceDetailPage),
  diagnostics: () => import('./components/diagnostics/DiagnosticsPage').then((m) => m.DiagnosticsPage),
  facilities: () => import('./components/facilities/FacilitiesPage').then((m) => m.FacilitiesPage),
  packages: () => import('./components/packages/HealthPackagesPage').then((m) => m.HealthPackagesPage),
  'patient-info': () =>
    import('./components/patient-info/PatientInformationPage').then((m) => m.PatientInformationPage),
  'health-awareness': () =>
    import('./components/health-awareness/HealthAwarenessPage').then((m) => m.HealthAwarenessPage),
  'health-article': () =>
    import('./components/health-awareness/HealthArticleDetailPage').then((m) => m.HealthArticleDetailPage),
  faqs: () => import('./components/faq/FaqPage').then((m) => m.FaqPage),
  contact: () => import('./components/contact/ContactPage').then((m) => m.ContactPage),
  location: () => import('./components/location/LocationPage').then((m) => m.LocationPage),
  team: () => import('./components/team/LeadershipPage').then((m) => m.LeadershipPage),
  'team-member': () =>
    import('./components/team/TeamMemberProfilePage').then((m) => m.TeamMemberProfilePage),
  'not-found': () => import('./components/NotFoundPage').then((m) => m.NotFoundPage),
};

type PageProps<K extends AppRoute> =
  Awaited<ReturnType<(typeof PAGE_LOADERS)[K]>> extends React.FC<infer P> ? P : never;

const loadedPages: Partial<Record<AppRoute, React.ComponentType<never>>> = {};

/** Loads a page chunk once. Server rendering and hydration await this before rendering. */
export async function loadPage(route: AppRoute): Promise<void> {
  if (loadedPages[route]) return;
  loadedPages[route] = (await PAGE_LOADERS[route]()) as React.ComponentType<never>;
}

/** Fetches a page's chunk as soon as the visitor points at, touches or focuses a link to it. */
export function installPagePreloading(): void {
  const preload = (event: Event) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="/"]');
    if (!link) return;
    loadPage(resolvePageLocation(link.getAttribute('href')!.split('#')[0]).route).catch(() => {
      // A failed preload is retried when the visitor opens the page
    });
  };
  for (const type of ['pointerover', 'touchstart', 'focusin']) {
    document.addEventListener(type, preload, { passive: true });
  }
}

interface LoadedPageProps<K extends AppRoute> {
  route: K;
  props: PageProps<K>;
}

/**
 * Renders a page whose chunk is already loaded. Pages render synchronously, without
 * Suspense, so prerendered HTML holds the content in place and hydrates cleanly.
 */
export function LoadedPage<K extends AppRoute>({ route, props }: LoadedPageProps<K>) {
  const [, setLoadedRoute] = useState<AppRoute | null>(null);
  const Page = loadedPages[route] as React.ComponentType<object> | undefined;

  useEffect(() => {
    if (Page) return;
    let active = true;
    loadPage(route).then(
      () => active && setLoadedRoute(route),
      () => window.location.reload()
    );
    return () => {
      active = false;
    };
  }, [Page, route]);

  return Page ? <Page {...(props as object)} /> : <div className="min-h-screen" aria-busy="true" />;
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  initializeSmoothScroll,
  scrollToSection,
  scrollToTopImmediate,
} from './utils/smoothScroll';
import {
  ABOUT_ROUTE_PATH,
  CONTACT_ROUTE_PATH,
  DIAGNOSTICS_ROUTE_PATH,
  FACILITIES_ROUTE_PATH,
  FAQS_ROUTE_PATH,
  HEALTH_AWARENESS_ROUTE_PATH,
  HOME_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
  SERVICES_ROUTE_PATH,
  TEAM_ROUTE_PATH,
  getHealthArticlePath,
  getTeamMemberPath,
  resolvePageLocation,
  type PageLocation,
} from './utils/routing';
import { applyHead } from './seo/head';
import { LoadedPage, loadPage } from './pageLoader';
import { installLinkClickTracking, trackPageView } from './utils/analytics';
import { finishEntranceAnimations } from './utils/hydration';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import type { AppointmentServiceSelection } from './components/AppointmentForm';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';
import { InfoModal, type ModalState } from './components/InfoModal';

/** Navigation ids and homepage anchors that open a dedicated page. */
const PAGE_PATH_BY_ID: Record<string, string> = {
  home: HOME_ROUTE_PATH,
  about: ABOUT_ROUTE_PATH,
  'about-us': ABOUT_ROUTE_PATH,
  leadership: TEAM_ROUTE_PATH,
  services: SERVICES_ROUTE_PATH,
  'medical-services': SERVICES_ROUTE_PATH,
  diagnostics: DIAGNOSTICS_ROUTE_PATH,
  facilities: FACILITIES_ROUTE_PATH,
  packages: PACKAGES_ROUTE_PATH,
  'health-packages': PACKAGES_ROUTE_PATH,
  'patient-information': PATIENT_INFO_ROUTE_PATH,
  'health-awareness': HEALTH_AWARENESS_ROUTE_PATH,
  faqs: FAQS_ROUTE_PATH,
  contact: CONTACT_ROUTE_PATH,
};

interface AppProps {
  /** Set by the prerenderer. The browser reads window.location. */
  initialPath?: string;
}

function getBrowserPath(): string {
  return typeof window !== 'undefined' ? window.location.pathname : HOME_ROUTE_PATH;
}

function AppShell({ initialPath }: AppProps) {
  const { language } = useLanguage();
  const [location, setLocation] = useState<PageLocation>(() =>
    resolvePageLocation(initialPath ?? getBrowserPath())
  );
  const [diagnosticAnchor, setDiagnosticAnchor] = useState<string | null>(null);
  const [initialPackageService, setInitialPackageService] = useState<string>();
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [appointmentServiceSelection, setAppointmentServiceSelection] = useState<AppointmentServiceSelection>();
  const [modal, setModal] = useState<ModalState>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const pendingScrollHrefRef = useRef<string | null>(null);
  const navigationIdRef = useRef(0);
  const isFirstRenderRef = useRef(true);
  const { route, slug } = location;

  // Translated text changes the page height. The first render is covered by the refreshes below.
  const shownLanguageRef = useRef(language);
  useEffect(() => {
    if (shownLanguageRef.current === language) return;
    shownLanguageRef.current = language;
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [language]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const cleanupSmooth = initializeSmoothScroll();

    const refreshTriggers = () => {
      ScrollTrigger.refresh();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    // ScrollTrigger refreshes itself on window load

    return cleanupSmooth;
  }, []);

  useEffect(() => {
    finishEntranceAnimations();
    return installLinkClickTracking();
  }, []);

  /** Loads the page chunk, then swaps the page. A newer navigation cancels an older one. */
  const showLocation = useCallback(async (next: PageLocation, onShown: () => void) => {
    const navigationId = ++navigationIdRef.current;
    try {
      await loadPage(next.route);
    } catch {
      // The chunk is gone after a new deployment, so fetch the page itself
      window.location.reload();
      return;
    }
    if (navigationId !== navigationIdRef.current) return;
    onShown();
    setLocation(next);
    scrollToTopImmediate();
  }, []);

  // Correct old aliases in the address bar and follow browser Back/Forward
  useEffect(() => {
    const current = resolvePageLocation(window.location.pathname);
    if (current.route !== 'not-found' && window.location.pathname !== current.path) {
      window.history.replaceState(null, '', current.path + window.location.search + window.location.hash);
    }

    const onPopState = () => {
      const hash = window.location.hash.replace(/^#/, '');
      void showLocation(resolvePageLocation(window.location.pathname), () => {
        setInitialPackageService(undefined);
        setDiagnosticAnchor(hash || null);
        window.setTimeout(() => ScrollTrigger.refresh(), 80);
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [showLocation]);

  // Sync page metadata and run deferred cross-page anchor scrolls
  useEffect(() => {
    // The first page already has its head from the server
    const isFirstRender = isFirstRenderRef.current;
    isFirstRenderRef.current = false;
    if (!isFirstRender || !document.head.querySelector('link[data-seo], meta[data-seo]')) {
      applyHead(location);
    }
    trackPageView(location);

    const pendingHref = location.route === 'home' ? pendingScrollHrefRef.current : null;
    pendingScrollHrefRef.current = null;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (pendingHref) scrollToSection(pendingHref);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [location]);

  const navigateToPath = useCallback(
    (
      href: string,
      options?: { deferredHref?: string; packageService?: string }
    ) => {
      const [pathname, anchor = null] = href.split('#');
      const next = resolvePageLocation(pathname);
      const targetPath = anchor ? `${next.path}#${anchor}` : next.path;

      if (window.location.pathname + window.location.search + window.location.hash !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      void showLocation(next, () => {
        pendingScrollHrefRef.current = options?.deferredHref ?? null;
        setInitialPackageService(options?.packageService);
        setDiagnosticAnchor(anchor);
      });
    },
    [showLocation]
  );

  const handleNavigate = useCallback(
    (href: string, id: string) => {
      const target = href.startsWith('/')
        ? href
        : PAGE_PATH_BY_ID[id] ?? (href === '#contact' ? CONTACT_ROUTE_PATH : null);

      if (target) {
        const [pathname, anchor] = target.split('#');
        const isCurrentPage = resolvePageLocation(pathname).path === location.path;
        if (!isCurrentPage) {
          navigateToPath(target);
        } else if (anchor) {
          setDiagnosticAnchor(anchor);
          scrollToSection(`#${anchor}`);
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Homepage section anchors, from any page
      if (route !== 'home') {
        navigateToPath(HOME_ROUTE_PATH, { deferredHref: href });
        return;
      }
      scrollToSection(href);
    },
    [navigateToPath, route, location.path]
  );

  const openAppointment = useCallback((serviceValue?: string) => {
    if (serviceValue) setAppointmentServiceSelection({ service: serviceValue });
    setAppointmentOpen(true);
  }, []);

  const goHome = () => handleNavigate(HOME_ROUTE_PATH, 'home');
  const goAbout = () => handleNavigate(ABOUT_ROUTE_PATH, 'about-us');
  const goTeam = () => handleNavigate(TEAM_ROUTE_PATH, 'leadership');
  const goContact = () => handleNavigate(CONTACT_ROUTE_PATH, 'contact');
  const goToMember = (memberSlug: string) => handleNavigate(getTeamMemberPath(memberSlug), '');
  const goToArticle = (articleSlug: string) => handleNavigate(getHealthArticlePath(articleSlug), '');

  const renderPage = () => {
    switch (route) {
      case 'home':
        return (
          <LoadedPage
            route="home"
            props={{
              onNavigate: handleNavigate,
              onMeetDoctors: () => setModal({ type: 'doctors' }),
              onSelectAppointmentService: (service) => setAppointmentServiceSelection({ service }),
              onSelectPackage: (packageService) =>
                navigateToPath(PACKAGES_ROUTE_PATH, { packageService }),
            }}
          />
        );
      case 'about':
        return (
          <LoadedPage
            route="about"
            props={{
              onNavigateHome: goHome,
              onNavigateToTeam: goTeam,
              onNavigateToMember: goToMember,
              onContactUs: goContact,
            }}
          />
        );
      case 'services':
        return (
          <LoadedPage
            route="services"
            props={{ onNavigateHome: goHome, onContactUs: goContact, onNavigate: handleNavigate }}
          />
        );
      case 'service':
        return (
          <LoadedPage
            key={slug}
            route="service"
            props={{ slug: slug!, onNavigate: handleNavigate, onBookAppointment: openAppointment }}
          />
        );
      case 'diagnostics':
        return (
          <LoadedPage
            route="diagnostics"
            props={{
              initialSectionAnchor: diagnosticAnchor,
              onNavigateHome: goHome,
              onContactUs: goContact,
              onNavigate: handleNavigate,
            }}
          />
        );
      case 'facilities':
        return (
          <LoadedPage
            route="facilities"
            props={{
              onNavigateHome: goHome,
              onContactUs: goContact,
              onNavigateDiagnosticDetail: (href) => handleNavigate(href, ''),
            }}
          />
        );
      case 'packages':
        return (
          <LoadedPage
            route="packages"
            props={{
              onNavigateHome: goHome,
              initialPackageService,
              onContactUs: goContact,
              onNavigateDiagnosticDetail: (href) => handleNavigate(href, ''),
            }}
          />
        );
      case 'patient-info':
        return (
          <LoadedPage
            route="patient-info"
            props={{ onNavigateHome: goHome, onContactUs: goContact, onNavigate: handleNavigate }}
          />
        );
      case 'health-awareness':
        return (
          <LoadedPage
            route="health-awareness"
            props={{ onNavigateHome: goHome, onSelectArticle: goToArticle, onNavigate: handleNavigate }}
          />
        );
      case 'health-article':
        return (
          <LoadedPage
            route="health-article"
            props={{
              slug: slug!,
              onNavigateHome: goHome,
              onBackToAwareness: () => handleNavigate(HEALTH_AWARENESS_ROUTE_PATH, 'health-awareness'),
              onSelectArticle: goToArticle,
              onExplorePackages: () => handleNavigate(PACKAGES_ROUTE_PATH, 'health-packages'),
              onNavigate: handleNavigate,
            }}
          />
        );
      case 'faqs':
        return <LoadedPage route="faqs" props={{ onNavigateHome: goHome, onContactUs: goContact }} />;
      case 'contact':
        return <LoadedPage route="contact" props={{ onNavigateHome: goHome }} />;
      case 'location':
        return (
          <LoadedPage
            route="location"
            props={{ onNavigate: handleNavigate, onBookAppointment: () => openAppointment() }}
          />
        );
      case 'team':
        return (
          <LoadedPage
            route="team"
            props={{
              onNavigateHome: goHome,
              onNavigateAbout: goAbout,
              onSelectMember: goToMember,
              onContactUs: goContact,
            }}
          />
        );
      case 'team-member':
        return (
          <LoadedPage
            route="team-member"
            props={{
              slug: slug!,
              onNavigateHome: goHome,
              onNavigateAbout: goAbout,
              onNavigateTeam: goTeam,
              onSelectMember: goToMember,
              onNavigate: handleNavigate,
            }}
          />
        );
      case 'not-found':
        return <LoadedPage route="not-found" props={{ onNavigate: handleNavigate }} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FBFA] text-[#405463]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currentRoute={route}
        currentPath={location.path}
        onNavigate={handleNavigate}
        appointmentOpen={appointmentOpen}
        onAppointmentOpenChange={setAppointmentOpen}
        appointmentServiceSelection={appointmentServiceSelection}
      />

      <main className="flex-1">
        {renderPage()}
        <FloatingWhatsAppButton />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(kind) => setModal({ type: kind })}
      />

      <InfoModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}

export default function App({ initialPath }: AppProps) {
  return (
    <LanguageProvider>
      <AppShell initialPath={initialPath} />
    </LanguageProvider>
  );
}

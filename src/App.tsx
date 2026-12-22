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
  applyRouteMetadata,
  getCanonicalPath,
  resolveAppRoute,
  resolveDiagnosticAnchorFromPath,
  resolveHealthArticleSlugFromPath,
  resolveServiceIdFromPath,
  resolveTeamMemberSlugFromPath,
  type AppRoute,
} from './utils/routing';
import { mapHomepageArticleToAwarenessSlug } from './utils/healthAwarenessUtils';
import { getDefaultHomeService, resolveServiceIdFromQuickValue } from './utils/homeServicesUtils';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { InteractiveServicesSection } from './components/services-explorer/InteractiveServicesSection';
import { AnimatedMarquee } from './components/AnimatedMarquee';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LeadershipPreviewSection } from './components/LeadershipPreviewSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { HealthPackages } from './components/HealthPackages';
import { AppointmentSection } from './components/AppointmentSection';
import type { AppointmentServiceSelection } from './components/AppointmentForm';
import { FAQSection } from './components/FAQSection';
import { HealthAwareness } from './components/HealthAwareness';
import { Footer } from './components/Footer';
import { InfoModal, type ModalState } from './components/InfoModal';
import { AboutPage } from './components/about/AboutPage';
import { ServicesPage } from './components/services/ServicesPage';
import { DiagnosticsPage } from './components/diagnostics/DiagnosticsPage';
import { FacilitiesPage } from './components/facilities/FacilitiesPage';
import { HealthPackagesPage } from './components/packages/HealthPackagesPage';
import { FaqPage } from './components/faq/FaqPage';
import { ContactPage } from './components/contact/ContactPage';
import { LeadershipPage } from './components/team/LeadershipPage';
import { TeamMemberProfilePage } from './components/team/TeamMemberProfilePage';
import { PatientInformationPage } from './components/patient-info/PatientInformationPage';
import { HealthAwarenessPage } from './components/health-awareness/HealthAwarenessPage';
import { HealthArticleDetailPage } from './components/health-awareness/HealthArticleDetailPage';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'services',
  'leadership',
  'facilities',
  'packages',
  'appointment',
  'faqs',
  'health-awareness',
  'contact',
];

function getInitialActiveSection(route: AppRoute): string {
  if (route === 'about' || route === 'team' || route === 'team-member') return 'about';
  if (route === 'services') return 'services';
  if (route === 'diagnostics') return 'diagnostics';
  if (route === 'facilities') return 'facilities';
  if (route === 'packages') return 'packages';
  if (route === 'patient-info') return 'patient-information';
  if (route === 'health-awareness' || route === 'health-article') return 'health-awareness';
  if (route === 'faqs') return 'faqs';
  if (route === 'contact') return 'contact';
  return 'home';
}

function AppShell() {
  const { language } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? resolveAppRoute(window.location.pathname) : 'home'
  );
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : HOME_ROUTE_PATH
  );
  const [initialServiceId, setInitialServiceId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? resolveServiceIdFromPath(window.location.pathname) : null
  );
  const [initialDiagnosticAnchor, setInitialDiagnosticAnchor] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? resolveDiagnosticAnchorFromPath(window.location.pathname) ||
        (window.location.hash ? window.location.hash.replace(/^#/, '') : null)
      : null
  );
  const [teamMemberSlug, setTeamMemberSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? resolveTeamMemberSlugFromPath(window.location.pathname) : null
  );
  const [healthArticleSlug, setHealthArticleSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? resolveHealthArticleSlugFromPath(window.location.pathname) : null
  );
  const [activeSection, setActiveSection] = useState<string>(() =>
    typeof window !== 'undefined'
      ? getInitialActiveSection(resolveAppRoute(window.location.pathname))
      : 'home'
  );
  const [initialPackageService, setInitialPackageService] = useState<string>();
  const [homeServiceId, setHomeServiceId] = useState(() => getDefaultHomeService().id);
  const [appointmentServiceSelection, setAppointmentServiceSelection] = useState<AppointmentServiceSelection>();
  const [modal, setModal] = useState<ModalState>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const pendingScrollHrefRef = useRef<string | null>(null);

  useEffect(() => {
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
    window.addEventListener('load', refreshTriggers);

    return () => {
      window.removeEventListener('load', refreshTriggers);
      cleanupSmooth();
    };
  }, []);

  // Keep canonical paths and browser Back/Forward synchronized
  useEffect(() => {
    const currentResolved = resolveAppRoute(window.location.pathname);
    const currentSlug = resolveTeamMemberSlugFromPath(window.location.pathname);
    const currentArticleSlug = resolveHealthArticleSlugFromPath(window.location.pathname);
    const currentDiagAnchor = resolveDiagnosticAnchorFromPath(window.location.pathname);
    const canonical = getCanonicalPath(currentResolved, currentSlug, currentArticleSlug);
    if (
      window.location.pathname !== canonical &&
      (currentResolved === 'about' ||
        currentResolved === 'facilities' ||
        currentResolved === 'packages' ||
        currentResolved === 'patient-info' ||
        currentResolved === 'health-awareness' ||
        currentResolved === 'health-article' ||
        currentResolved === 'faqs' ||
        currentResolved === 'contact' ||
        currentResolved === 'team' ||
        currentResolved === 'team-member' ||
        (currentResolved === 'diagnostics' && !currentDiagAnchor && window.location.pathname !== '/diagnostic-centre') ||
        (currentResolved === 'services' && !resolveServiceIdFromPath(window.location.pathname)))
    ) {
      const targetWithSearch =
        currentResolved === 'health-awareness' && window.location.search
          ? `${canonical}${window.location.search}`
          : canonical;
      window.history.replaceState(
        { route: currentResolved, slug: currentSlug, articleSlug: currentArticleSlug },
        '',
        targetWithSearch
      );
      setCurrentPath(canonical);
    }

    const onPopState = () => {
      const nextRoute = resolveAppRoute(window.location.pathname);
      const nextSlug = resolveTeamMemberSlugFromPath(window.location.pathname);
      const nextArticleSlug = resolveHealthArticleSlugFromPath(window.location.pathname);
      const nextDiagAnchor =
        resolveDiagnosticAnchorFromPath(window.location.pathname) ||
        (window.location.hash ? window.location.hash.replace(/^#/, '') : null);
      setRoute(nextRoute);
      setCurrentPath(window.location.pathname);
      setInitialServiceId(resolveServiceIdFromPath(window.location.pathname));
      setInitialPackageService(undefined);
      setInitialDiagnosticAnchor(nextRoute === 'diagnostics' ? nextDiagAnchor : null);
      setTeamMemberSlug(nextSlug);
      setHealthArticleSlug(nextArticleSlug);
      setActiveSection(getInitialActiveSection(nextRoute));
      scrollToTopImmediate();
      window.setTimeout(() => ScrollTrigger.refresh(), 80);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync page SEO metadata and execute deferred cross-page anchor scrolls
  useEffect(() => {
    applyRouteMetadata(route, teamMemberSlug, healthArticleSlug);

    if (
      route === 'about' ||
      route === 'services' ||
      route === 'diagnostics' ||
      route === 'facilities' ||
      route === 'packages' ||
      route === 'patient-info' ||
      route === 'health-awareness' ||
      route === 'health-article' ||
      route === 'faqs' ||
      route === 'contact' ||
      route === 'team' ||
      route === 'team-member'
    ) {
      setActiveSection(getInitialActiveSection(route));
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 90);
      return () => window.clearTimeout(timer);
    }

    const pendingHref = pendingScrollHrefRef.current;
    if (pendingHref) {
      pendingScrollHrefRef.current = null;
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToSection(pendingHref);
      }, 90);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 90);
    return () => window.clearTimeout(timer);
  }, [route, teamMemberSlug, healthArticleSlug]);

  // Homepage scroll-spy (only active while viewing '/')
  useEffect(() => {
    if (route !== 'home') {
      setActiveSection(getInitialActiveSection(route));
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const threshold = Math.max(120, window.innerHeight * 0.35);
      let current = 'home';

      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id === 'leadership' ? 'about' : id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  const navigateToRoute = useCallback(
    (
      nextRoute: AppRoute,
      options?: {
        deferredHref?: string;
        slug?: string | null;
        articleSlug?: string | null;
        diagnosticAnchor?: string | null;
        servicePath?: string;
        packageService?: string;
      }
    ) => {
      const nextSlug = options?.slug ?? null;
      const nextArticleSlug = options?.articleSlug ?? null;
      const nextDiagAnchor = options?.diagnosticAnchor ?? null;
      const basePath = options?.servicePath ?? getCanonicalPath(nextRoute, nextSlug, nextArticleSlug);
      const targetPath =
        nextRoute === 'diagnostics' && nextDiagAnchor ? `${basePath}#${nextDiagAnchor}` : basePath;
      if (options?.deferredHref) {
        pendingScrollHrefRef.current = options.deferredHref;
      }
      if (window.location.pathname + window.location.search + window.location.hash !== targetPath) {
        window.history.pushState(
          { route: nextRoute, slug: nextSlug, articleSlug: nextArticleSlug },
          '',
          targetPath
        );
      }
      setCurrentPath(basePath);
      setInitialServiceId(resolveServiceIdFromPath(basePath));
      setInitialPackageService(options?.packageService);
      setInitialDiagnosticAnchor(nextDiagAnchor);
      setTeamMemberSlug(nextSlug);
      setHealthArticleSlug(nextArticleSlug);
      setRoute(nextRoute);
      setActiveSection(getInitialActiveSection(nextRoute));
      scrollToTopImmediate();
    },
    []
  );

  const handleNavigateToMember = useCallback(
    (slug: string) => {
      navigateToRoute('team-member', { slug });
    },
    [navigateToRoute]
  );

  const handleNavigateToArticle = useCallback(
    (articleSlug: string) => {
      navigateToRoute('health-article', { articleSlug });
    },
    [navigateToRoute]
  );

  const handleNavigate = useCallback(
    (href: string, id: string) => {
      // Dedicated Leadership & Management page navigation
      if (
        href === TEAM_ROUTE_PATH ||
        href === '/team' ||
        href === '/leadership' ||
        id === 'leadership'
      ) {
        if (route !== 'team') {
          navigateToRoute('team');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Direct team member profile navigation (/our-team/:slug or /team/:slug)
      if (href.startsWith('/our-team/') || href.startsWith('/team/')) {
        const slug = resolveTeamMemberSlugFromPath(href);
        if (slug) {
          navigateToRoute('team-member', { slug });
        } else {
          navigateToRoute('team');
        }
        return;
      }

      // Dedicated About Us page navigation
      if (href === ABOUT_ROUTE_PATH || href === '/about' || id === 'about' || id === 'about-us') {
        if (route !== 'about') {
          navigateToRoute('about');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Diagnostic Centre page & diagnostic detail sub-route navigation
      if (
        href === DIAGNOSTICS_ROUTE_PATH ||
        href === '/diagnostic-centre' ||
        href.startsWith('/diagnostics/') ||
        href.startsWith('/diagnostics#') ||
        id === 'diagnostics'
      ) {
        const hashPart = href.includes('#') ? href.split('#')[1] : null;
        const anchor = resolveDiagnosticAnchorFromPath(href.split('#')[0]) || hashPart;
        if (route !== 'diagnostics') {
          navigateToRoute('diagnostics', { diagnosticAnchor: anchor });
        } else if (anchor) {
          setInitialDiagnosticAnchor(anchor);
          scrollToSection(`#${anchor}`);
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Facilities page navigation
      if (href === FACILITIES_ROUTE_PATH || href === '/our-facilities' || id === 'facilities') {
        if (route !== 'facilities') {
          navigateToRoute('facilities');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Health Check-up Packages page navigation
      if (
        href === PACKAGES_ROUTE_PATH ||
        href === '/health-packages' ||
        href === '/health-checkup' ||
        href === '/packages' ||
        id === 'packages' ||
        id === 'health-packages'
      ) {
        if (route !== 'packages') {
          navigateToRoute('packages');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Patient Information page navigation
      if (
        href === PATIENT_INFO_ROUTE_PATH ||
        href === '/patient-guide' ||
        id === 'patient-information'
      ) {
        if (route !== 'patient-info') {
          navigateToRoute('patient-info');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Health Awareness page & article detail navigation
      if (href.startsWith('/health-awareness/')) {
        const resolvedSlug = resolveHealthArticleSlugFromPath(href);
        if (resolvedSlug) {
          navigateToRoute('health-article', { articleSlug: resolvedSlug });
        } else {
          navigateToRoute('health-awareness');
        }
        return;
      }

      if (
        href === HEALTH_AWARENESS_ROUTE_PATH ||
        href === '/health-articles' ||
        href === '#health-awareness' ||
        id === 'health-awareness'
      ) {
        if (route !== 'health-awareness') {
          navigateToRoute('health-awareness');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated FAQs page navigation
      if (
        href === FAQS_ROUTE_PATH ||
        href === '/faq' ||
        href === '/frequently-asked-questions' ||
        id === 'faqs'
      ) {
        if (route !== 'faqs') {
          navigateToRoute('faqs');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Services page navigation
      if (resolveServiceIdFromPath(href)) {
        navigateToRoute('services', { servicePath: href });
        return;
      }
      if (
        href === SERVICES_ROUTE_PATH ||
        href === '/our-services' ||
        id === 'services' ||
        id === 'medical-services'
      ) {
        if (route !== 'services') {
          navigateToRoute('services');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Dedicated Contact Us page navigation
      if (
        href === CONTACT_ROUTE_PATH ||
        href === '/contact' ||
        href === '#contact' ||
        id === 'contact'
      ) {
        if (route !== 'contact') {
          navigateToRoute('contact');
        } else {
          scrollToTopImmediate();
        }
        return;
      }

      // Return to Homepage root
      if (href === HOME_ROUTE_PATH || href === '#home' || id === 'home') {
        if (route !== 'home') {
          navigateToRoute('home');
        } else {
          setActiveSection('home');
          scrollToSection('#home');
        }
        return;
      }

      // Homepage section anchors (from any internal page)
      if (route !== 'home') {
        navigateToRoute('home', { deferredHref: href });
        return;
      }

      setActiveSection(id);
      scrollToSection(href);
    },
    [navigateToRoute, route]
  );

  const handleSelectQuickService = (serviceValue: string) => {
    const serviceId = resolveServiceIdFromQuickValue(serviceValue);
    if (serviceId) setHomeServiceId(serviceId);
    setAppointmentServiceSelection({ service: serviceValue });
    scrollToSection('#services');
  };

  const handleBookHomeService = (serviceValue: string) => {
    setAppointmentServiceSelection({ service: serviceValue });
    scrollToSection('#appointment');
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
        activeSection={activeSection}
        currentRoute={route}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {route === 'about' ? (
          <AboutPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onNavigateToTeam={() => handleNavigate(TEAM_ROUTE_PATH, 'leadership')}
            onNavigateToMember={handleNavigateToMember}
            onContactUs={() => handleNavigate('#contact', 'contact')}
          />
        ) : route === 'services' ? (
          <ServicesPage
            initialServiceId={initialServiceId}
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onContactUs={() => handleNavigate('#contact', 'contact')}
          />
        ) : route === 'diagnostics' ? (
          <DiagnosticsPage
            initialSectionAnchor={initialDiagnosticAnchor}
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onContactUs={() => handleNavigate('#contact', 'contact')}
          />
        ) : route === 'facilities' ? (
          <FacilitiesPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onContactUs={() => handleNavigate('#contact', 'contact')}
            onNavigateDiagnosticDetail={(href) => handleNavigate(href, 'diagnostics')}
          />
        ) : route === 'packages' ? (
          <HealthPackagesPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            initialPackageService={initialPackageService}
            onContactUs={() => handleNavigate('#contact', 'contact')}
            onNavigateDiagnosticDetail={(href) => handleNavigate(href, 'diagnostics')}
          />
        ) : route === 'patient-info' ? (
          <PatientInformationPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onContactUs={() => handleNavigate(CONTACT_ROUTE_PATH, 'contact')}
            onNavigate={handleNavigate}
          />
        ) : route === 'health-awareness' ? (
          <HealthAwarenessPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onSelectArticle={handleNavigateToArticle}
            onNavigate={handleNavigate}
          />
        ) : route === 'health-article' && healthArticleSlug ? (
          <HealthArticleDetailPage
            slug={healthArticleSlug}
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onBackToAwareness={() => handleNavigate(HEALTH_AWARENESS_ROUTE_PATH, 'health-awareness')}
            onSelectArticle={handleNavigateToArticle}
            onExplorePackages={() => handleNavigate(PACKAGES_ROUTE_PATH, 'health-packages')}
          />
        ) : route === 'faqs' ? (
          <FaqPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onContactUs={() => handleNavigate(CONTACT_ROUTE_PATH, 'contact')}
          />
        ) : route === 'contact' ? (
          <ContactPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
          />
        ) : route === 'team' ? (
          <LeadershipPage
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onNavigateAbout={() => handleNavigate(ABOUT_ROUTE_PATH, 'about-us')}
            onSelectMember={handleNavigateToMember}
            onBookAppointment={() => handleNavigate('#appointment', 'appointment')}
            onContactUs={() => handleNavigate('#contact', 'contact')}
          />
        ) : route === 'team-member' && teamMemberSlug ? (
          <TeamMemberProfilePage
            slug={teamMemberSlug}
            onNavigateHome={() => handleNavigate(HOME_ROUTE_PATH, 'home')}
            onNavigateAbout={() => handleNavigate(ABOUT_ROUTE_PATH, 'about-us')}
            onNavigateTeam={() => handleNavigate(TEAM_ROUTE_PATH, 'leadership')}
            onSelectMember={handleNavigateToMember}
          />
        ) : (
          <>
            <HeroSection
              onMeetDoctors={() => setModal({ type: 'doctors' })}
              onSelectQuickService={handleSelectQuickService}
            />

            <AboutSection />

            <InteractiveServicesSection
              activeServiceId={homeServiceId}
              onSelectService={setHomeServiceId}
              onBookAppointment={handleBookHomeService}
              onViewServiceDetails={(href) =>
                handleNavigate(href, href.startsWith(`${DIAGNOSTICS_ROUTE_PATH}/`) ? 'diagnostics' : 'services')
              }
            />

            <AnimatedMarquee />

            <WhyChooseUs onLearnMore={() => handleNavigate(ABOUT_ROUTE_PATH, 'about-us')} />

            <LeadershipPreviewSection
              onNavigateToTeam={() => handleNavigate(TEAM_ROUTE_PATH, 'leadership')}
              onNavigateToMember={handleNavigateToMember}
            />

            <FacilitiesSection />

            <HealthPackages onSelectPackage={(packageService) => navigateToRoute('packages', { packageService })} />

            <AppointmentSection serviceSelection={appointmentServiceSelection} />

            <FAQSection />

            <HealthAwareness
              onReadArticle={(article) =>
                handleNavigateToArticle(mapHomepageArticleToAwarenessSlug(article.id))
              }
              onExploreAll={() =>
                handleNavigate(HEALTH_AWARENESS_ROUTE_PATH, 'health-awareness')
              }
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(kind) => setModal({ type: kind })}
      />

      <InfoModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

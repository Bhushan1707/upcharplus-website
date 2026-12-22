import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu } from 'lucide-react';
import { NAVIGATION_ITEMS, NAVIGATION_TRANSLATIONS } from '../config/navigationConfig';
import { useLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../utils/routing';
import {
  getActiveNavigationState,
  getVisibleNavigationItems,
} from '../utils/navigationUtils';
import { UpcharLogo } from './UpcharLogo';
import { AppointmentDialog } from './AppointmentDialog';
import { DesktopNavigation } from './navigation/DesktopNavigation';
import { LanguageSelector } from './navigation/LanguageSelector';
import { AppointmentButton } from './navigation/AppointmentButton';
import { MobileNavigationDrawer } from './navigation/MobileNavigationDrawer';
import { prefersReducedMotion } from './motion/MotionPrimitives';
import { motionConfig } from '../config/motionConfig';

interface HeaderProps {
  activeSection: string;
  currentRoute: AppRoute;
  currentPath: string;
  onNavigate: (href: string, id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  currentRoute,
  currentPath,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const visibleNavItems = useMemo(() => getVisibleNavigationItems(NAVIGATION_ITEMS), []);
  const { activeParentId, activeChildId } = useMemo(
    () =>
      getActiveNavigationState(
        {
          pathname: currentPath,
          route: currentRoute,
          activeSection,
        },
        visibleNavItems
      ),
    [currentPath, currentRoute, activeSection, visibleNavItems]
  );

  // Smooth sticky scroll state without layout shifts
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close open dropdown on outside click or Escape key
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', onDocumentClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocumentClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Subtle entrance animation respecting prefers-reduced-motion
  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const logo = el.querySelector('[data-header-logo]');
      const links = el.querySelectorAll('[data-header-link]');
      const rightControls = el.querySelector('[data-header-right]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (logo) {
        tl.fromTo(
          logo,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.4, clearProps: 'transform,opacity' },
          0
        );
      }
      if (links.length) {
        tl.fromTo(
          links,
          { opacity: 0, y: 5 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: motionConfig.stagger.navigation,
            clearProps: 'transform,opacity',
          },
          0.06
        );
      }
      if (rightControls) {
        tl.fromTo(
          rightControls,
          { opacity: 0, y: 5 },
          { opacity: 1, y: 0, duration: 0.38, clearProps: 'transform,opacity' },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const handleBookAppointment = () => {
    setOpenDropdownId(null);
    setAppointmentOpen(true);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? 'border-b border-[#007850]/[0.11] shadow-[0_8px_28px_rgba(9,37,74,0.07)]'
            : 'border-b border-[#007850]/[0.06] shadow-[0_1px_0_rgba(255,255,255,0.8)]'
        }`}
        style={{
          backgroundColor: scrolled
            ? 'rgba(255, 255, 255, 0.97)'
            : 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <div
          className={`mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4 xl:gap-8 transition-[height] duration-300 ${
            scrolled
              ? 'h-[66px] min-[1200px]:h-[72px]'
              : 'h-[70px] min-[1200px]:h-[80px]'
          }`}
        >
          {/* LEFT: Original approved UPCHAR PLUS logo */}
          <a
            href="/"
            data-header-logo
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdownId(null);
              onNavigate('/', 'home');
            }}
            aria-label="Upchar PLUS Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#079B50] rounded-lg"
          >
            <UpcharLogo variant="header" />
          </a>

          {/* CENTER: Exactly six main navigation items */}
          <DesktopNavigation
            items={visibleNavItems}
            activeParentId={activeParentId}
            activeChildId={activeChildId}
            openDropdownId={openDropdownId}
            setOpenDropdownId={setOpenDropdownId}
            onNavigate={onNavigate}
          />

          {/* RIGHT: Language selector + Book Appointment CTA (Desktop) & Compact CTA + Hamburger (Tablet/Mobile) */}
          <div data-header-right className="flex items-center gap-2.5 xl:gap-3.5 shrink-0">
            <div className="hidden min-[1200px]:flex items-center gap-3 xl:gap-3.5">
              <LanguageSelector variant="desktop" />
              <AppointmentButton variant="desktop" onClick={handleBookAppointment} />
            </div>

            <div className="flex min-[1200px]:hidden items-center gap-2">
              <AppointmentButton variant="compact" onClick={handleBookAppointment} />
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={locale.openMenuLabel}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="w-10 h-10 rounded-full border border-[#D4EADF] bg-[#F5FBF8] text-[#102B50] flex items-center justify-center hover:bg-[#E7F7EE] hover:text-[#079B50] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#079B50]"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AppointmentDialog open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />

      <MobileNavigationDrawer
        isOpen={mobileOpen}
        items={visibleNavItems}
        pathname={currentPath}
        currentRoute={currentRoute}
        activeSection={activeSection}
        activeParentId={activeParentId}
        activeChildId={activeChildId}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
};

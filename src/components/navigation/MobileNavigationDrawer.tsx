import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { NavMenuItem } from '../../config/navigationConfig';
import { NAVIGATION_TRANSLATIONS, getNavLabel } from '../../config/navigationConfig';
import { useLanguage } from '../../context/LanguageContext';
import type { AppRoute } from '../../utils/routing';
import { getDefaultExpandedMobileGroup } from '../../utils/navigationUtils';
import { UpcharLogo } from '../UpcharLogo';
import { MobileNavigationAccordion } from './MobileNavigationAccordion';
import { LanguageSelector } from './LanguageSelector';

interface MobileNavigationDrawerProps {
  isOpen: boolean;
  items: NavMenuItem[];
  pathname: string;
  currentRoute: AppRoute;
  activeSection: string;
  activeParentId: string;
  activeChildId: string | null;
  onClose: () => void;
  onNavigate: (href: string, id: string) => void;
}

export const MobileNavigationDrawer: React.FC<MobileNavigationDrawerProps> = ({
  isOpen,
  items,
  pathname,
  currentRoute,
  activeSection,
  activeParentId,
  activeChildId,
  onClose,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];
  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(() =>
    getDefaultExpandedMobileGroup({ pathname, route: currentRoute, activeSection }, items)
  );
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Smooth mount/unmount drawer animation & auto-expand current active parent
  useEffect(() => {
    if (isOpen) {
      setExpandedId(
        getDefaultExpandedMobileGroup({ pathname, route: currentRoute, activeSection }, items)
      );
      setRendered(true);
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
        closeButtonRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), 300);
    return () => window.clearTimeout(timer);
  }, [isOpen, pathname, currentRoute, activeSection, items]);

  // Body scroll lock & Escape close while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!rendered) return null;

  const handleSelectDestination = (href: string, id: string) => {
    onNavigate(href, id);
    onClose();
  };

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 min-[1200px]:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Dimmed frosted overlay */}
      <button
        type="button"
        aria-label={locale.closeMenuLabel}
        onClick={onClose}
        className={`fixed inset-0 bg-[#071C3D]/40 backdrop-blur-[3px] transition-opacity duration-300 motion-reduce:transition-none cursor-pointer ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-in white & light-mint glass navigation panel */}
      <div
        className={`fixed inset-y-0 right-0 w-[min(360px,88vw)] flex flex-col border-l border-[#CBEAD9]/90 shadow-[0_24px_64px_rgba(9,37,74,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(244, 251, 247, 0.97) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#E3F2EA] shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleSelectDestination('/', 'home');
            }}
            aria-label="Upchar PLUS Home"
            className="shrink-0"
          >
            <UpcharLogo variant="header" />
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={locale.closeMenuLabel}
            className="w-10 h-10 rounded-full border border-[#D8EDE3] bg-white/90 text-[#102B50] hover:bg-[#EAF8F1] hover:text-[#079B50] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#079B50]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          <nav
            aria-label="Mobile primary navigation"
            className="divide-y divide-[#E7F4ED]"
          >
            {items.map((item) => {
              const isParentActive = activeParentId === item.id;

              if (item.children && item.children.length > 0) {
                return (
                  <MobileNavigationAccordion
                    key={item.id}
                    item={item}
                    isParentActive={isParentActive}
                    activeChildId={isParentActive ? activeChildId : null}
                    isExpanded={expandedId === item.id}
                    onToggle={(id) => setExpandedId((prev) => (prev === id ? null : id))}
                    onSelect={handleSelectDestination}
                  />
                );
              }

              const label = getNavLabel(item.translationKey, language);
              return (
                <div key={item.id} className="py-1.5">
                  <a
                    href={item.path ?? '/'}
                    aria-current={isParentActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectDestination(item.path ?? '/', item.id);
                    }}
                    className={`min-h-[46px] flex items-center rounded-xl px-3.5 py-2.5 text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-[#079B50] ${
                      isParentActive
                        ? 'bg-[#E9F8F0] text-[#079B50] font-semibold'
                        : 'text-[#102B50] font-semibold hover:bg-[#F3FAF7] hover:text-[#079B50]'
                    }`}
                  >
                    {label}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Language Selector Row */}
          <div className="mt-4 pt-4 border-t border-[#E3F2EA] px-1">
            <LanguageSelector variant="mobile" />
          </div>
        </div>

      </div>
    </div>
  );
};

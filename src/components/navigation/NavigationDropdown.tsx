import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import type { NavChildItem } from '../../config/navigationConfig';
import { NAVIGATION_TRANSLATIONS, getNavLabel } from '../../config/navigationConfig';
import { useLanguage } from '../../context/LanguageContext';
import { NavIcon } from './NavIcon';

interface NavigationDropdownProps {
  id: string;
  label: string;
  items: NavChildItem[];
  isOpen: boolean;
  activeChildId: string | null;
  widthClass?: string;
  alignRight?: boolean;
  onSelect: (href: string, id: string) => void;
  onClose: () => void;
}

export const NavigationDropdown: React.FC<NavigationDropdownProps> = ({
  id,
  label,
  items,
  isOpen,
  activeChildId,
  widthClass = 'w-[272px]',
  alignRight = false,
  onSelect,
  onClose,
}) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const menuEl = menuRef.current;
    if (!menuEl) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const focusables = Array.from(
        menuEl.querySelectorAll<HTMLElement>('a[role="menuitem"]:not([aria-disabled="true"])')
      );
      if (focusables.length === 0) return;

      const currentIndex = focusables.indexOf(document.activeElement as HTMLElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % focusables.length;
        focusables[nextIndex]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex =
          currentIndex <= 0 ? focusables.length - 1 : currentIndex - 1;
        focusables[prevIndex]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        focusables[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        focusables[focusables.length - 1]?.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    menuEl.addEventListener('keydown', handleKeyDown);
    return () => menuEl.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id={`nav-dropdown-${id}`}
      ref={menuRef}
      role="menu"
      aria-label={`${label} submenu`}
      aria-hidden={!isOpen}
      className={`absolute top-full z-50 pt-3 ${widthClass} ${
        alignRight ? 'right-0' : 'left-0'
      } transition-[opacity,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        isOpen
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 -translate-y-2 scale-[0.98] pointer-events-none'
      }`}
    >
      <div
        className="rounded-[18px] border border-[#CBEAD9]/85 p-2 shadow-[0_18px_46px_rgba(9,37,74,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]"
        style={{
          background:
            'linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(241, 251, 246, 0.93) 100%)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
      >
        <div className="flex flex-col gap-1">
          {items.map((child, index) => {
            const isActive = activeChildId === child.id;
            const itemLabel = getNavLabel(child.translationKey, language);
            const staggerDelay = isOpen ? `${index * 32}ms` : '0ms';

            if (!child.isEnabled) {
              return (
                <div
                  key={child.id}
                  role="menuitem"
                  aria-disabled="true"
                  style={{ transitionDelay: staggerDelay }}
                  className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-[#5D7588] select-none transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
                    isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF7F3] text-[#649680]">
                      <NavIcon name={child.icon} className="w-[16px] h-[16px] stroke-[1.85]" />
                    </span>
                    <span className="text-[14px] font-medium leading-snug truncate">
                      {itemLabel}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-[#728A9B] shrink-0">
                    {locale.comingSoon}
                  </span>
                </div>
              );
            }

            return (
              <a
                key={child.id}
                role="menuitem"
                tabIndex={isOpen ? 0 : -1}
                href={child.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(child.path, child.id);
                }}
                style={{ transitionDelay: staggerDelay }}
                className={`group/item flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 transition-[background-color,color,opacity,transform] duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-[#079B50] ${
                  isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                } ${
                  isActive
                    ? 'bg-[#E6F7EE] text-[#079B50]'
                    : 'text-[#102B50] hover:bg-[#EEF9F3] hover:text-[#079B50]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-white text-[#079B50] shadow-[0_2px_8px_rgba(7,155,80,0.12)]'
                        : 'bg-[#ECF8F1] text-[#079B50] group-hover/item:bg-white'
                    }`}
                  >
                    <NavIcon name={child.icon} className="w-[16px] h-[16px] stroke-[1.9]" />
                  </span>
                  <span className="text-[14px] font-semibold leading-snug truncate">
                    {itemLabel}
                  </span>
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 transition-[transform,opacity,color] duration-200 ${
                    isActive
                      ? 'text-[#079B50] opacity-100 translate-x-0'
                      : 'text-[#079B50] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

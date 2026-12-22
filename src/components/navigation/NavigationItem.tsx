import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { NavMenuItem } from '../../config/navigationConfig';
import { getNavLabel } from '../../config/navigationConfig';
import { useLanguage } from '../../context/LanguageContext';
import { NavigationDropdown } from './NavigationDropdown';

interface NavigationItemProps {
  item: NavMenuItem;
  isActive: boolean;
  activeChildId: string | null;
  isOpen: boolean;
  alignRight?: boolean;
  onOpen: (id: string) => void;
  onToggle: (id: string) => void;
  onScheduleClose: () => void;
  onCloseImmediate: () => void;
  onNavigate: (href: string, id: string) => void;
}

export const NavigationItem: React.FC<NavigationItemProps> = ({
  item,
  isActive,
  activeChildId,
  isOpen,
  alignRight = false,
  onOpen,
  onToggle,
  onScheduleClose,
  onCloseImmediate,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const label = getNavLabel(item.translationKey, language);
  const hasChildren = Boolean(item.children && item.children.length > 0);

  if (hasChildren && item.children) {
    return (
      <div
        className="relative"
        onMouseEnter={() => onOpen(item.id)}
        onMouseLeave={onScheduleClose}
      >
        <button
          type="button"
          data-header-link
          aria-expanded={isOpen}
          aria-haspopup="menu"
          aria-controls={`nav-dropdown-${item.id}`}
          onClick={() => onToggle(item.id)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen(item.id);
              window.requestAnimationFrame(() => {
                const firstItem = document.querySelector<HTMLElement>(
                  `#nav-dropdown-${item.id} a[role="menuitem"]:not([aria-disabled="true"])`
                );
                firstItem?.focus();
              });
            }
          }}
          className={`group relative inline-flex items-center gap-1.5 py-2 text-[14px] min-[1360px]:text-[14.5px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#079B50] rounded-md ${
            isActive || isOpen
              ? 'text-[#079B50] font-semibold'
              : 'text-[#102B50] font-medium hover:text-[#079B50]'
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 stroke-[2.25] text-[#079B50] transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#079B50] transition-transform duration-200 origin-left motion-reduce:transition-none ${
              isActive || isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </button>

        <NavigationDropdown
          id={item.id}
          label={label}
          items={item.children}
          isOpen={isOpen}
          activeChildId={activeChildId}
          widthClass={item.dropdownWidthClass}
          alignRight={alignRight}
          onSelect={(href, childId) => {
            onCloseImmediate();
            onNavigate(href, childId);
          }}
          onClose={onCloseImmediate}
        />
      </div>
    );
  }

  return (
    <a
      href={item.path ?? '/'}
      data-header-link
      aria-current={isActive ? 'page' : undefined}
      onClick={(e) => {
        e.preventDefault();
        onCloseImmediate();
        onNavigate(item.path ?? '/', item.id);
      }}
      className={`group relative inline-flex items-center py-2 text-[14px] min-[1360px]:text-[14.5px] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#079B50] rounded-md ${
        isActive
          ? 'text-[#079B50] font-semibold'
          : 'text-[#102B50] font-medium hover:text-[#079B50]'
      }`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#079B50] transition-transform duration-200 origin-left motion-reduce:transition-none ${
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </a>
  );
};

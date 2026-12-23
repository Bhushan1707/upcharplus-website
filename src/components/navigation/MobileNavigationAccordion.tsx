import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { NavMenuItem } from '../../config/navigationConfig';
import { NAVIGATION_TRANSLATIONS, getNavLabel } from '../../config/navigationConfig';
import { useLanguage } from '../../context/LanguageContext';
import { NavIcon } from './NavIcon';

interface MobileNavigationAccordionProps {
  item: NavMenuItem;
  isParentActive: boolean;
  activeChildId: string | null;
  isExpanded: boolean;
  onToggle: (id: string) => void;
  onSelect: (href: string, id: string) => void;
}

export const MobileNavigationAccordion: React.FC<MobileNavigationAccordionProps> = ({
  item,
  isParentActive,
  activeChildId,
  isExpanded,
  onToggle,
  onSelect,
}) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];
  const label = getNavLabel(item.translationKey, language);
  const panelId = `mobile-nav-panel-${item.id}`;
  const buttonId = `mobile-nav-btn-${item.id}`;

  return (
    <div className="py-1.5">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={() => onToggle(item.id)}
        className={`w-full min-h-[46px] flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-[#079B50] ${
          isParentActive
            ? 'bg-[#E9F8F0] text-[#079B50] font-semibold'
            : 'text-[#102B50] font-semibold hover:bg-[#F3FAF7] hover:text-[#079B50]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-4 h-4 stroke-[2.25] text-[#079B50] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            isExpanded ? 'rotate-180' : 'rotate-0'
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        data-open={isExpanded ? 'true' : 'false'}
        className="accordion-panel"
      >
        <div className="accordion-panel-inner">
          <div className="mt-1.5 ml-4 pl-3.5 border-l-[1.5px] border-[#C9E8D9] flex flex-col gap-1 pb-1">
            {(item.children ?? []).map((child) => {
              const childLabel = getNavLabel(child.translationKey, language);
              const isChildActive = activeChildId === child.id;

              if (!child.isEnabled) {
                return (
                  <div
                    key={child.id}
                    aria-disabled="true"
                    className="min-h-[42px] flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-[#647E90] select-none"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <NavIcon name={child.icon} className="w-4 h-4 stroke-[1.85] text-[#72A38C] shrink-0" />
                      <span className="min-w-0 text-[14px] font-medium leading-snug">{childLabel}</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#7B92A3] shrink-0">
                      {locale.comingSoon}
                    </span>
                  </div>
                );
              }

              return (
                <a
                  key={child.id}
                  href={child.path}
                  aria-current={isChildActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelect(child.path, child.id);
                  }}
                  className={`min-h-[44px] flex items-center gap-2.5 rounded-xl px-3 py-2 text-[14.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-[#079B50] ${
                    isChildActive
                      ? 'bg-[#E6F7EE] text-[#079B50] font-semibold'
                      : 'text-[#254059] font-medium hover:bg-[#F2FAF6] hover:text-[#079B50]'
                  }`}
                >
                  <NavIcon
                    name={child.icon}
                    className="w-4 h-4 stroke-[1.95] text-[#079B50] shrink-0"
                  />
                  <span className="min-w-0 leading-snug">{childLabel}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

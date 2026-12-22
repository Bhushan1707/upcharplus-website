import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FACILITIES_PAGE_CONTENT_BY_LANG } from '../../config/facilitiesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { FacilityQuickNavIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface FacilitiesQuickNavProps {
  activeFacilityId: string | null;
  onSelectFacility: (targetSectionId: string, itemId: string) => void;
}

export const FacilitiesQuickNav: React.FC<FacilitiesQuickNavProps> = ({
  activeFacilityId,
  onSelectFacility,
}) => {
  const { language } = useLanguage();
  const stripRef = useRef<HTMLDivElement | null>(null);
  const { quickNav } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const container = el.querySelector('[data-fqn-container]');
      const items = el.querySelectorAll('[data-fqn-item]');

      const tl = gsap.timeline({ delay: 0.38 });
      if (container) {
        tl.fromTo(
          container,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }
      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stripRef} className="relative z-20 -mt-12 lg:-mt-14 pb-4">
      <div className="upchar-container">
        <nav
          data-fqn-container
          aria-label={quickNav.ariaLabel}
          className="facilities-nav-strip px-2 sm:px-3 py-3 sm:py-4"
        >
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex lg:grid lg:grid-cols-8 items-stretch min-w-max lg:min-w-0 divide-x divide-[#D7EBE2]">
              {quickNav.items.map((item) => {
                const isActive = activeFacilityId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-fqn-item
                    onClick={() => onSelectFacility(item.targetSectionId, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group flex flex-col items-center justify-center gap-2.5 px-4 lg:px-2.5 py-2.5 rounded-[16px] transition-colors duration-200 cursor-pointer min-w-[118px] lg:min-w-0 ${
                      isActive
                        ? 'bg-[#E5F7EE]/95 text-[#079B55]'
                        : 'hover:bg-white/80 text-[#102A50]'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-[12px] flex items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? 'bg-white border border-[#96DAB8] shadow-[0_4px_12px_rgba(7,155,85,0.12)]'
                          : 'bg-[#EEF9F3] border border-[#D8EEE3] group-hover:bg-white group-hover:border-[#9ADBB9]'
                      }`}
                    >
                      <FacilityQuickNavIcon
                        icon={item.icon}
                        className="w-5 h-5 stroke-[1.85] text-[#079B55]"
                      />
                    </span>
                    <span
                      className={`font-heading text-[12.5px] xl:text-[13.5px] font-bold leading-[1.25] text-center transition-colors ${
                        isActive
                          ? 'text-[#079B55]'
                          : 'text-[#102A50] group-hover:text-[#079B55]'
                      }`}
                    >
                      {item.label}
                      {item.hasAsterisk ? '*' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <p className="mt-3 text-right text-[12.5px] italic text-[#5B7482] pr-2">
          {quickNav.availabilityNote}
        </p>
      </div>
    </div>
  );
};

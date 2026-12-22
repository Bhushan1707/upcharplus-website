import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SiteLanguage } from '../../context/LanguageContext';
import {
  HEALTH_CATEGORIES,
  type HealthAwarenessLocaleCopy,
  type HealthCategoryId,
} from '../../config/healthAwarenessData';
import { HealthCategoryIcon } from './HealthAwarenessIcons';

interface HealthCategoryNavigationProps {
  activeCategory: HealthCategoryId;
  language: SiteLanguage;
  copy: HealthAwarenessLocaleCopy['categories'];
  onSelectCategory: (categoryId: HealthCategoryId) => void;
}

export const HealthCategoryNavigation: React.FC<HealthCategoryNavigationProps> = ({
  activeCategory,
  language,
  copy,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollEdges();
    window.addEventListener('resize', updateScrollEdges, { passive: true });
    return () => window.removeEventListener('resize', updateScrollEdges);
  }, [updateScrollEdges]);

  const handleScrollBy = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label={copy.regionLabel}
      className="relative z-20 -mt-10 sm:-mt-12 pb-6 sm:pb-8"
    >
      <div className="upchar-container max-w-[1440px]">
        <div className="relative">
          {/* Left scroll control */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => handleScrollBy('left')}
              aria-label={copy.scrollLeft}
              className="hidden md:flex absolute -left-3 lg:-left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 border border-[#CFE7DC] text-[#00984F] shadow-[0_8px_22px_rgba(16,43,80,0.1)] items-center justify-center hover:bg-[#00984F] hover:text-white hover:border-[#00984F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          {/* Horizontally scrollable frosted-glass category card strip */}
          <div
            ref={scrollRef}
            onScroll={updateScrollEdges}
            role="tablist"
            aria-label={copy.regionLabel}
            className="flex items-stretch gap-3 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1"
          >
            {HEALTH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const fullLabel = category.labels[language] ?? category.labels.en;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={fullLabel}
                  data-category-id={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className={`health-category-card group shrink-0 w-[158px] sm:w-[164px] lg:w-[168px] min-h-[96px] sm:min-h-[104px] px-2.5 sm:px-3 py-3.5 rounded-[18px] flex flex-col items-center justify-center text-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00984F] ${
                    isActive ? 'health-category-card-active' : ''
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-white/18 text-white'
                        : 'bg-[#EBF9F2] text-[#00984F] group-hover:bg-[#DCF4E8]'
                    }`}
                  >
                    <HealthCategoryIcon icon={category.icon} className="w-[22px] h-[22px]" />
                  </span>
                  <span
                    className={`text-[12px] sm:text-[13px] font-semibold leading-[1.24] line-clamp-2 ${
                      isActive ? 'text-white' : 'text-[#102B50] group-hover:text-[#008647]'
                    }`}
                  >
                    {fullLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right scroll control */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => handleScrollBy('right')}
              aria-label={copy.scrollRight}
              className="hidden md:flex absolute -right-3 lg:-right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 border border-[#CFE7DC] text-[#00984F] shadow-[0_8px_22px_rgba(16,43,80,0.1)] items-center justify-center hover:bg-[#00984F] hover:text-white hover:border-[#00984F] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

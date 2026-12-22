import React from 'react';
import type { FaqCategory, FaqCategoryId, FaqLocaleContent } from '../../config/faqData';
import { RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { FaqCategoryIcon } from './FaqIcons';

interface FaqTopicShortcutsProps {
  topicSection: FaqLocaleContent['topicSection'];
  categories: FaqCategory[];
  activeCategoryId: FaqCategoryId;
  onSelectCategory: (categoryId: FaqCategoryId) => void;
}

export const FaqTopicShortcuts: React.FC<FaqTopicShortcutsProps> = ({
  topicSection,
  categories,
  activeCategoryId,
  onSelectCategory,
}) => {
  return (
    <section
      aria-labelledby="faq-topics-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#F5FCF9] via-[#F2FAF6] to-[#F4FBF8]"
    >
      <div className="upchar-container">
        {/* Centered Header Matching Reference with Subtle Flanking Lines */}
        <RevealOnScroll className="text-center max-w-[680px] mx-auto mb-9 lg:mb-10">
          <div className="inline-flex items-center justify-center gap-4">
            <span
              className="hidden sm:block w-10 h-[1.5px] rounded-full bg-[#B5DFCB]"
              aria-hidden="true"
            />
            <h2
              id="faq-topics-heading"
              className="font-heading text-[clamp(1.75rem,2.75vw,2.45rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102B50]"
            >
              <span>{topicSection.headingPrefix}</span>
              <span className="text-[#079B50]">{topicSection.headingHighlight}</span>
              <span>{topicSection.headingSuffix}</span>
            </h2>
            <span
              className="hidden sm:block w-10 h-[1.5px] rounded-full bg-[#B5DFCB]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2.5 text-[15px] lg:text-[15.5px] leading-[1.6] text-[#536477]">
            {topicSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Desktop: 6 Equal Cards in One Row | Tablet: 3x2 | Mobile: Horizontal Scroll Strip */}
        <div
          role="group"
          aria-label={topicSection.ariaLabel}
          className="overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:pb-0"
        >
          <StaggerContainer
            stagger={0.07}
            y={20}
            className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-3.5 lg:gap-4 min-w-max sm:min-w-0"
          >
            {categories.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  data-stagger-item
                  data-testid={`faq-category-card-${category.id}`}
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`group w-[156px] sm:w-auto min-h-[126px] lg:min-h-[136px] rounded-[20px] px-4 py-5 flex flex-col items-center justify-center text-center backdrop-blur-md transition-[background-color,border-color,box-shadow,transform] duration-250 hover:-translate-y-1 cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#EAF9F1] to-[#DCF5E8] border-2 border-[#079B50] shadow-[0_14px_30px_rgba(7,155,80,0.14)]'
                      : 'bg-white/88 border border-[#D8EFE5] shadow-[0_8px_22px_rgba(16,43,80,0.045)] hover:bg-white hover:border-[#9FDAC0] hover:shadow-[0_14px_30px_rgba(16,43,80,0.08)]'
                  }`}
                >
                  <span
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform duration-250 group-hover:scale-105 ${
                      isActive
                        ? 'bg-[#079B50] text-white shadow-[0_6px_14px_rgba(7,155,80,0.28)]'
                        : 'bg-[#ECF9F3] border border-[#CDE9DB] text-[#079B50]'
                    }`}
                  >
                    <FaqCategoryIcon
                      icon={category.icon}
                      className={`w-6 h-6 stroke-[1.85] ${
                        isActive ? 'text-white' : 'text-[#079B50]'
                      }`}
                    />
                  </span>

                  <span
                    className={`font-heading text-[14px] lg:text-[14.5px] font-bold leading-[1.3] tracking-[-0.01em] ${
                      isActive ? 'text-[#006B52]' : 'text-[#102B50]'
                    }`}
                  >
                    <span className="block">{category.shortLines[0]}</span>
                    <span className="block">{category.shortLines[1]}</span>
                  </span>
                </button>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Droplets,
  HeartPulse,
  PlusSquare,
  ShieldAlert,
} from 'lucide-react';
import type { ExpertiseCategory, ExpertiseCategoryIcon } from '../../../config/teamData';
import { toggleExpertiseAccordion } from '../../../utils/profileUtils';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface ExpertiseSectionProps {
  headingPrefix?: string;
  headingHighlight?: string;
  categories: ExpertiseCategory[];
  subtitle?: string;
  resetKey: string;
}

const renderCategoryIcon = (icon: ExpertiseCategoryIcon) => {
  const cls = 'h-5 w-5 text-[#079B50]';

  switch (icon) {
    case 'diabetes':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'cardio':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'thyroid':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 4v16" />
          <path d="M12 12c-1.5-2.6-4.5-3.8-6-2.4-1.6 1.5-1.5 5.4.5 7 1.7 1.4 4.1.2 5.5-2.1" />
          <path d="M12 12c1.5-2.6 4.5-3.8 6-2.4 1.6 1.5 1.5 5.4-.5 7-1.7 1.4-4.1.2-5.5-2.1" />
        </svg>
      );
    case 'infectious':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case 'renal':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M9.5 6.5c-2.8-.6-5 1.4-5 4.5 0 3.2 2.2 5.5 4.8 4.8 1.3-.4 1.7-1.6 1.2-2.6-.5-.9-.4-1.8.2-2.5.8-.9.4-3.8-1.2-4.2Z" />
          <path d="M14.5 6.5c2.8-.6 5 1.4 5 4.5 0 3.2-2.2 5.5-4.8 4.8-1.3-.4-1.7-1.6-1.2-2.6.5-.9.4-1.8-.2-2.5-.8-.9-.4-3.8 1.2-4.2Z" />
          <path d="M10.5 13.5v5.5M13.5 13.5v5.5" />
        </svg>
      );
    case 'liver':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M4.5 13.5c0-4.4 3.4-7.5 8.5-7.5 3.6 0 6.5 1.4 6.5 3.8 0 2.5-2.4 4.3-5.8 4.6-2.2.2-3.7 1.3-5 2.7-1.3 1.4-4.2.5-4.2-3.6Z" />
          <path d="M10.5 11.2h4" />
        </svg>
      );
    case 'respiratory':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 4v8" />
          <path d="M12 10c-2-1.8-5.5-1.5-6.8 1.2C4 13.8 4.2 17.5 6.3 18.8c1.6 1 3.7.2 4.4-1.5" />
          <path d="M12 10c2-1.8 5.5-1.5 6.8 1.2 1.2 2.6 1 6.3-1.1 7.6-1.6 1-3.7.2-4.4-1.5" />
        </svg>
      );
    case 'preventive':
    default:
      return <PlusSquare className={cls} aria-hidden="true" />;
  }
};

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  headingPrefix = 'Areas of Clinical ',
  headingHighlight = 'Expertise',
  categories,
  subtitle = 'Comprehensive care for a wide range of medical conditions, including:',
  resetKey,
}) => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  // Reset accordion state whenever navigating to a different team member profile
  useEffect(() => {
    setOpenIds([]);
  }, [resetKey]);

  if (categories.length === 0) return null;

  const handleToggle = (categoryId: string) => {
    setOpenIds((prev) => toggleExpertiseAccordion(prev, categoryId, 2));
  };

  return (
    <section
      aria-labelledby="profile-expertise-heading"
      data-profile-reveal
      className="pt-10 sm:pt-12"
    >
      <ProfileSectionHeader
        id="profile-expertise-heading"
        prefix={headingPrefix}
        highlight={headingHighlight}
        subtitle={subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-start">
        {categories.map((category) => {
          const isOpen = openIds.includes(category.id);
          const buttonId = `expertise-btn-${category.id}`;
          const panelId = `expertise-panel-${category.id}`;

          return (
            <div
              key={category.id}
              data-expertise-card={category.id}
              data-open={isOpen ? 'true' : 'false'}
              className={`profile-glass-accordion rounded-[18px] overflow-hidden ${
                isOpen
                  ? 'ring-1 ring-[#079B50]/25 shadow-[0_14px_34px_rgba(7,155,80,0.09)]'
                  : ''
              }`}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(category.id)}
                className="flex w-full items-center gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079B50]/40 rounded-[18px]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F8F0] border border-[#079B50]/12">
                  {renderCategoryIcon(category.icon)}
                </span>

                <span className="flex-1 text-[14.5px] sm:text-[15.5px] font-semibold leading-snug text-[#102B50]">
                  {category.title}
                </span>

                <ChevronRight
                  className={`h-4 w-4 shrink-0 text-[#079B50] transition-transform duration-200 ${
                    isOpen ? 'rotate-90' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                data-open={isOpen ? 'true' : 'false'}
                className="accordion-panel"
              >
                <div className="accordion-panel-inner">
                  <div className="border-t border-[#102B50]/8 bg-white/55 px-5 py-4">
                    <ul className="space-y-2">
                      {category.conditions.map((condition, idx) => (
                        <li
                          key={`${category.id}-cond-${idx}`}
                          className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#354E68]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#079B50]"
                            aria-hidden="true"
                          />
                          <span>{condition}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface ExperienceSectionProps {
  headingPrefix?: string;
  headingHighlight?: string;
  intro?: string | null;
  items: string[];
  areasOfContribution?: string[];
  areasOfContributionLabel?: string;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  headingPrefix = 'Professional ',
  headingHighlight = 'Experience',
  intro,
  items,
  areasOfContribution,
  areasOfContributionLabel = 'Key Areas of Contribution',
}) => {
  const hasItems = items.length > 0;
  const hasContributions = Boolean(areasOfContribution && areasOfContribution.length > 0);

  if (!hasItems && !hasContributions) return null;

  return (
    <section
      aria-labelledby="profile-experience-heading"
      data-profile-reveal
      className="pt-10 sm:pt-12"
    >
      <ProfileSectionHeader
        id="profile-experience-heading"
        prefix={headingPrefix}
        highlight={headingHighlight}
      />

      <div className="profile-glass-panel rounded-[22px] p-6 sm:p-8">
        {intro && (
          <p className="mb-5 max-w-[78ch] text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#354E68]">
            {intro}
          </p>
        )}

        {hasItems && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
            {items.map((item, idx) => (
              <li
                key={`exp-${idx}`}
                className="flex items-start gap-3 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#243B55]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF8F1] text-[#079B50]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {hasContributions && areasOfContribution && (
          <div className={hasItems ? 'mt-6 border-t border-[#102B50]/10 pt-6' : ''}>
            <div className="mb-3.5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#087A48]">
              <Sparkles className="h-3.5 w-3.5 text-[#079B50]" aria-hidden="true" />
              <span>{areasOfContributionLabel}</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {areasOfContribution.map((area, idx) => (
                <li
                  key={`contrib-${idx}`}
                  className="flex items-start gap-2.5 text-[14px] sm:text-[14.5px] leading-[1.55] text-[#2B435D]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#079B50]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

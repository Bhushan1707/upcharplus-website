import React from 'react';
import { GraduationCap } from 'lucide-react';
import type { Qualification } from '../../../config/teamData';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface QualificationsSectionProps {
  headingPrefix: string;
  headingHighlight: string;
  completedLabel: string;
  qualifications: Qualification[];
}

export const QualificationsSection: React.FC<QualificationsSectionProps> = ({
  headingPrefix,
  headingHighlight,
  completedLabel,
  qualifications,
}) => {
  if (qualifications.length === 0) return null;

  return (
    <section data-prof-section aria-labelledby="profile-qualifications-heading">
      <ProfileSectionHeader
        id="profile-qualifications-heading"
        prefix={headingPrefix}
        highlight={headingHighlight}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {qualifications.map((item, idx) => (
          <article
            key={`${item.degree}-${idx}`}
            data-prof-stagger-card
            className="profile-glass-card rounded-[22px] p-5 sm:p-6 flex items-center justify-between gap-4 sm:gap-5"
          >
            <div className="flex items-start gap-4 min-w-0 flex-1">
              <span className="w-12 h-12 rounded-2xl bg-[#EAF8F1] border border-[#CFECE0] flex items-center justify-center shrink-0 mt-0.5">
                <GraduationCap
                  className="w-6 h-6 text-[#079B50] stroke-[1.8]"
                  aria-hidden="true"
                />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-[18px] sm:text-[19px] font-bold leading-[1.26] text-[#102B50]">
                  {item.degree}
                </h3>
                {item.subtitle && (
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#087A48]">
                    {item.subtitle}
                  </p>
                )}
                {item.institution && (
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#455E6D]">
                    {item.institution}
                  </p>
                )}
              </div>
            </div>

            {item.year && (
              <div className="shrink-0 pl-4 border-l border-[#D8EEE3] flex items-center">
                <div className="rounded-xl bg-[#EAF8F1] border border-[#CBEAD9] px-3.5 py-2.5 text-center min-w-[84px]">
                  <span className="block text-[11px] font-semibold text-[#4E6977] leading-tight">
                    {completedLabel}
                  </span>
                  <span className="mt-0.5 block font-heading text-[18px] font-bold text-[#079B50] tabular-nums leading-tight">
                    {item.year}
                  </span>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

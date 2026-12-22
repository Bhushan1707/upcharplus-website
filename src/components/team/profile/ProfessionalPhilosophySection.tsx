import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface ProfessionalPhilosophySectionProps {
  headingPrefix?: string;
  headingHighlight?: string;
  items: string[];
}

export const ProfessionalPhilosophySection: React.FC<
  ProfessionalPhilosophySectionProps
> = ({
  headingPrefix = 'Professional',
  headingHighlight = 'Philosophy',
  items,
}) => {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="profile-philosophy-heading"
      data-profile-reveal
      className="pt-10 sm:pt-12"
    >
      <ProfileSectionHeader
        id="profile-philosophy-heading"
        prefix={headingPrefix}
        highlight={headingHighlight}
      />

      <div className="profile-glass-panel rounded-[22px] p-6 sm:p-8">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
          {items.map((principle, idx) => (
            <li
              key={`phil-${idx}`}
              className="flex items-start gap-3 text-[14.5px] sm:text-[15px] font-medium leading-[1.6] text-[#1D3550]"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#079B50]"
                aria-hidden="true"
              />
              <span>{principle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

import React from 'react';
import {
  BookOpenCheck,
  CalendarCheck,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Ear,
  GitBranch,
  Pill,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { ApproachStepIcon, ClinicalApproachConfig } from '../../../config/teamData';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface ClinicalApproachSectionProps {
  approach: ClinicalApproachConfig | null;
}

const renderStepIcon = (icon: ApproachStepIcon) => {
  const cls = 'h-6 w-6 text-[#079B50]';

  switch (icon) {
    case 'evaluation':
      return <Ear className={cls} aria-hidden="true" />;
    case 'diagnosis':
      return <Search className={cls} aria-hidden="true" />;
    case 'treatment':
      return <Pill className={cls} aria-hidden="true" />;
    case 'education':
      return <BookOpenCheck className={cls} aria-hidden="true" />;
    case 'continuity':
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case 'strategy':
      return <Compass className={cls} aria-hidden="true" />;
    case 'coordination':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'quality':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    default:
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
};

export const ClinicalApproachSection: React.FC<ClinicalApproachSectionProps> = ({
  approach,
}) => {
  if (!approach || approach.steps.length === 0) return null;

  return (
    <section
      aria-labelledby="profile-approach-heading"
      data-profile-reveal
      className="pt-10 sm:pt-12"
    >
      <ProfileSectionHeader
        id="profile-approach-heading"
        prefix={approach.headingPrefix}
        highlight={approach.headingHighlight}
        subtitle={approach.subtitle}
      />

      <div className="profile-glass-panel rounded-[24px] p-6 sm:p-8">
        {/* Desktop horizontal connected timeline */}
        <ol className="hidden lg:flex items-start justify-between gap-2">
          {approach.steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <li className="flex flex-1 flex-col items-center text-center px-2">
                <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F8F0] border border-[#079B50]/14 shadow-[0_6px_16px_rgba(7,155,80,0.08)]">
                  {renderStepIcon(step.icon)}
                </div>
                <h3 className="text-[15px] font-bold leading-snug text-[#102B50]">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[205px] text-[13px] leading-[1.55] text-[#4E637A]">
                  {step.description}
                </p>
              </li>

              {index < approach.steps.length - 1 && (
                <li
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center pt-4 text-[#079B50]/65"
                >
                  <ChevronRight className="h-5 w-5" />
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>

        {/* Mobile & tablet vertical connected timeline */}
        <ol className="relative space-y-5 lg:hidden">
          {approach.steps.map((step, index) => (
            <li key={step.id} className="relative flex items-start gap-4">
              {index < approach.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-12 -bottom-5 w-[2px] bg-[#079B50]/18"
                />
              )}

              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F8F0] border border-[#079B50]/14 shadow-[0_4px_12px_rgba(7,155,80,0.08)]">
                {renderStepIcon(step.icon)}
              </div>

              <div className="pt-0.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#079B50]">
                  Step {index + 1}
                </span>
                <h3 className="mt-0.5 text-[15.5px] font-bold leading-snug text-[#102B50]">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.6] text-[#4E637A]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

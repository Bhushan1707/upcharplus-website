import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PatientInfoLocaleContent } from '../../config/patientInformationData';
import { RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { LifestyleIcon } from './PatientInfoIcons';

interface HealthLifestyleGuidanceProps {
  content: PatientInfoLocaleContent['lifestyleSection'];
  onExploreHealthAwareness: () => void;
}

export const HealthLifestyleGuidance: React.FC<HealthLifestyleGuidanceProps> = ({
  content,
  onExploreHealthAwareness,
}) => {
  return (
    <section
      id="health-lifestyle"
      className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24 bg-gradient-to-b from-transparent via-[#EEF9F4]/65 to-transparent"
    >
      <div className="upchar-container max-w-[1520px]">
        <RevealOnScroll y={18}>
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 w-[3.5px] h-7 rounded-full bg-[#00984F] shrink-0"
            />
            <div>
              <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.2] text-[#102B50]">
                {content.heading}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#536477] max-w-[680px]">
                {content.subtitle}
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Six minimal premium glass cards in one horizontal desktop row */}
        <StaggerContainer
          stagger={0.08}
          y={20}
          className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 xl:gap-5"
        >
          {content.items.map((item) => (
            <article
              key={item.id}
              data-stagger-item
              className="patient-glass-card p-5 xl:p-6 flex flex-col items-center text-center"
            >
              <span className="w-12 h-12 rounded-2xl bg-[#EBF9F2] text-[#00984F] flex items-center justify-center shrink-0">
                <LifestyleIcon name={item.icon} className="w-6 h-6" />
              </span>
              <h3 className="mt-4 text-[15.5px] font-semibold text-[#102B50] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#536477]">
                {item.description}
              </p>
            </article>
          ))}
        </StaggerContainer>

        {/* Centered outlined CTA button */}
        <RevealOnScroll y={14} delay={0.12}>
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onExploreHealthAwareness}
              className="btn-secondary-outline px-6 py-3 text-[14.5px] font-semibold text-[#008647] border-[#9AD8BA] hover:border-[#00984F] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{content.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

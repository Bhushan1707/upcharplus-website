import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteLanguage } from '../../context/LanguageContext';
import {
  HEALTH_AWARENESS_ASSETS,
  PREVENTIVE_SCREENING_AREAS,
  type HealthAwarenessLocaleCopy,
} from '../../config/healthAwarenessData';
import { PACKAGES_ROUTE_PATH } from '../../utils/routing';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { ScreeningFocusIcon } from './HealthAwarenessIcons';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface PreventiveHealthScreeningProps {
  language: SiteLanguage;
  copy: HealthAwarenessLocaleCopy['preventive'];
  onExplorePackages: () => void;
}

export const PreventiveHealthScreening: React.FC<PreventiveHealthScreeningProps> = ({
  language,
  copy,
  onExplorePackages,
}) => {
  return (
    <section
      aria-labelledby="preventive-screening-heading"
      className="relative py-10 sm:py-12 lg:py-14"
    >
      <div className="upchar-container max-w-[1440px]">
        <RevealOnScroll y={22}>
          <div className="health-glass-panel overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left 36% -> ~4.5 cols (5 cols on lg): Clinical checklist & stethoscope photo */}
              <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[300px] lg:min-h-[350px] bg-gradient-to-br from-[#E4F6EE] to-[#D4EFE3]">
                <img
                  {...getResponsiveImageProps(HEALTH_AWARENESS_ASSETS.preventiveChecklistDesk)}
                  loading="lazy"
                  src={HEALTH_AWARENESS_ASSETS.preventiveChecklistDesk}
                  alt={copy.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F6FCFA]/90 to-transparent"
                />
              </div>

              {/* Right 64% -> 7 cols: Heading, description, 5 compact focus areas, primary CTA */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-center">
                <h2
                  id="preventive-screening-heading"
                  className="text-[26px] sm:text-[31px] font-extrabold text-[#102B50] leading-tight"
                >
                  {copy.heading}
                </h2>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#536477] max-w-[660px]">
                  {copy.description}
                </p>

                {/* 5 Compact Focus Areas in One Horizontal Row with Thin Separators */}
                <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 sm:gap-y-0 rounded-2xl bg-white/75 border border-[#DCEFE6] p-4 sm:py-4 sm:px-2 sm:divide-x divide-[#D9ECE3]">
                  {PREVENTIVE_SCREENING_AREAS.map((area) => {
                    const label = area.labels[language] ?? area.labels.en;
                    return (
                      <div
                        key={area.id}
                        className="flex flex-col items-center text-center px-2.5 gap-2"
                      >
                        <span className="w-11 h-11 rounded-xl bg-[#EAF9F2] text-[#00984F] flex items-center justify-center shrink-0">
                          <ScreeningFocusIcon icon={area.icon} className="w-5.5 h-5.5" />
                        </span>
                        <span className="text-[12.5px] font-semibold text-[#102B50] leading-[1.3]">
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7">
                  <a
                    href={PACKAGES_ROUTE_PATH}
                    onClick={(e) => {
                      e.preventDefault();
                      onExplorePackages();
                    }}
                    className="btn-primary-green px-6 py-3.5 text-[14.5px] font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>{copy.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

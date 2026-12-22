import React from 'react';
import {
  BedDouble,
  FlaskConical,
  HeartPulse,
  MonitorCheck,
  Pill,
  Stethoscope,
} from 'lucide-react';
import type { FacilityItem } from '../config/siteContent';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import {
  AnimatedHeading,
  RevealOnScroll,
  StaggerContainer,
} from './motion/MotionPrimitives';
import { FacilitiesGallery } from './FacilitiesGallery';

function renderFacilityIcon(icon: FacilityItem['icon']) {
  const cls = 'w-5 h-5 text-[#008C53] stroke-[1.9]';
  switch (icon) {
    case 'opd':
      return <Stethoscope className={cls} />;
    case 'imaging':
      return <MonitorCheck className={cls} />;
    case 'daycare':
      return <BedDouble className={cls} />;
    case 'cardiac':
      return <HeartPulse className={cls} />;
    case 'lab':
      return <FlaskConical className={cls} />;
    case 'pharmacy':
      return <Pill className={cls} />;
  }
}

export const FacilitiesSection: React.FC = () => {
  const { language } = useLanguage();
  const facilities = HOME_CONTENT_BY_LANG[language].facilities;
  return (
    <section
      id="facilities"
      className="relative py-16 lg:py-20 lg:min-h-[min(calc(100svh-74px),860px)] lg:flex lg:items-center bg-gradient-to-b from-[#F0FAF5] via-[#EAF7F1] to-[#F3FAF7] overflow-x-clip"
    >
      {/* Subtle organic background wave */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-32 opacity-70"
        aria-hidden="true"
      >
        <path d="M0 0 H1440 V70 C1020 155, 420 25, 0 120 Z" fill="#FFFFFF" />
      </svg>

      <div className="upchar-container relative z-10 w-full">
        {/* Top Row: Left Content + Right Asymmetric Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <RevealOnScroll y={18}>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#09254A] uppercase">
                  {facilities.eyebrow}
                </span>
              </div>
            </RevealOnScroll>

            <AnimatedHeading
              as="h2"
              className="text-[32px] sm:text-[37px] lg:text-[40px] font-extrabold leading-[1.12] text-[#09254A]"
              lines={[
                { text: facilities.headingLine1, className: 'text-[#09254A]' },
                { text: facilities.headingLine2, className: 'text-[#009747]' },
              ]}
            />

            <RevealOnScroll y={22} delay={0.1}>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#455B69] max-w-[440px]">
                {facilities.description}
              </p>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-7">
            <FacilitiesGallery />
          </div>
        </div>

        {/* Bottom Row: Six Compact Facility Feature Cards */}
        <StaggerContainer
          stagger={0.07}
          y={24}
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {facilities.items.map((item) => (
            <div
              key={item.id}
              data-stagger-item
              className="upchar-card rounded-[14px] bg-white/95 border border-[#DFEEE8] px-3 py-4 flex flex-col items-center justify-center text-center gap-2"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAF8F1] flex items-center justify-center shrink-0">
                {renderFacilityIcon(item.icon)}
              </div>
              <span className="text-[12.5px] font-bold text-[#09254A] leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

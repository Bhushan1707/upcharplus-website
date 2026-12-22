import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Info } from 'lucide-react';
import {
  FACILITIES_PAGE_CONTENT_BY_LANG,
  getLocalizedFacilityStatusLabel,
} from '../../config/facilitiesByLang';
import { FACILITIES_IMAGES } from '../../config/facilitiesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const DaycareFacilitiesSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { daycareSection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const photo = el.querySelector('[data-dc-photo]');
      const body = el.querySelector('[data-dc-body]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (photo) {
        tl.fromTo(
          photo,
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (body) {
        tl.fromTo(
          body,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="day-care-facilities"
      aria-labelledby="daycare-facilities-heading"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F3FBF7] to-[#ECF8F2] overflow-x-clip scroll-mt-24"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center lg:min-h-[395px]">
          {/* Left: Clean Comfortable Day-care Observation Room Photograph */}
          <div data-dc-photo className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 -bottom-4 right-5 top-4 rounded-[30px] bg-gradient-to-br from-[#CFECE0] via-[#E3F6EC] to-[#B7E4CE]/70 border border-white/80"
            />
            <div className="group relative z-10 rounded-[26px] overflow-hidden border-[3px] border-white shadow-[0_22px_50px_rgba(16,42,80,0.11)] bg-[#E4F4EC] h-[280px] sm:h-[360px] lg:h-[395px]">
              <ClinicImage
                src={FACILITIES_IMAGES.daycareRoom}
                alt={daycareSection.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                objectPosition="center center"
              />
            </div>
          </div>

          {/* Right: Additional Care Details + Glass Availability Notice */}
          <div data-dc-body className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-bold tracking-[0.12em] uppercase mb-3">
              <span className="text-[#079B55]">{daycareSection.eyebrow}</span>
              <span aria-hidden="true" className="text-[#8DA9B5]">
                ·
              </span>
              <span className="text-[#4B6877] font-semibold normal-case tracking-normal">
                {getLocalizedFacilityStatusLabel(daycareSection.status, language)}
              </span>
            </div>

            <h2
              id="daycare-facilities-heading"
              className="font-heading text-[clamp(1.95rem,3vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#102A50]"
            >
              {daycareSection.heading}
            </h2>

            <p className="mt-4 text-[16px] lg:text-[16.5px] leading-[1.7] text-[#445D6B] max-w-[580px]">
              {daycareSection.description}
            </p>

            {/* Subtle Glass Information Panel */}
            <div className="mt-7 rounded-[20px] bg-gradient-to-r from-[#E6F7EE]/92 via-[#EFFAF4]/90 to-white/85 backdrop-blur-md border border-[#C3E9D6] px-5 py-4.5 shadow-[0_8px_24px_rgba(7,155,85,0.06)] flex items-start gap-3.5 max-w-[580px]">
              <span
                className="mt-0.5 w-8 h-8 rounded-full bg-white border border-[#BFE6D2] text-[#079B55] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Info className="w-4 h-4 stroke-[2.2]" />
              </span>
              <p className="text-[14.5px] lg:text-[15px] font-medium leading-[1.58] text-[#194058]">
                {daycareSection.infoNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

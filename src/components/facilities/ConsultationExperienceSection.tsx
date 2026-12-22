import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACILITIES_PAGE_CONTENT_BY_LANG } from '../../config/facilitiesByLang';
import { FACILITIES_IMAGES } from '../../config/facilitiesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { ConsultationHighlightIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const ConsultationExperienceSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { experienceSection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-exp-header]');
      const photo = el.querySelector('[data-exp-photo]');
      const content = el.querySelector('[data-exp-content]');
      const cards = el.querySelectorAll('[data-exp-card]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }

      if (photo) {
        tl.fromTo(
          photo,
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.88,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (content) {
        tl.fromTo(
          content,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.2
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.32
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="consultation-rooms"
      aria-labelledby="experience-section-heading"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#EDF9F3] via-[#F4FBF8] to-[#FFFFFF] overflow-x-clip scroll-mt-24"
    >
      {/* Subtle organic pale mint background wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[340px] rounded-full bg-[#D7F2E4]/45 blur-3xl z-0"
      />

      <div className="upchar-container relative z-10">
        {/* Centered Intro Header */}
        <div data-exp-header className="text-center max-w-[820px] mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3">
            <span className="w-10 sm:w-12 h-[1.5px] bg-[#7BCDA5]" aria-hidden="true" />
            <span className="text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#079B55]">
              {experienceSection.eyebrow}
            </span>
            <span className="w-10 sm:w-12 h-[1.5px] bg-[#7BCDA5]" aria-hidden="true" />
          </div>

          <h2
            id="experience-section-heading"
            className="font-heading text-[clamp(2rem,3.2vw,2.85rem)] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#102A50] text-balance"
          >
            {experienceSection.headingPrefix}
            <span className="text-[#079B55]">{experienceSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.68] text-[#455E6C] max-w-[700px] mx-auto">
            {experienceSection.description}
          </p>
        </div>

        {/* Two-Column Consultation Rooms Showcase (450–550px desktop height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center lg:min-h-[440px]">
          {/* Left: Large Professional Medical Consultation Room Photograph */}
          <div data-exp-photo className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 -bottom-4 right-5 top-5 rounded-[30px] bg-gradient-to-br from-[#CFECE0] via-[#E1F5EB] to-[#B7E4CE]/70 border border-white/80"
            />
            <div className="group relative z-10 rounded-[26px] overflow-hidden border-[3px] border-white shadow-[0_22px_50px_rgba(16,42,80,0.11)] bg-[#E4F4EC] h-[290px] sm:h-[370px] lg:h-[420px]">
              <ClinicImage
                src={FACILITIES_IMAGES.consultationRoom}
                alt={experienceSection.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                objectPosition="center center"
              />
            </div>
          </div>

          {/* Right: Personalized Medical Care + 3 Compact Glass Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div data-exp-content>
              <p className="text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#079B55] mb-2.5">
                {experienceSection.subEyebrow}
              </p>

              <h3 className="font-heading text-[clamp(1.8rem,2.75vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.024em] text-[#102A50]">
                <span className="block">{experienceSection.subHeadingLine1}</span>
                <span className="block text-[#079B55]">{experienceSection.subHeadingLine2}</span>
              </h3>

              <p className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#455E6C] max-w-[540px]">
                {experienceSection.subDescription}
              </p>
            </div>

            {/* 3 Compact Glass Highlight Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {experienceSection.highlights.map((item) => (
                <div
                  key={item.id}
                  data-exp-card
                  className="facilities-mini-card p-5 flex flex-col items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C5EAD7] flex items-center justify-center shrink-0">
                    <ConsultationHighlightIcon icon={item.icon} />
                  </div>
                  <h4 className="font-heading text-[15px] font-bold leading-[1.35] text-[#102A50]">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

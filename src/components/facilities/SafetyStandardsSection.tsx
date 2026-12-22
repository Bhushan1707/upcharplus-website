import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACILITIES_PAGE_CONTENT_BY_LANG } from '../../config/facilitiesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { SafetyStandardIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const SafetyStandardsSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { safetySection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-sf-header]');
      const bar = el.querySelector('[data-sf-bar]');
      const items = el.querySelectorAll('[data-sf-item]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }

      if (bar) {
        tl.fromTo(
          bar,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.78, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.14
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="safety-standards"
      aria-labelledby="safety-standards-heading"
      className="relative py-20 lg:py-24 bg-gradient-to-b from-[#ECF8F2] via-[#F4FBF8] to-[#FFFFFF] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header */}
        <div data-sf-header className="text-center max-w-[740px] mx-auto mb-12 lg:mb-14">
          <h2
            id="safety-standards-heading"
            className="font-heading text-[clamp(1.95rem,3.1vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#102A50] text-balance"
          >
            {safetySection.headingPrefix}
            <span className="text-[#079B55]">{safetySection.headingHighlight}</span>
          </h2>
          <p className="mt-3.5 text-[16px] lg:text-[17px] leading-[1.65] text-[#455E6C]">
            {safetySection.description}
          </p>
        </div>

        {/* 5 Evenly Distributed Feature Cards in Translucent Glass Container with Vertical Dividers */}
        <div
          data-sf-bar
          className="rounded-[26px] bg-gradient-to-br from-white/92 via-[#F3FBF7]/86 to-[#E9F7F0]/82 backdrop-blur-md border border-white/95 shadow-[0_14px_38px_rgba(16,42,80,0.065)] p-4 sm:p-6 lg:p-7"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#D7EBE2]">
            {safetySection.standards.map((standard) => (
              <div
                key={standard.id}
                data-sf-item
                className="flex flex-col items-center text-center px-5 py-6 lg:py-5"
              >
                <div className="w-13 h-13 rounded-[16px] bg-[#E8F8F0] border border-[#C4EAD7] flex items-center justify-center mb-4 shadow-[0_4px_12px_rgba(7,155,85,0.07)]">
                  <SafetyStandardIcon icon={standard.icon} />
                </div>
                <h3 className="font-heading text-[16px] lg:text-[16.5px] font-bold leading-[1.35] text-[#102A50] max-w-[180px]">
                  {standard.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

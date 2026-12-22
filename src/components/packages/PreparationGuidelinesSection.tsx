import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ClipboardList, ShieldAlert } from 'lucide-react';
import { HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG } from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const PreparationGuidelinesSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { preparationSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('[data-prep-card]');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="preparation-guidelines"
      ref={sectionRef}
      aria-labelledby="preparation-guidelines-heading"
      className="relative py-20 lg:py-26 bg-gradient-to-b from-[#EAF7F1] via-[#F4FBF8] to-[#FFFFFF] overflow-hidden"
    >
      <div className="upchar-container relative z-10">
        {/* Section Eyebrow + Title */}
        <div className="text-center max-w-[740px] mx-auto mb-12 lg:mb-14">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
              {preparationSection.eyebrow}
            </span>
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
          </div>

          <h2
            id="preparation-guidelines-heading"
            className="font-heading text-[clamp(1.9rem,2.9vw,2.6rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102C50]"
            style={{ textWrap: 'balance' }}
          >
            <span>{preparationSection.headingPrefix}</span>
            <span className="text-[#079B50]">{preparationSection.headingHighlight}</span>
          </h2>
        </div>

        {/* Two-Column Premium Glass Cards matching visual reference */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {/* Left Card: Before Your Health Check-up */}
          <article data-prep-card className="packages-guide-card p-7 sm:p-9 flex flex-col">
            <div className="flex items-center gap-4 pb-6 border-b border-[#D7ECE2]">
              <span className="w-12 h-12 rounded-2xl bg-[#E9F8F2] border border-[#C6E9D7] flex items-center justify-center shrink-0">
                <ClipboardList className="w-6 h-6 text-[#079B50] stroke-[1.8]" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-[22px] sm:text-[24px] font-bold leading-[1.24] text-[#102C50]">
                {preparationSection.leftCard.title}
              </h3>
            </div>

            <ul className="mt-6 space-y-4">
              {preparationSection.leftCard.points.map((point) => (
                <li key={point} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#E5F6EE] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="text-[15.5px] leading-[1.62] text-[#354E5D]">{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Right Card: Important Information */}
          <article data-prep-card className="packages-guide-card p-7 sm:p-9 flex flex-col">
            <div className="flex items-center gap-4 pb-6 border-b border-[#D7ECE2]">
              <span className="w-12 h-12 rounded-2xl bg-[#E9F8F2] border border-[#C6E9D7] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6 text-[#159B91] stroke-[1.8]" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-[22px] sm:text-[24px] font-bold leading-[1.24] text-[#102C50]">
                {preparationSection.rightCard.title}
              </h3>
            </div>

            <ul className="mt-6 space-y-4">
              {preparationSection.rightCard.points.map((point) => (
                <li key={point} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#E5F6EE] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="text-[15.5px] leading-[1.62] text-[#354E5D]">{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

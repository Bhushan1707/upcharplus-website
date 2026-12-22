import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG,
  HEALTH_PACKAGES_UI_LABELS_BY_LANG,
} from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { JourneyIcon } from './PackagesIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const CheckupJourneySection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { journeySection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];
  const uiLabels = HEALTH_PACKAGES_UI_LABELS_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-cj-header]');
      const cards = el.querySelectorAll('[data-cj-step]');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.13,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el.querySelector('[data-cj-track]') || el,
              start: 'top 85%',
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
      id="checkup-journey"
      ref={sectionRef}
      aria-labelledby="checkup-journey-heading"
      className="relative py-20 lg:py-26 bg-gradient-to-b from-[#EFF9F4] via-[#F7FCF9] to-[#FFFFFF] overflow-hidden"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header */}
        <div data-cj-header className="text-center max-w-[740px] mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
              {journeySection.eyebrow}
            </span>
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
          </div>

          <h2
            id="checkup-journey-heading"
            className="font-heading text-[clamp(1.95rem,3vw,2.7rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102C50]"
            style={{ textWrap: 'balance' }}
          >
            <span>{journeySection.headingPrefix}</span>
            <span className="text-[#079B50]">{journeySection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#455C6A]">
            {journeySection.description}
          </p>
        </div>

        {/* Four Connected Glass Step Cards */}
        <div data-cj-track className="relative">
          {/* Desktop subtle horizontal green connecting line behind step cards */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[12%] right-[12%] top-[58px] h-[1.5px] bg-gradient-to-r from-[#A5DEC0] via-[#079B50]/45 to-[#A5DEC0]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {journeySection.steps.map((step, index) => (
              <div key={step.id} data-cj-step className="relative flex flex-col">
                <article className="packages-glass-card relative flex-1 p-6 sm:p-7 flex flex-col">
                  {/* Top Row: Step Number + Green Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-[#E9F8F2] border border-[#CBEAD9] flex items-center justify-center shrink-0">
                      <JourneyIcon
                        icon={step.icon}
                        className="w-6 h-6 text-[#079B50] stroke-[1.8]"
                      />
                    </span>
                    <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#159B91] tabular-nums">
                      {uiLabels.stepPrefix} {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-[18.5px] font-semibold leading-[1.3] text-[#102C50]">
                    <span className="text-[#079B50] tabular-nums mr-1.5">{step.stepNumber}</span>
                    <span aria-hidden="true" className="text-[#8AC5A8] mr-1.5">
                      –
                    </span>
                    <span>{step.title}</span>
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.66] text-[#455C6A]">
                    {step.description}
                  </p>
                </article>

                {/* Subtle Green Connecting Arrow between Desktop Cards */}
                {index < journeySection.steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-[22px] top-[46px] z-20 w-7 h-7 rounded-full bg-white border border-[#C6E8D7] shadow-[0_4px_10px_rgba(16,44,80,0.06)] items-center justify-center text-[#079B50]"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-9 text-center text-[13.5px] leading-[1.6] text-[#5B7280] max-w-[680px] mx-auto">
          {journeySection.footnote}
        </p>
      </div>
    </section>
  );
};

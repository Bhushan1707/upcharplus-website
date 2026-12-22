import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  FACILITIES_PAGE_CONTENT_BY_LANG,
  FACILITIES_UI_LABELS_BY_LANG,
} from '../../config/facilitiesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { JourneyStepIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const PatientJourneySection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { journeySection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];
  const uiLabels = FACILITIES_UI_LABELS_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-pj-header]');
      const steps = el.querySelectorAll('[data-pj-step]');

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
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }

      if (steps.length) {
        tl.fromTo(
          steps,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.11,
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
      id="patient-journey"
      aria-labelledby="patient-journey-heading"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F2FAF6] to-[#EAF7F1] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Heading */}
        <div data-pj-header className="text-center max-w-[760px] mx-auto mb-14 lg:mb-16">
          <h2
            id="patient-journey-heading"
            className="font-heading text-[clamp(1.95rem,3.1vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#102A50] text-balance"
          >
            {journeySection.headingPrefix}
            <span className="text-[#079B55]">{journeySection.headingHighlight}</span>
          </h2>
        </div>

        {/* Desktop: 5 Horizontal Glass Cards with Connecting Arrows */}
        <ol className="hidden lg:flex items-stretch gap-2 xl:gap-3">
          {journeySection.steps.map((step, index) => {
            const isLast = index === journeySection.steps.length - 1;
            return (
              <React.Fragment key={step.id}>
                <li
                  data-pj-step
                  className="facilities-glass-card flex-1 p-5 xl:p-6 flex flex-col justify-between min-h-[225px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-[13px] bg-[#E8F8F0] border border-[#C3E9D6] flex items-center justify-center shrink-0">
                        <JourneyStepIcon icon={step.icon} className="w-5 h-5 stroke-[1.9] text-[#079B55]" />
                      </div>
                      <span className="font-heading text-[13px] font-bold tracking-[0.06em] text-[#079B55] tabular-nums">
                        {uiLabels.stepPrefix} {step.stepNumber}
                      </span>
                    </div>

                    <h3 className="font-heading text-[17px] xl:text-[18px] font-extrabold leading-[1.28] text-[#102A50]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] xl:text-[14.5px] leading-[1.58] text-[#496371]">
                      {step.description}
                    </p>
                  </div>
                </li>

                {!isLast && (
                  <li
                    aria-hidden="true"
                    className="flex items-center justify-center shrink-0 px-0.5 text-[#079B55]/75"
                  >
                    <ArrowRight className="w-5 h-5 stroke-[2.2]" />
                  </li>
                )}
              </React.Fragment>
            );
          })}
        </ol>

        {/* Mobile & Tablet: Clean Vertical Timeline */}
        <ol className="lg:hidden relative space-y-5 before:content-[''] before:absolute before:left-[23px] before:top-6 before:bottom-6 before:w-[2px] before:bg-gradient-to-b before:from-[#079B55]/55 before:via-[#159B94]/45 before:to-[#079B55]/25">
          {journeySection.steps.map((step) => (
            <li key={step.id} data-pj-step className="relative pl-14">
              <span
                aria-hidden="true"
                className="absolute left-0 top-5 w-12 h-12 rounded-full bg-white border-2 border-[#079B55] shadow-[0_6px_16px_rgba(7,155,85,0.16)] flex items-center justify-center font-heading text-[13px] font-extrabold text-[#079B55] tabular-nums z-10"
              >
                {step.stepNumber}
              </span>
              <div className="facilities-glass-card p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-[10px] bg-[#E8F8F0] border border-[#C4EAD7] flex items-center justify-center shrink-0">
                    <JourneyStepIcon icon={step.icon} className="w-4.5 h-4.5 stroke-[1.9] text-[#079B55]" />
                  </div>
                  <h3 className="font-heading text-[17.5px] font-extrabold leading-[1.25] text-[#102A50]">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[#496371]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

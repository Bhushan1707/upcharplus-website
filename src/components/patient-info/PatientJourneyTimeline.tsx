import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  patientPageMotion,
  type PatientInfoLocaleContent,
} from '../../config/patientInformationData';
import { RevealOnScroll, prefersReducedMotion } from '../motion/MotionPrimitives';
import { JourneyIcon } from './PatientInfoIcons';

gsap.registerPlugin(ScrollTrigger);

interface PatientJourneyTimelineProps {
  content: PatientInfoLocaleContent['journeySection'];
}

export const PatientJourneyTimeline: React.FC<PatientJourneyTimelineProps> = ({ content }) => {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const line = el.querySelector('[data-journey-line]');
      const nodes = el.querySelectorAll('[data-journey-step]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: patientPageMotion.scroll.revealStart,
          once: true,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: patientPageMotion.easing.standard,
            clearProps: 'transform',
          },
          0
        );
      }

      if (nodes.length) {
        tl.fromTo(
          nodes,
          { opacity: 0, y: 18, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: patientPageMotion.duration.timeline,
            stagger: patientPageMotion.stagger.timeline,
            ease: patientPageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.1
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="during-your-visit"
      className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#F4FBF8]/60 via-[#EAF7F1]/75 to-[#F4FBF8]/50"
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
              <p className="mt-2 text-[15px] leading-[1.6] text-[#536477]">{content.subtitle}</p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Five-step horizontal timeline (converts cleanly to vertical timeline on mobile) */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Desktop dotted connecting line */}
          <div
            data-journey-line
            aria-hidden="true"
            className="hidden md:block absolute top-[38px] left-[10%] right-[10%] border-t-2 border-dashed border-[#8DD3B1]"
          />

          {/* Mobile vertical dotted connecting line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[35px] top-[36px] bottom-[36px] border-l-2 border-dashed border-[#8DD3B1]"
          />

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-7 md:gap-5">
            {content.steps.map((step) => (
              <li
                key={step.id}
                data-journey-step
                className="flex md:flex-col items-start md:items-center md:text-center gap-4 md:gap-0"
              >
                {/* Pale mint circular icon container */}
                <div className="relative shrink-0 w-[72px] h-[72px] md:w-[76px] md:h-[76px] rounded-full bg-gradient-to-br from-[#FFFFFF] to-[#E4F7EE] border border-[#C6ECDA] shadow-[0_10px_26px_rgba(0,130,85,0.08)] flex items-center justify-center text-[#00984F]">
                  <JourneyIcon name={step.icon} className="w-7 h-7" />
                  <span className="sr-only">Step {step.stepNumber}:</span>
                </div>

                <div className="pt-1 md:pt-5 md:px-2">
                  <h3 className="text-[17px] font-bold text-[#102B50] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.58] text-[#536477] max-w-[230px] md:mx-auto">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Required supporting note */}
        <RevealOnScroll y={12} delay={0.2}>
          <p className="mt-10 text-center text-[13.5px] leading-[1.6] text-[#607382] max-w-[740px] mx-auto">
            {content.note}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
};

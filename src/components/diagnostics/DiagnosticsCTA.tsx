import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticsLocaleContent,
} from '../../config/diagnosticsData';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface DiagnosticsCTAProps {
  content: DiagnosticsLocaleContent['cta'];
  onContactUs: () => void;
}

export const DiagnosticsCTA: React.FC<DiagnosticsCTAProps> = ({
  content,
  onContactUs,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const card = el.querySelector('[data-dcta-card]');
      const headingLine = el.querySelector('[data-dcta-heading-line]');
      const subtitle = el.querySelector('[data-dcta-subtitle]');
      const buttons = el.querySelectorAll('[data-dcta-btn]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: diagnosticMotion.scroll.revealStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (card) {
        tl.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.card,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (headingLine) {
        tl.fromTo(
          headingLine,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: diagnosticMotion.duration.heading,
            ease: diagnosticMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.paragraph,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }

      if (buttons.length) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.34
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="diagnostics-cta-heading"
      className="relative pt-4 pb-12 lg:pt-6 lg:pb-16 bg-gradient-to-b from-[#EEF9F4] to-[#E9F6F0] overflow-x-clip"
    >
      <div className="upchar-container">
        <div
          data-dcta-card
          className="relative rounded-[26px] overflow-hidden bg-gradient-to-r from-[#04343B] via-[#043F45] to-[#054A4D] shadow-[0_20px_48px_rgba(4,50,56,0.2)] border border-[#0D6B65]/40 px-7 sm:px-10 lg:px-12 py-9 sm:py-11"
        >
          {/* Subtle organic green accent curves matching brand identity */}
          <svg
            viewBox="0 0 640 220"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30"
          >
            <path
              d="M640 0 V220 H180 C285 160, 415 70, 640 0 Z"
              fill="#008477"
              fillOpacity="0.4"
            />
            <path
              d="M640 55 V220 H340 C435 170, 535 110, 640 55 Z"
              fill="#009747"
              fillOpacity="0.35"
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
            <div className="max-w-[620px]">
              <h2
                id="diagnostics-cta-heading"
                className="font-heading text-[clamp(1.85rem,2.9vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.025em] text-white"
              >
                <span className="heading-mask">
                  <span
                    data-dcta-heading-line
                    className="heading-line inline-flex flex-wrap items-center gap-x-2"
                  >
                    <span>{content.headingPrefix}</span>
                    <span className="text-[#2CD47B]">{content.headingHighlight}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="inline-block w-6 h-6 sm:w-7 sm:h-7 ml-0.5 text-[#FF4935] shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 20.5C12 20.5 4 15.3 4 9.5C4 6.6 6.2 4.5 8.9 4.5C10.4 4.5 11.4 5.3 12 6.2C12.6 5.3 13.6 4.5 15.1 4.5C17.8 4.5 20 6.6 20 9.5C20 15.3 12 20.5 12 20.5Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </h2>

              <p
                data-dcta-subtitle
                className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.6] text-[#D7EEEA]"
              >
                {content.subtitle}
              </p>

              <p className="mt-2 text-[12.5px] leading-[1.5] text-[#9EC7C2]">
                {content.availabilityFootnote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                data-dcta-btn
                onClick={onContactUs}
                className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/8 hover:bg-white/16 text-white px-5 sm:px-6 py-3.5 text-[14.5px] font-semibold transition-colors duration-250 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-4 h-4 stroke-[2] text-[#6AEAA5]" aria-hidden="true" />
                <span>{content.secondaryButton}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

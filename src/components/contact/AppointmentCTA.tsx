import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import {
  contactConfig,
  normalizeDialableNumber,
  type ContactLocaleContent,
} from '../../config/contactConfig';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { CalendarPlusBannerIcon } from './ContactIcons';

gsap.registerPlugin(ScrollTrigger);

interface AppointmentCTAProps {
  content: ContactLocaleContent['finalCta'];
  onCallReceptionFallback: () => void;
}

export const AppointmentCTA: React.FC<AppointmentCTAProps> = ({
  content,
  onCallReceptionFallback,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialablePhone = normalizeDialableNumber(contactConfig.phone);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const card = el.querySelector('[data-ccta-card]');
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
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
      ref={sectionRef}
      aria-labelledby="contact-final-cta-heading"
      className="relative py-8 lg:py-12 bg-gradient-to-b from-[#F1FAF5] to-[#E9F6F0]"
    >
      <div className="upchar-container">
        <div
          data-ccta-card
          className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#065446] via-[#046E4E] to-[#067E53] px-6 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-11 shadow-[0_22px_52px_rgba(4,69,58,0.24)] border border-white/15"
        >
          {/* Subtle Decorative Organic Waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 w-80 h-80 rounded-full bg-[#19B56B]/22 blur-3xl"
          />
          <svg
            viewBox="0 0 640 240"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30"
            aria-hidden="true"
          >
            <path
              d="M190 240 C250 140, 360 72, 515 24 C568 10, 610 4, 640 0 L640 240 Z"
              fill="#0BA85C"
              fillOpacity="0.45"
            />
            <path
              d="M340 240 C395 170, 485 118, 640 78 L640 240 Z"
              fill="#033F3A"
              fillOpacity="0.5"
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
            {/* Left Icon + Divider + Heading & Description */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-6">
              <span className="w-16 h-16 rounded-2xl bg-white/10 border border-white/18 flex items-center justify-center text-white shrink-0">
                <CalendarPlusBannerIcon className="w-10 h-10" />
              </span>

              <div
                aria-hidden="true"
                className="hidden sm:block w-px h-20 bg-white/22 shrink-0"
              />

              <div>
                <h2
                  id="contact-final-cta-heading"
                  className="font-heading text-[clamp(1.5rem,2.3vw,2.1rem)] font-bold leading-[1.18] tracking-[-0.022em] text-white"
                >
                  <span className="block">{content.headingLine1}</span>
                  <span className="block">
                    <span>{content.headingLine2Prefix}</span>
                    <span className="text-[#8DF2BE]">{content.headingLine2Highlight}</span>
                  </span>
                </h2>
                <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#D7F0E7] max-w-[515px]">
                  {content.description}
                </p>
              </div>
            </div>

            {/* Right Dual Stacked Buttons Matching Reference */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:min-w-[225px]">
              {dialablePhone ? (
                <a
                  href={`tel:${dialablePhone}`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/8 hover:bg-white/16 text-white px-7 py-3.5 text-[14.5px] font-semibold transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                  <span>{content.callCta}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onCallReceptionFallback}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/8 hover:bg-white/16 text-white px-7 py-3.5 text-[14.5px] font-semibold transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                  <span>{content.callCta}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

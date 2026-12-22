import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Phone } from 'lucide-react';
import {
  ABOUT_IMAGES,
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
} from '../../config/aboutContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface AppointmentCTAProps {
  content: AboutLocaleContent['cta'];
  onBookAppointment?: () => void;
  onContactUs: () => void;
}

export const AppointmentCTA: React.FC<AppointmentCTAProps> = ({
  content,
  onBookAppointment,
  onContactUs,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const card = el.querySelector('[data-cta-card]');
      const headingLine = el.querySelector('[data-cta-heading-line]');
      const subtitle = el.querySelector('[data-cta-subtitle]');
      const buttons = el.querySelectorAll('[data-cta-btn]');
      const imgInner = el.querySelector('[data-cta-img-inner]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: ABOUT_MOTION_CONFIG.scrollTrigger.start,
          once: true,
        },
      });

      if (card) {
        tl.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: ABOUT_MOTION_CONFIG.cardDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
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
            duration: ABOUT_MOTION_CONFIG.headingDuration,
            ease: ABOUT_MOTION_CONFIG.headingEase,
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: ABOUT_MOTION_CONFIG.textDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.3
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
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.4
        );
      }

      if (imgInner) {
        tl.fromTo(
          imgInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.15,
            ease: ABOUT_MOTION_CONFIG.imageEase,
            clearProps: 'transform',
          },
          0.18
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-cta-heading"
      className="relative pt-8 pb-12 lg:pt-10 lg:pb-16 bg-gradient-to-b from-[#F6FCF9] via-[#EFF9F4] to-[#E9F6F0] overflow-x-clip"
    >
      <div className="upchar-container">
        <div
          data-cta-card
          className="relative rounded-[28px] overflow-hidden bg-[#04474B] shadow-[0_22px_50px_rgba(4,59,64,0.18)] border border-[#0B6660]/40"
        >
          {/* Subtle decorative organic glow confined to left half so seam is seamless */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[56%] bg-[radial-gradient(ellipse_at_18%_85%,rgba(0,151,71,0.22)_0%,transparent_72%)] z-0"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Dark Teal Content Column (~55% -> 7 cols) */}
            <div className="lg:col-span-7 px-7 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14 flex flex-col justify-center">
              <h2
                id="about-cta-heading"
                className="font-heading text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.025em] text-white"
              >
                <span className="heading-mask">
                  <span
                    data-cta-heading-line
                    className="heading-line inline-flex flex-wrap items-center gap-x-2"
                  >
                    <span>{content.headingPrefix}</span>
                    <span className="text-[#2CD47B]">{content.headingHighlight}</span>
                    {/* Subtle Brand Red Heart Accent */}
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
                data-cta-subtitle
                className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#D7EEEA] max-w-[500px]"
              >
                {content.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {onBookAppointment && (
                  <button
                    type="button"
                    data-cta-btn
                    onClick={onBookAppointment}
                    className="btn-primary-green inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 text-[14.5px] font-semibold cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                    <span>{content.primaryButton}</span>
                    <ArrowRight className="btn-arrow w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  data-cta-btn
                  onClick={onContactUs}
                  className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/8 hover:bg-white/16 text-white px-6 sm:px-7 py-3.5 text-[14.5px] font-semibold transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Phone className="w-4 h-4 stroke-[2] text-[#6AEAA5]" aria-hidden="true" />
                  <span>{content.secondaryButton}</span>
                </button>
              </div>
            </div>

            {/* Right Clinical Stethoscope & Clipboard Photo (~45% -> 5 cols) */}
            <div className="lg:col-span-5 relative min-h-[210px] sm:min-h-[240px] lg:min-h-full overflow-hidden">
              {/* Curved organic teal transition overlay seamlessly matching left panel */}
              <svg
                viewBox="0 0 150 320"
                preserveAspectRatio="none"
                className="pointer-events-none hidden lg:block absolute -left-[2px] -top-[2px] h-[calc(100%+4px)] w-[118px] xl:w-[138px] z-20"
                aria-hidden="true"
              >
                <path
                  d="M0 0 H142 C82 78, 50 168, 86 254 C96 280, 110 302, 130 320 H0 Z"
                  fill="#0B7B69"
                  fillOpacity="0.46"
                />
                <path
                  d="M0 0 H110 C56 78, 24 170, 58 260 C68 286, 82 306, 98 320 H0 Z"
                  fill="#04474B"
                />
              </svg>

              {/* Soft curved teal edge at top on mobile/tablet */}
              <svg
                viewBox="0 0 400 40"
                preserveAspectRatio="none"
                className="pointer-events-none lg:hidden absolute top-0 left-0 right-0 w-full h-7 z-20"
                aria-hidden="true"
              >
                <path
                  d="M0 0 H400 V14 C280 42, 120 42, 0 14 Z"
                  fill="#054E51"
                />
              </svg>

              <div data-cta-img-inner className="w-full h-full min-h-[210px] sm:min-h-[240px] lg:min-h-full">
                <ClinicImage
                  src={ABOUT_IMAGES.ctaStethoscope}
                  alt={content.imageAlt}
                  className="w-full h-full object-cover"
                  objectPosition="center 55%"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

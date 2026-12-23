import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ABOUT_IMAGES,
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
} from '../../config/aboutContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface WhoWeAreProps {
  content: AboutLocaleContent['whoWeAre'];
}

export const WhoWeAre: React.FC<WhoWeAreProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealMask = el.querySelector('[data-who-img-reveal]');
      const imgInner = el.querySelector('[data-who-img-inner]');
      const eyebrow = el.querySelector('[data-who-eyebrow]');
      const headingLines = el.querySelectorAll('[data-who-heading-line]');
      const tagline = el.querySelector('[data-who-tagline]');
      const paragraphs = el.querySelectorAll('[data-who-paragraph]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: ABOUT_MOTION_CONFIG.scrollTrigger.start,
          once: true,
        },
      });

      if (revealMask) {
        tl.fromTo(
          revealMask,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: ABOUT_MOTION_CONFIG.imageDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'clipPath',
          },
          0
        );
      }

      if (imgInner) {
        tl.fromTo(
          imgInner,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.25,
            ease: ABOUT_MOTION_CONFIG.imageEase,
            clearProps: 'transform',
          },
          0
        );
      }

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: ABOUT_MOTION_CONFIG.standardEase, clearProps: 'transform,opacity' },
          0.1
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 106, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: ABOUT_MOTION_CONFIG.headingDuration,
            stagger: 0.1,
            ease: ABOUT_MOTION_CONFIG.headingEase,
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }

      if (tagline) {
        tl.fromTo(
          tagline,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: ABOUT_MOTION_CONFIG.standardEase, clearProps: 'transform,opacity' },
          0.34
        );
      }

      if (paragraphs.length) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: ABOUT_MOTION_CONFIG.textDuration,
            stagger: 0.08,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.4
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-we-are-heading"
      className="relative py-14 lg:py-20 bg-white overflow-x-clip"
    >
      {/* Subtle decorative pale mint healthcare cross in upper-right background */}
      <svg
        viewBox="0 0 110 110"
        fill="none"
        className="pointer-events-none hidden lg:block absolute right-10 xl:right-16 top-14 w-24 h-24 text-[#D8F3E6] z-0"
        aria-hidden="true"
      >
        <path
          d="M38 8 H72 V38 H102 V72 H72 V102 H38 V72 H8 V38 H38 Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
      </svg>

      {/* Soft subtle mint wave along lower-right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(ellipse_at_bottom_right,rgba(232,246,239,0.75)_0%,transparent_72%)] z-0"
      />

      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Consultation Room Photograph (~43% -> 5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Soft pale mint organic backing shape */}
            <div
              aria-hidden="true"
              className="absolute -left-3 -bottom-3 right-5 top-5 rounded-[30px] bg-gradient-to-br from-[#DDF4E8] to-[#ECF9F3] border border-[#CBEAD9]/70"
            />
            <div data-who-img-reveal className="relative z-10">
              <div className="rounded-[26px] overflow-hidden shadow-[0_18px_42px_rgba(9,37,74,0.08)] border border-white/90 bg-[#EBF7F2] aspect-[4/3]">
                <div data-who-img-inner className="w-full h-full">
                  <ClinicImage
                    src={ABOUT_IMAGES.consultationRoom}
                    alt={content.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.025]"
                    objectPosition="center center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Content (~57% -> 7 cols) */}
          <div className="lg:col-span-7 lg:pl-2">
            <div
              data-who-eyebrow
              className="inline-flex items-center gap-3 mb-3"
            >
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#009747]">
                {content.eyebrow}
              </span>
              <span className="w-12 h-[2px] rounded-full bg-[#BCE5D1]" aria-hidden="true" />
            </div>

            <h2
              id="who-we-are-heading"
              className="font-heading text-[clamp(1.85rem,2.9vw,2.55rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-who-heading-line className="heading-line">
                  {content.headingPrefix}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-who-heading-line className="heading-line text-[#009747]">
                  {content.headingHighlight}
                </span>
              </span>
            </h2>

            <p
              data-who-tagline
              className="mt-2.5 text-[15px] font-semibold text-[#008C45] tracking-[-0.01em]"
            >
              {content.tagline}
            </p>

            <div className="mt-5 space-y-3.5 text-[15.5px] lg:text-[16px] leading-[1.7] text-[#405765]">
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx} data-who-paragraph>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

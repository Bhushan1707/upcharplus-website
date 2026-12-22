import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartHandshake, ShieldCheck, Sprout, Users } from 'lucide-react';
import {
  ABOUT_IMAGES,
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
  type CoreValueItem,
} from '../../config/aboutContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface CoreValuesProps {
  content: AboutLocaleContent['coreValues'];
}

function ValueIcon({ icon }: { icon: CoreValueItem['icon'] }) {
  const iconClass = 'w-5 h-5 stroke-[1.9] text-[#009747]';
  switch (icon) {
    case 'care':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'integrity':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'reliability':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'awareness':
      return <Sprout className={iconClass} aria-hidden="true" />;
  }
}

export const CoreValues: React.FC<CoreValuesProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-values-heading-line]');
      const subtitle = el.querySelector('[data-values-subtitle]');
      const rows = el.querySelectorAll('[data-value-row]');
      const scrollWrap = el.querySelector('[data-values-scroll-wrap]');
      const revealMask = el.querySelector('[data-values-reveal-mask]');
      const imgInner = el.querySelector('[data-values-img-inner]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: ABOUT_MOTION_CONFIG.scrollTrigger.start,
          once: true,
        },
      });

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
          0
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
          0.16
        );
      }

      if (rows.length) {
        tl.fromTo(
          rows,
          { opacity: 0, x: -22 },
          {
            opacity: 1,
            x: 0,
            duration: ABOUT_MOTION_CONFIG.featureDuration,
            stagger: ABOUT_MOTION_CONFIG.stagger,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.24
        );
      }

      if (revealMask) {
        tl.fromTo(
          revealMask,
          { clipPath: 'inset(0 0 0 100%)' },
          {
            clipPath: 'inset(0 0 0 0%)',
            duration: ABOUT_MOTION_CONFIG.imageDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'clipPath',
          },
          0.18
        );
      }

      if (imgInner) {
        tl.fromTo(
          imgInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.25,
            ease: ABOUT_MOTION_CONFIG.imageEase,
            clearProps: 'transform',
          },
          0.18
        );
      }

      // Subtle scroll-linked rotation & lift on desktop only (independent outer wrapper)
      if (scrollWrap && window.matchMedia('(min-width: 1024px)').matches) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.95, rotation: 2.5, y: 18 },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'center 52%',
              scrub: 0.8,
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
      aria-labelledby="core-values-heading"
      className="relative py-14 lg:py-20 bg-white overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column (~55% -> 7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <h2
                id="core-values-heading"
                className="font-heading text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
              >
                <span className="heading-mask">
                  <span data-values-heading-line className="heading-line">
                    <span>{content.headingPrefix}</span>
                    <span className="text-[#009747]">{content.headingHighlight}</span>
                  </span>
                </span>
              </h2>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[2px] w-16 rounded-full bg-gradient-to-r from-[#A5DEC1] to-transparent"
              />
            </div>

            <p
              data-values-subtitle
              className="mt-2.5 text-[15px] lg:text-[15.5px] leading-[1.6] text-[#4C6371]"
            >
              {content.subtitle}
            </p>

            {/* 4 Compact Horizontal Glass Value Rows */}
            <div className="mt-6 space-y-3.5">
              {content.items.map((item) => (
                <article
                  key={item.id}
                  data-value-row
                  className="group flex items-start sm:items-center gap-4 rounded-[16px] px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#F2FAF6] via-[#F7FCFA] to-[#FFFFFF] border border-[#D8EEE3] shadow-[0_6px_20px_rgba(0,110,76,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#AEE2C8] hover:shadow-[0_12px_28px_rgba(0,110,76,0.08)]"
                >
                  <div className="w-11 h-11 rounded-[12px] bg-white border border-[#D4EFE2] shadow-[0_4px_12px_rgba(0,151,71,0.07)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <ValueIcon icon={item.icon} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-[#09254A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4B6371]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Compassionate Hands Photograph (~45% -> 5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Layer 1: Scroll-transform wrapper (independent from clip reveal & mask) */}
            <div data-values-scroll-wrap className="relative">
              {/* Soft pale mint organic curve peeking behind the photo */}
              <div
                aria-hidden="true"
                className="about-values-photo-mask absolute -left-3.5 -bottom-3.5 right-3 top-3 bg-gradient-to-br from-[#C8EEDB] via-[#DCF5E8] to-[#ECF9F2] border border-[#BBE7D1]/70"
              />
              {/* Layer 2: Reveal-mask wrapper */}
              <div data-values-reveal-mask className="relative z-10">
                {/* Layer 3: Permanent organic mask */}
                <div className="about-values-photo-mask aspect-[4/3.35] shadow-[0_20px_46px_rgba(9,37,74,0.1)] border border-white/90 bg-[#EBF7F2]">
                  {/* Layer 4: Inner photograph */}
                  <div data-values-img-inner className="w-full h-full">
                    <ClinicImage
                      src={ABOUT_IMAGES.compassionateHands}
                      alt={content.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.025]"
                      objectPosition="center 62%"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

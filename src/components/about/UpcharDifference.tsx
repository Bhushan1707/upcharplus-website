import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, HeartHandshake, Settings, Users } from 'lucide-react';
import {
  ABOUT_IMAGES,
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
  type DifferenceFeatureItem,
} from '../../config/aboutContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface UpcharDifferenceProps {
  content: AboutLocaleContent['difference'];
}

function DifferenceIcon({ icon }: { icon: DifferenceFeatureItem['icon'] }) {
  const iconClass = 'w-5 h-5 stroke-[1.9] text-[#009747]';
  switch (icon) {
    case 'roof':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'organized':
      return <Settings className={iconClass} aria-hidden="true" />;
    case 'integrated':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'families':
      return <Users className={iconClass} aria-hidden="true" />;
  }
}

export const UpcharDifference: React.FC<UpcharDifferenceProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scrollWrap = el.querySelector('[data-diff-scroll-wrap]');
      const revealMask = el.querySelector('[data-diff-reveal-mask]');
      const imgInner = el.querySelector('[data-diff-img-inner]');
      const headingLine = el.querySelector('[data-diff-heading-line]');
      const subtitle = el.querySelector('[data-diff-subtitle]');
      const items = el.querySelectorAll('[data-diff-item]');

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
            duration: ABOUT_MOTION_CONFIG.textDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: ABOUT_MOTION_CONFIG.featureDuration,
            stagger: ABOUT_MOTION_CONFIG.stagger,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.32
        );
      }

      // Subtle scroll-linked rotation & scale settle on desktop
      if (scrollWrap && window.matchMedia('(min-width: 1024px)').matches) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.96, rotation: -2.2, y: 18 },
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
      aria-labelledby="upchar-difference-heading"
      className="relative py-14 lg:py-20 bg-gradient-to-b from-white via-[#FAFDFC] to-[#F6FCF9] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Clinic Corridor Photograph (~44% -> 5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Layer 1: Scroll-transform wrapper */}
            <div data-diff-scroll-wrap className="relative">
              {/* Pale mint offset backing shape */}
              <div
                aria-hidden="true"
                className="absolute -left-3 -bottom-3 right-5 top-5 rounded-[30px] bg-gradient-to-br from-[#D6F2E4] to-[#EBF9F2] border border-[#C6EAD7]/70"
              />
              {/* Layer 2: Reveal-mask wrapper */}
              <div data-diff-reveal-mask className="relative z-10">
                {/* Layer 3: Permanent rounded frame */}
                <div className="rounded-[26px] overflow-hidden shadow-[0_18px_42px_rgba(9,37,74,0.085)] border border-white/90 bg-[#EBF7F2] aspect-[4/3.15]">
                  {/* Layer 4: Inner photograph */}
                  <div data-diff-img-inner className="w-full h-full">
                    <ClinicImage
                      src={ABOUT_IMAGES.clinicCorridor}
                      alt={content.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.025]"
                      objectPosition="center center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Feature List (~56% -> 7 cols) */}
          <div className="lg:col-span-7 lg:pl-2">
            <h2
              id="upchar-difference-heading"
              className="font-heading text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-diff-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h2>

            <p
              data-diff-subtitle
              className="mt-2.5 text-[15px] lg:text-[15.5px] leading-[1.6] text-[#4C6371]"
            >
              {content.subtitle}
            </p>

            {/* 4 Vertical Feature Rows with Thin Horizontal Dividers */}
            <div className="mt-6 divide-y divide-[#DFEEE7] border-t border-b border-[#DFEEE7]/70">
              {content.items.map((item) => (
                <div
                  key={item.id}
                  data-diff-item
                  className="group flex items-start sm:items-center gap-4 py-4 transition-colors duration-250 hover:bg-[#F3FBF7]/65 rounded-xl px-2 -mx-2"
                >
                  <div className="w-11 h-11 rounded-[12px] bg-[#ECF8F2] border border-[#D2EDE0] shadow-[0_3px_10px_rgba(0,151,71,0.06)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <DifferenceIcon icon={item.icon} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-[#09254A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] leading-[1.55] text-[#4A6270]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

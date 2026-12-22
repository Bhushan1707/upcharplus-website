import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Microscope, ShieldCheck, Users } from 'lucide-react';
import {
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
  type FocusAreaItem,
} from '../../config/aboutContent';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

function renderFocusIcon(icon: FocusAreaItem['icon']) {
  const cls = 'w-7 h-7 text-[#009747] stroke-[1.75]';
  switch (icon) {
    case 'patient':
      return <Users className={cls} aria-hidden="true" />;
    case 'diagnostic':
      return <Microscope className={cls} aria-hidden="true" />;
    case 'safety':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'preventive':
      return <Leaf className={cls} aria-hidden="true" />;
  }
}

interface FocusAreasProps {
  content: AboutLocaleContent['focusAreas'];
}

export const FocusAreas: React.FC<FocusAreasProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-focus-heading-line]');
      const subtitle = el.querySelector('[data-focus-subtitle]');
      const strip = el.querySelector('[data-focus-strip]');
      const items = el.querySelectorAll('[data-focus-item]');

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
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (strip) {
        tl.fromTo(
          strip,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: ABOUT_MOTION_CONFIG.featureDuration,
            stagger: 0.09,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.32
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="focus-areas-heading"
      className="relative py-10 lg:py-14 bg-white overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Heading with Short Flanking Green Lines */}
        <div className="text-center max-w-[740px] mx-auto mb-8 lg:mb-9">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden sm:block w-14 lg:w-20 h-[1.5px] rounded-full bg-gradient-to-r from-transparent to-[#7ACBA1]"
            />
            <h2
              id="focus-areas-heading"
              className="font-heading text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-focus-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block w-14 lg:w-20 h-[1.5px] rounded-full bg-gradient-to-l from-transparent to-[#7ACBA1]"
            />
          </div>

          <p
            data-focus-subtitle
            className="mt-2.5 text-[15px] lg:text-[16px] leading-[1.6] text-[#455C6B]"
          >
            {content.subtitle}
          </p>
        </div>

        {/* Single Horizontal Frosted Glass Strip (4 columns desktop, 2x2 mobile) */}
        <div
          data-focus-strip
          className="rounded-[22px] bg-gradient-to-r from-[#F3FBF7]/95 via-[#EAF7F1]/85 to-[#F3FBF7]/95 backdrop-blur-md border border-[#D8EEE3] shadow-[0_12px_32px_rgba(9,37,74,0.05),inset_0_1px_0_rgba(255,255,255,0.92)] px-4 py-6 sm:px-6 sm:py-7 lg:px-4 lg:py-7"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 lg:gap-0">
            {content.items.map((item, idx) => (
              <div
                key={item.id}
                data-focus-item
                className="relative flex flex-col items-center text-center px-3 sm:px-5 lg:px-6"
              >
                {/* Thin vertical separator on desktop */}
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#C6E4D6] to-transparent"
                  />
                )}
                <div className="w-12 h-12 rounded-xl bg-white/88 border border-[#D4EFE2] shadow-[0_4px_12px_rgba(0,151,71,0.07)] flex items-center justify-center mb-3 transition-colors duration-250 hover:bg-[#E8F8F0]">
                  {renderFocusIcon(item.icon)}
                </div>
                <h3 className="font-heading text-[16px] lg:text-[17.5px] font-bold text-[#09254A] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] lg:text-[14px] leading-[1.5] text-[#4B6372] max-w-[220px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

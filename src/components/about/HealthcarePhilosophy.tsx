import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Ear,
  Pill,
  Search,
} from 'lucide-react';
import {
  ABOUT_MOTION_CONFIG,
  type AboutLocaleContent,
  type PhilosophyStepItem,
} from '../../config/aboutContent';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

function renderStepIcon(icon: PhilosophyStepItem['icon']) {
  const cls = 'w-7 h-7 text-[#009747] stroke-[1.75]';
  switch (icon) {
    case 'listen':
      return <Ear className={cls} aria-hidden="true" />;
    case 'evaluate':
      return <ClipboardList className={cls} aria-hidden="true" />;
    case 'diagnose':
      return <Search className={cls} aria-hidden="true" />;
    case 'treat':
      return <Pill className={cls} aria-hidden="true" />;
    case 'followup':
      return <CalendarCheck className={cls} aria-hidden="true" />;
  }
}

interface HealthcarePhilosophyProps {
  content: AboutLocaleContent['philosophy'];
}

export const HealthcarePhilosophy: React.FC<HealthcarePhilosophyProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-phil-heading-line]');
      const subtitle = el.querySelector('[data-phil-subtitle]');
      const stepCards = Array.from(el.querySelectorAll<HTMLElement>('[data-phil-step]'));
      const connectors = Array.from(el.querySelectorAll<HTMLElement>('[data-phil-connector]'));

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
            duration: 0.55,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }

      // Connected sequential 5-step healthcare journey reveal
      stepCards.forEach((card, idx) => {
        const cardTime = 0.28 + idx * 0.16;
        tl.fromTo(
          card,
          { opacity: 0, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          cardTime
        );

        const connector = connectors[idx];
        if (connector) {
          tl.fromTo(
            connector,
            { opacity: 0, x: -8, scale: 0.75 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.28,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            cardTime + 0.11
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#FFFFFF] via-[#F3FAF7] to-[#FFFFFF] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Heading with Short Flanking Green Lines */}
        <div className="text-center max-w-[760px] mx-auto mb-9 lg:mb-11">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden sm:block w-14 lg:w-20 h-[1.5px] rounded-full bg-gradient-to-r from-transparent to-[#7ACBA1]"
            />
            <h2
              id="philosophy-heading"
              className="font-heading text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-phil-heading-line className="heading-line">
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
            data-phil-subtitle
            className="mt-3 text-[15px] lg:text-[16px] leading-[1.6] text-[#455C6B]"
          >
            {content.subtitle}
          </p>
        </div>

        {/* 5-Step Connected Healthcare Journey: Horizontal on Desktop, Vertical Timeline on Mobile */}
        <ol className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-0">
          {content.steps.map((step, idx) => (
            <React.Fragment key={step.number}>
              <li
                data-phil-step
                className="flex-1 flex flex-col"
              >
                <article className="about-glass-card h-full rounded-[20px] px-4 py-6 lg:px-4 lg:py-6 flex flex-col items-center text-center">
                  {/* Glass Icon Tile */}
                  <div className="w-14 h-14 rounded-2xl bg-white/92 border border-[#D4EFE2] shadow-[0_8px_18px_rgba(0,151,71,0.08)] flex items-center justify-center mb-4">
                    {renderStepIcon(step.icon)}
                  </div>

                  {/* Step Number + Title Green Badge matching reference */}
                  <h3 className="inline-flex items-center justify-center rounded-full bg-[#009747] text-white px-4 py-1 text-[13.5px] font-semibold tracking-[-0.01em] shadow-[0_4px_12px_rgba(0,151,71,0.22)]">
                    <span>{step.number}.</span>
                    <span className="ml-1">{step.label}</span>
                  </h3>

                  {/* Concise Description */}
                  <p className="mt-3.5 text-[13.5px] lg:text-[14px] leading-[1.56] text-[#455C6B]">
                    {step.description}
                  </p>
                </article>
              </li>

              {/* Connecting Arrow Between Steps */}
              {idx < content.steps.length - 1 && (
                <li
                  aria-hidden="true"
                  data-phil-connector
                  className="flex items-center justify-center shrink-0 py-0.5 lg:py-0 lg:px-2.5 xl:px-3"
                >
                  <span className="hidden lg:flex w-7 h-7 rounded-full bg-[#E9F7F0] border border-[#C8E9D8] text-[#009747] items-center justify-center">
                    <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                  </span>
                  <span className="flex lg:hidden w-7 h-7 rounded-full bg-[#E9F7F0] border border-[#C8E9D8] text-[#009747] items-center justify-center">
                    <ArrowDown className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
};

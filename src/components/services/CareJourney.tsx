import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  SERVICES_IMAGES,
  servicePageMotion,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ClinicImage } from '../MedicalVisuals';
import { CareJourneyIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface CareJourneyProps {
  content: ServicesLocaleContent['journey'];
}

export const CareJourney: React.FC<CareJourneyProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-cj-heading-line]');
      const subtitle = el.querySelector('[data-cj-subtitle]');
      const photoMask = el.querySelector('[data-cj-photo-mask]');
      const photoInner = el.querySelector('[data-cj-photo-inner]');
      const stepCards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-cj-step]'));
      const connectors = gsap.utils.toArray<HTMLElement>(
        el.querySelectorAll('[data-cj-connector]')
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: servicePageMotion.scroll.revealStart,
          once: true,
        },
      });

      if (photoMask) {
        tl.fromTo(
          photoMask,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.0,
            ease: servicePageMotion.easing.standard,
            clearProps: 'clipPath',
          },
          0
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.15,
            ease: servicePageMotion.easing.image,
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
            duration: servicePageMotion.duration.heading,
            ease: servicePageMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      // Sequential connected journey: Card 1 -> Arrow 1 -> Card 2 -> Arrow 2 -> Card 3 -> Arrow 3 -> Card 4
      stepCards.forEach((card, idx) => {
        const cardTime = 0.28 + idx * 0.2;
        tl.fromTo(
          card,
          { opacity: 0, y: 25, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          cardTime
        );

        const connector = connectors[idx];
        if (connector) {
          tl.fromTo(
            connector,
            { opacity: 0, scale: 0.6 },
            {
              opacity: 1,
              scale: 1,
              duration: servicePageMotion.duration.connector,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            cardTime + 0.14
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="care-journey-heading"
      className="relative py-14 lg:py-18 bg-gradient-to-b from-[#F5FCF9] via-[#EEF9F4] to-[#F5FCF9] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto mb-10 lg:mb-12">
          <h2
            id="care-journey-heading"
            className="font-heading text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-cj-heading-line className="heading-line">
                <span>{content.headingPrefix}</span>
                <span className="text-[#009747]">{content.headingHighlight}</span>
              </span>
            </span>
          </h2>
          <p
            data-cj-subtitle
            className="mt-2.5 text-[15px] lg:text-[15.5px] leading-[1.6] text-[#4C6472] text-balance"
          >
            {content.subtitle}
          </p>
        </div>

        {/* Left Reception Photo (~30%) + Right 4-Step Connected Journey (~70%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left Reception Photograph (4 cols on lg) */}
          <div className="lg:col-span-4 relative">
            <div
              aria-hidden="true"
              className="absolute -left-2.5 -bottom-2.5 right-3 top-3 rounded-tl-[64px] rounded-tr-[24px] rounded-br-[56px] rounded-bl-[24px] bg-gradient-to-br from-[#CBEFDE] to-[#E6F7EF] border border-[#BFE6D3]/70"
            />
            <div data-cj-photo-mask className="relative z-10">
              <div className="rounded-tl-[60px] rounded-tr-[22px] rounded-br-[52px] rounded-bl-[22px] overflow-hidden border-[2px] border-white shadow-[0_18px_40px_rgba(9,37,74,0.09)] bg-[#E7F6EE] aspect-[4/3] lg:aspect-[4/3.1]">
                <div data-cj-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={SERVICES_IMAGES.journeyReception}
                    alt={content.imageAlt}
                    className="w-full h-full object-cover"
                    objectPosition="center 28%"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Connected Steps (8 cols on lg) */}
          <div className="lg:col-span-8">
            <ol className="flex flex-col md:flex-row items-stretch gap-3.5 md:gap-2">
              {content.steps.map((step, idx) => (
                <React.Fragment key={step.number}>
                  <li
                    data-cj-step
                    className="flex-1 flex flex-col items-center text-center rounded-[20px] px-4 py-5 bg-gradient-to-b from-white/96 via-[#F5FCF9]/90 to-[#E5F6EE]/80 backdrop-blur-md border border-white/95 shadow-[0_12px_30px_rgba(0,103,74,0.065)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A4DEC1]"
                  >
                    {/* Floating Green Icon Tile + Step Badge */}
                    <div className="relative mb-3">
                      <div className="w-12 h-12 rounded-[14px] bg-white border border-[#D4EFE2] shadow-[0_6px_16px_rgba(0,151,71,0.1)] flex items-center justify-center">
                        <CareJourneyIcon icon={step.icon} />
                      </div>
                      <span className="absolute -top-1.5 -right-2 w-5 h-5 rounded-full bg-[#009747] text-white text-[11px] font-bold flex items-center justify-center shadow-xs tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-heading text-[15px] xl:text-[15.5px] font-bold leading-[1.28] text-[#09254A]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-[1.52] text-[#4C6472]">
                      {step.description}
                    </p>
                  </li>

                  {/* Connecting Directional Arrow between steps */}
                  {idx < content.steps.length - 1 && (
                    <li
                      aria-hidden="true"
                      data-cj-connector
                      className="flex items-center justify-center shrink-0 py-0.5 md:py-0"
                    >
                      <span className="hidden md:flex w-7 h-7 rounded-full bg-white/90 border border-[#C9E9D8] text-[#009747] items-center justify-center shadow-2xs">
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.3]" />
                      </span>
                      <span className="flex md:hidden w-7 h-7 rounded-full bg-white/90 border border-[#C9E9D8] text-[#009747] items-center justify-center shadow-2xs">
                        <ArrowDown className="w-3.5 h-3.5 stroke-[2.3]" />
                      </span>
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

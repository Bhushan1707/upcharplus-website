import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticService,
} from '../../config/diagnosticsData';
import { DIAGNOSTIC_IMAGES } from '../../config/diagnosticsAssets';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface PftSectionProps {
  service: DiagnosticService;
  conditionsLabel: string;
}

export const PftSection: React.FC<PftSectionProps> = ({
  service,
  conditionsLabel,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-pft-eyebrow]');
      const headingLine = el.querySelector('[data-pft-heading-line]');
      const scrollWrap = el.querySelector('[data-pft-scroll-wrap]');
      const revealWrap = el.querySelector('[data-pft-reveal-wrap]');
      const photoInner = el.querySelector('[data-pft-photo-inner]');
      const paragraphs = el.querySelectorAll('[data-pft-para]');
      const label = el.querySelector('[data-pft-cond-label]');
      const items = el.querySelectorAll('[data-pft-item]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: diagnosticMotion.scroll.revealStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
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
          0.06
        );
      }

      if (revealWrap) {
        tl.fromTo(
          revealWrap,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: diagnosticMotion.duration.image,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'clipPath',
          },
          0.14
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: diagnosticMotion.duration.image,
            ease: diagnosticMotion.easing.image,
            clearProps: 'transform',
          },
          0.14
        );
      }

      if (paragraphs.length) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.paragraph,
            stagger: 0.08,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (label) {
        tl.fromTo(
          label,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.32
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.08,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.38
        );
      }

      if (scrollWrap && window.innerWidth >= 1024) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.94, rotation: -2.5, y: 18 },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            ease: diagnosticMotion.easing.scroll,
            scrollTrigger: {
              trigger: el,
              start: diagnosticMotion.scroll.transformStart,
              end: diagnosticMotion.scroll.transformEnd,
              scrub: diagnosticMotion.scroll.scrub,
              invalidateOnRefresh: true,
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
      id="pft"
      aria-labelledby="pft-section-heading"
      className="relative py-14 lg:py-20 bg-white overflow-x-clip scroll-mt-24"
    >
      <div className="upchar-container relative z-10">
        {/* Eyebrow & Heading */}
        <div className="mb-8 lg:mb-10">
          <p
            data-pft-eyebrow
            className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
          >
            {service.eyebrow}
          </p>
          <h2
            id="pft-section-heading"
            className="font-heading text-[clamp(2rem,3.1vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-pft-heading-line className="heading-line">
                {service.title}
              </span>
            </span>
          </h2>
        </div>

        {/* Asymmetric 2-Column Composition: ~42% Left Photo / ~58% Right Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Spirometry Photograph (5 cols ~41.6%) */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-3 -bottom-3 right-3 top-3 rounded-[28px] bg-gradient-to-br from-[#DCF4E8] via-[#ECF9F3] to-[#C8ECDA]/70"
            />
            <div data-pft-scroll-wrap className="relative z-10 will-change-transform">
              <div data-pft-reveal-wrap>
                <div className="rounded-[24px] overflow-hidden border-[3px] border-white shadow-[0_18px_42px_rgba(9,37,74,0.09)] bg-[#EAF5F0] aspect-[16/10.5]">
                  <div data-pft-photo-inner className="w-full h-full">
                    <ClinicImage
                      src={DIAGNOSTIC_IMAGES.pft}
                      alt={service.imageAlt || service.title}
                      className="w-full h-full object-cover"
                      objectPosition="center center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Official Description & 3 Respiratory Conditions (7 cols ~58.3%) */}
          <div className="lg:col-span-7">
            <p
              data-pft-para
              className="text-[15.5px] lg:text-[16.5px] leading-[1.64] text-[#405765] max-w-[600px]"
            >
              {service.description}
            </p>
            {service.additionalDescription && (
              <p
                data-pft-para
                className="mt-2 text-[15px] lg:text-[16px] leading-[1.62] text-[#4C6573] max-w-[600px]"
              >
                {service.additionalDescription}
              </p>
            )}

            <p
              data-pft-cond-label
              className="mt-6 text-[14.5px] lg:text-[15px] font-bold text-[#09254A]"
            >
              {conditionsLabel}
            </p>

            {/* Exact 3 Respiratory Condition Categories */}
            <ul
              aria-label="Respiratory conditions evaluated with Pulmonary Function Testing"
              className="mt-3.5 space-y-2.5 max-w-[560px]"
            >
              {service.investigations.map((condition, idx) => (
                <li
                  key={idx}
                  data-pft-item
                  className="diagnostic-glass-label px-4 py-3 flex items-center gap-3"
                >
                  <span
                    className="w-[22px] h-[22px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.7]" />
                  </span>
                  <span className="text-[15px] font-medium leading-[1.4] text-[#17354D]">
                    {condition}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

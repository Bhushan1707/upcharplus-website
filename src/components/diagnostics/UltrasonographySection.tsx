import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Info } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticService,
} from '../../config/diagnosticsData';
import { DIAGNOSTIC_IMAGES } from '../../config/diagnosticsAssets';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface UltrasonographySectionProps {
  service: DiagnosticService;
  regulatoryNote: string;
  statusConfirmationNote: string;
  highlighted?: boolean;
}

export const UltrasonographySection: React.FC<UltrasonographySectionProps> = ({
  service,
  regulatoryNote,
  statusConfirmationNote,
  highlighted = false,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-usg-eyebrow]');
      const headingLine = el.querySelector('[data-usg-heading-line]');
      const scrollWrap = el.querySelector('[data-usg-scroll-wrap]');
      const revealWrap = el.querySelector('[data-usg-reveal-wrap]');
      const photoInner = el.querySelector('[data-usg-photo-inner]');
      const desc = el.querySelector('[data-usg-desc]');
      const labels = el.querySelectorAll('[data-usg-exam]');
      const note = el.querySelector('[data-usg-note]');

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
            duration: 0.5,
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
          { scale: 1.08 },
          {
            scale: 1,
            duration: diagnosticMotion.duration.image,
            ease: diagnosticMotion.easing.image,
            clearProps: 'transform',
          },
          0.14
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.paragraph,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (labels.length) {
        tl.fromTo(
          labels,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.3
        );
      }

      if (note) {
        tl.fromTo(
          note,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.74
        );
      }

      // Restrained scroll-linked photograph transformation on desktop (independent outer wrapper)
      if (scrollWrap && window.innerWidth >= 1024) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.94, rotation: -3, y: 20 },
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
      id="ultrasonography"
      aria-labelledby="usg-section-heading"
      className={`relative py-14 lg:py-20 bg-white overflow-x-clip scroll-mt-24 transition-colors ${
        highlighted ? 'bg-[#FAFEFC]' : ''
      }`}
    >
      <div className="upchar-container relative z-10">
        {/* Section Eyebrow & Heading */}
        <div className="mb-8 lg:mb-10">
          <p
            data-usg-eyebrow
            className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
          >
            {service.eyebrow}
          </p>
          <h2
            id="usg-section-heading"
            className="font-heading text-[clamp(2rem,3.1vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-usg-heading-line className="heading-line">
                {service.title}
              </span>
            </span>
          </h2>
        </div>

        {/* Asymmetric 2-Column Composition (~40% Left Photo / ~60% Right Content) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-11 items-start">
          {/* Left Ultrasound Photograph (5 cols ~41.6%) */}
          <div className="lg:col-span-5 relative">
            {/* Soft mint organic decorative backing layer */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-3 -bottom-3 right-3 top-3 rounded-tl-[76px] rounded-tr-[28px] rounded-br-[68px] rounded-bl-[28px] bg-gradient-to-br from-[#DEF5EA] via-[#EBF9F2] to-[#C9ECD9]/70"
            />
            {/* Wrapper 1: Scroll-linked transform */}
            <div data-usg-scroll-wrap className="relative z-10 will-change-transform">
              {/* Wrapper 2: Clip-path entrance reveal */}
              <div data-usg-reveal-wrap>
                {/* Wrapper 3: Permanent organic rounded mask */}
                <div className="rounded-tl-[64px] sm:rounded-tl-[76px] rounded-tr-[26px] rounded-br-[56px] sm:rounded-br-[68px] rounded-bl-[26px] overflow-hidden border-[3px] border-white shadow-[0_18px_42px_rgba(9,37,74,0.09)] bg-[#EAF6F0] aspect-[4/3.6]">
                  {/* Wrapper 4: Inner photographic scale */}
                  <div data-usg-photo-inner className="w-full h-full">
                    <ClinicImage
                      src={DIAGNOSTIC_IMAGES.ultrasonography}
                      alt={service.imageAlt || service.title}
                      className="w-full h-full object-cover"
                      objectPosition="center center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Official Description, 7 Compact Glass Examination Labels & Regulatory Note (7 cols ~58.3%) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p
              data-usg-desc
              className="text-[15.5px] lg:text-[16.5px] leading-[1.65] text-[#405765] max-w-[660px]"
            >
              {service.description}
            </p>

            {/* All 7 Official Proposed USG Examinations in a Compact 2-Column Grid */}
            <ul
              aria-label="Proposed ultrasonography examinations"
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {service.investigations.map((exam, idx) => (
                <li
                  key={idx}
                  data-usg-exam
                  className="diagnostic-glass-label px-4 py-3 flex items-center gap-3"
                >
                  <span
                    className="w-[22px] h-[22px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.7]" />
                  </span>
                  <span className="text-[14.5px] lg:text-[15px] font-medium leading-[1.38] text-[#17354D]">
                    {exam}
                  </span>
                </li>
              ))}
            </ul>

            {/* Regulatory & Operational Confirmation Note */}
            <div
              data-usg-note
              className="mt-5 pt-4 border-t border-[#E4F1EB] flex items-start gap-2.5 text-[13.5px] leading-[1.58] text-[#556E7D]"
            >
              <Info
                className="w-4 h-4 text-[#008477] shrink-0 mt-0.5 stroke-[2]"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-[#375162]">{regulatoryNote}</p>
                <p className="mt-1 text-[13px] text-[#5E7685]">{statusConfirmationNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

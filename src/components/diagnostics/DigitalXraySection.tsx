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

interface DigitalXraySectionProps {
  service: DiagnosticService;
}

export const DigitalXraySection: React.FC<DigitalXraySectionProps> = ({ service }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-xray-eyebrow]');
      const headingLine = el.querySelector('[data-xray-heading-line]');
      const desc = el.querySelector('[data-xray-desc]');
      const items = el.querySelectorAll('[data-xray-item]');
      const scrollWrap = el.querySelector('[data-xray-scroll-wrap]');
      const revealWrap = el.querySelector('[data-xray-reveal-wrap]');
      const photoInner = el.querySelector('[data-xray-photo-inner]');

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
          0.18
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
            stagger: diagnosticMotion.stagger.investigations,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.28
        );
      }

      if (revealWrap) {
        tl.fromTo(
          revealWrap,
          { clipPath: 'inset(0 0 0 100%)' },
          {
            clipPath: 'inset(0 0 0 0%)',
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
          { scale: 1.07 },
          {
            scale: 1,
            duration: diagnosticMotion.duration.image,
            ease: diagnosticMotion.easing.image,
            clearProps: 'transform',
          },
          0.14
        );
      }

      // Restrained scroll-linked transform on desktop (scale 0.94 -> 1, rotation 3deg -> 0deg)
      if (scrollWrap && window.innerWidth >= 1024) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.94, rotation: 3, y: 20 },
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
      id="x-ray"
      aria-labelledby="xray-section-heading"
      className="relative py-14 lg:py-20 bg-white overflow-x-clip scroll-mt-24"
    >
      <div className="upchar-container relative z-10">
        {/* Reverse 2-Column Layout: 50% Left Content / 50% Right Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Content (6 cols) */}
          <div className="lg:col-span-6">
            <p
              data-xray-eyebrow
              className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
            >
              {service.eyebrow}
            </p>
            <h2
              id="xray-section-heading"
              className="font-heading text-[clamp(2rem,3.1vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-xray-heading-line className="heading-line">
                  {service.title}
                </span>
              </span>
            </h2>

            <p
              data-xray-desc
              className="mt-3.5 text-[15.5px] lg:text-[16.5px] leading-[1.64] text-[#405765] max-w-[540px]"
            >
              {service.description}
            </p>

            {/* Exact 5 Proposed Radiograph Examinations */}
            <ul
              aria-label="Proposed X-ray examinations"
              className="mt-6 space-y-3"
            >
              {service.investigations.map((exam, idx) => (
                <li
                  key={idx}
                  data-xray-item
                  className="flex items-center gap-3 text-[15px] lg:text-[15.5px] font-medium text-[#183750]"
                >
                  <span
                    className="w-[22px] h-[22px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.7]" />
                  </span>
                  <span>{exam}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Radiography Photograph (6 cols, ~16:10 aspect) */}
          <div className="lg:col-span-6 relative">
            {/* Subtle mint decorative backing layer */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-3 -bottom-3 left-3 top-3 rounded-[28px] bg-gradient-to-tr from-[#DCF4E8] via-[#ECF9F3] to-[#C6EBDA]/70"
            />
            {/* Wrapper 1: Scroll-linked transform */}
            <div data-xray-scroll-wrap className="relative z-10 will-change-transform">
              {/* Wrapper 2: Right-to-left clip-path entrance */}
              <div data-xray-reveal-wrap>
                {/* Wrapper 3: Permanent rounded organic frame */}
                <div className="rounded-[24px] overflow-hidden border-[3px] border-white shadow-[0_18px_42px_rgba(9,37,74,0.09)] bg-[#EAF5F0] aspect-[16/10]">
                  {/* Wrapper 4: Inner image gentle scale */}
                  <div data-xray-photo-inner className="w-full h-full">
                    <ClinicImage
                      src={DIAGNOSTIC_IMAGES.digitalXray}
                      alt={service.imageAlt || service.title}
                      className="w-full h-full object-cover"
                      objectPosition="center center"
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

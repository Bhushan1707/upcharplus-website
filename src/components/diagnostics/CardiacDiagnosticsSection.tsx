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
import { DiagnosticServiceIcon } from './DiagnosticIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface CardiacDiagnosticsSectionProps {
  eyebrow: string;
  heading: string;
  ecgService: DiagnosticService;
  echoService: DiagnosticService;
}

export const CardiacDiagnosticsSection: React.FC<CardiacDiagnosticsSectionProps> = ({
  eyebrow,
  heading,
  ecgService,
  echoService,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrowEl = el.querySelector('[data-cardiac-eyebrow]');
      const headingLine = el.querySelector('[data-cardiac-heading-line]');
      const panels = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-cardiac-panel]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: diagnosticMotion.scroll.revealStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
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

      panels.forEach((panel, idx) => {
        const offset = 0.16 + idx * 0.15;
        const imgInner = panel.querySelector('[data-cardiac-img-inner]');
        const items = panel.querySelectorAll('[data-cardiac-item]');

        tl.fromTo(
          panel,
          { opacity: 0, y: 32, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: diagnosticMotion.duration.card,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          offset
        );

        if (imgInner) {
          tl.fromTo(
            imgInner,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.1,
              ease: diagnosticMotion.easing.image,
              clearProps: 'transform',
            },
            offset + 0.04
          );
        }

        if (items.length) {
          tl.fromTo(
            items,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.06,
              ease: diagnosticMotion.easing.standard,
              clearProps: 'transform,opacity',
            },
            offset + 0.24
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const cards = [
    {
      service: ecgService,
      image: DIAGNOSTIC_IMAGES.ecg,
      twoColList: false,
    },
    {
      service: echoService,
      image: DIAGNOSTIC_IMAGES.echocardiography,
      twoColList: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="cardiac-diagnostics"
      aria-labelledby="cardiac-section-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#EFF9F4] via-[#F2FAF6] to-[#EDF8F2] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Section Eyebrow & Heading */}
        <div className="mb-8 lg:mb-9">
          <p
            data-cardiac-eyebrow
            className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
          >
            {eyebrow}
          </p>
          <h2
            id="cardiac-section-heading"
            className="font-heading text-[clamp(1.9rem,2.9vw,2.6rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-cardiac-heading-line className="heading-line">
                {heading}
              </span>
            </span>
          </h2>
        </div>

        {/* Side-by-Side 50/50 ECG & 2D Echo Glass Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          {cards.map(({ service, image, twoColList }) => (
            <article
              key={service.id}
              id={service.id}
              data-cardiac-panel
              className="group diagnostic-glass rounded-[24px] p-5 sm:p-6 flex flex-col h-full scroll-mt-24"
            >
              {/* Landscape Medical Photograph */}
              <div className="rounded-[18px] overflow-hidden border border-white/95 shadow-[0_10px_26px_rgba(9,37,74,0.08)] bg-[#E5F4ED] aspect-[16/8.6]">
                <div data-cardiac-img-inner className="w-full h-full">
                  <ClinicImage
                    src={image}
                    alt={service.imageAlt || service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    objectPosition="center center"
                  />
                </div>
              </div>

              {/* Icon + Title + Supporting Description */}
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C3E9D6] flex items-center justify-center shrink-0">
                  <DiagnosticServiceIcon
                    icon={service.icon}
                    className="w-5 h-5 stroke-[2] text-[#009747]"
                  />
                </div>
                <h3 className="font-heading text-[20px] xl:text-[22px] font-bold leading-[1.22] text-[#09254A]">
                  {service.title}
                </h3>
              </div>

              <div className="mt-2.5 space-y-2 pb-4">
                <p className="text-[14.5px] lg:text-[15px] leading-[1.58] text-[#405765]">
                  {service.description}
                </p>
                {service.additionalDescription && (
                  <p className="text-[14px] lg:text-[14.5px] leading-[1.56] text-[#4C6573]">
                    {service.additionalDescription}
                  </p>
                )}
              </div>

              {/* Compact Assessment Areas List */}
              <ul
                aria-label={`${service.title} assessment areas`}
                className={`mt-auto pt-4 border-t border-[#DCEEE5]/90 ${
                  twoColList
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2'
                    : 'space-y-2'
                }`}
              >
                {service.investigations.map((area, idx) => (
                  <li
                    key={idx}
                    data-cardiac-item
                    className="flex items-start gap-2.5 text-[14px] lg:text-[14.5px] font-medium leading-[1.4] text-[#1D3B53]"
                  >
                    <span
                      className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3 h-3 stroke-[2.8]" />
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

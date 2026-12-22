import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticsLocaleContent,
} from '../../config/diagnosticsData';
import { LabCategoryIcon } from './DiagnosticIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface LaboratorySectionProps {
  content: DiagnosticsLocaleContent['laboratorySection'];
}

export const LaboratorySection: React.FC<LaboratorySectionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-lab-eyebrow]');
      const headingLine = el.querySelector('[data-lab-heading-line]');
      const subtitle = el.querySelector('[data-lab-subtitle]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-lab-card]'));

      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: diagnosticMotion.scroll.revealStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrow) {
        headerTl.fromTo(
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
        headerTl.fromTo(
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

      if (subtitle) {
        headerTl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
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

      // Row-by-row independent card reveals (3 cols desktop, 2 cols tablet, 1 col mobile)
      const cols = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      for (let i = 0; i < cards.length; i += cols) {
        const rowCards = cards.slice(i, i + cols);
        const rowTrigger = rowCards[0];
        if (!rowTrigger) continue;

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: rowTrigger,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        });

        rowCards.forEach((card, idx) => {
          const offset = idx * diagnosticMotion.stagger.cards;
          const items = card.querySelectorAll('[data-lab-item]');

          rowTl.fromTo(
            card,
            { opacity: 0, y: 35, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: diagnosticMotion.easing.standard,
              clearProps: 'transform,opacity',
            },
            offset
          );

          if (items.length) {
            rowTl.fromTo(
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
              offset + 0.18
            );
          }
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="laboratory"
      aria-labelledby="laboratory-section-heading"
      className="relative py-14 lg:py-20 bg-gradient-to-b from-[#EFF9F4] via-[#F2FAF6] to-[#EDF8F2] overflow-x-clip scroll-mt-24"
    >
      {/* Subtle organic pale mint background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-[420px] h-[420px] rounded-full bg-[#D3EFE1]/45 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#D7F1E4]/45 blur-3xl z-0"
      />

      <div className="upchar-container relative z-10">
        {/* Section Header */}
        <div className="max-w-[960px] mb-9 lg:mb-11">
          <p
            data-lab-eyebrow
            className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
          >
            {content.eyebrow}
          </p>
          <h2
            id="laboratory-section-heading"
            className="font-heading text-[clamp(1.85rem,2.75vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-lab-heading-line className="heading-line">
                {content.heading}
              </span>
            </span>
          </h2>
          <p
            data-lab-subtitle
            className="mt-2.5 text-[15.5px] lg:text-[16px] leading-[1.6] text-[#405765] max-w-[740px]"
          >
            {content.subtitle}
          </p>
        </div>

        {/* 3-Column, 2-Row Grid of All 6 Official Laboratory Categories (No Carousel) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {content.categories.map((category) => (
            <article
              key={category.id}
              data-lab-card
              className="group diagnostic-glass p-6 lg:p-7 flex flex-col h-full"
            >
              {/* Card Header: Glass Medical Icon Tile + Compact Category Number + Title */}
              <div className="flex items-center gap-3 pb-4 border-b border-[#DCEEE5]/90">
                <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C4E9D6] flex items-center justify-center shrink-0 transition-colors duration-250 group-hover:bg-white group-hover:border-[#94D8B5]">
                  <LabCategoryIcon icon={category.icon} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-[7px] bg-[#E8F7EF] text-[#008C45] text-[11px] font-bold tracking-[0.04em] tabular-nums shrink-0">
                      {category.number}
                    </span>
                    <h3 className="font-heading text-[19px] xl:text-[20.5px] font-bold leading-[1.25] text-[#09254A]">
                      {category.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Complete Official Investigation List */}
              <ul className="mt-4 space-y-2.5 flex-1">
                {category.investigations.map((testName, idx) => (
                  <li
                    key={idx}
                    data-lab-item
                    className="flex items-start gap-2.5 text-[14.5px] lg:text-[15px] font-medium leading-[1.45] text-[#223E54]"
                  >
                    <span
                      className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3 h-3 stroke-[2.8]" />
                    </span>
                    <span>{testName}</span>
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

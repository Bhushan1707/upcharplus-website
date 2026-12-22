import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  servicePageMotion,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { WhyServiceIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseServicesProps {
  content: ServicesLocaleContent['whyChoose'];
}

export const WhyChooseServices: React.FC<WhyChooseServicesProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-why-heading-line]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-why-card]'));

      if (headingLine) {
        gsap.fromTo(
          headingLine,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: servicePageMotion.duration.heading,
            ease: servicePageMotion.easing.heading,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: servicePageMotion.scroll.revealStart,
              once: true,
            },
          }
        );
      }

      const cols = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      for (let i = 0; i < cards.length; i += cols) {
        const rowCards = cards.slice(i, i + cols);
        if (!rowCards[0]) continue;
        gsap.fromTo(
          rowCards,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: servicePageMotion.duration.feature,
            stagger: 0.09,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: rowCards[0],
              start: servicePageMotion.scroll.revealStart,
              once: true,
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
      aria-labelledby="why-choose-services-heading"
      className="relative py-14 lg:py-18 bg-gradient-to-b from-[#F5FCF9] via-[#EDF9F3] to-[#F5FCF9] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Heading with Side Accent Lines */}
        <div className="flex items-center justify-center gap-4 mb-9 lg:mb-11 text-center">
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-[2px] w-14 rounded-full bg-gradient-to-l from-[#89D5B0] to-transparent"
          />
          <h2
            id="why-choose-services-heading"
            className="font-heading text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-why-heading-line className="heading-line">
                <span>{content.headingPrefix}</span>
                <span className="text-[#009747]">{content.headingHighlight}</span>
                <span>{content.headingSuffix}</span>
              </span>
            </span>
          </h2>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-[2px] w-14 rounded-full bg-gradient-to-r from-[#89D5B0] to-transparent"
          />
        </div>

        {/* 3x2 Desktop Grid of 6 Compact Horizontal Glass Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {content.features.map((feature) => (
            <article
              key={feature.id}
              data-why-card
              className="group flex items-start gap-4 rounded-[18px] px-5 py-4.5 bg-gradient-to-br from-white/95 via-[#F6FCF9]/90 to-[#E7F6EE]/80 backdrop-blur-md border border-white/95 shadow-[0_10px_28px_rgba(0,103,74,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A4DEC1] hover:shadow-[0_16px_34px_rgba(0,103,74,0.095)]"
            >
              <div className="w-11 h-11 rounded-[12px] bg-[#ECF8F2] border border-[#D1ECDF] shadow-2xs flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <WhyServiceIcon icon={feature.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-[16px] font-bold leading-[1.28] text-[#09254A]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.52] text-[#4C6472]">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

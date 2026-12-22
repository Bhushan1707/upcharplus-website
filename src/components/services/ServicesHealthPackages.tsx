import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  servicePageMotion,
  type HealthPackage,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ClinicImage } from '../MedicalVisuals';
import { PackageCardIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ServicesHealthPackagesProps {
  content: ServicesLocaleContent['packages'];
  onViewPackage: (pkg: HealthPackage) => void;
}

export const ServicesHealthPackages: React.FC<ServicesHealthPackagesProps> = ({
  content,
  onViewPackage,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-pkg-heading-line]');
      const subtitle = el.querySelector('[data-pkg-subtitle]');
      const cards = el.querySelectorAll('[data-pkg-card]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: servicePageMotion.scroll.revealStart,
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
            duration: servicePageMotion.duration.heading,
            ease: servicePageMotion.easing.heading,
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
            duration: servicePageMotion.duration.paragraph,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-packages-heading"
      className="relative py-14 lg:py-18 bg-white overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header with Side Green Lines */}
        <div className="text-center max-w-[920px] mx-auto mb-9 lg:mb-11">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-[2px] w-14 shrink-0 rounded-full bg-gradient-to-l from-[#89D5B0] to-transparent"
            />
            <h2
              id="services-packages-heading"
              className="font-heading text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-pkg-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-[2px] w-14 shrink-0 rounded-full bg-gradient-to-r from-[#89D5B0] to-transparent"
            />
          </div>

          <p
            data-pkg-subtitle
            className="mt-2.5 max-w-[680px] mx-auto text-[15px] lg:text-[15.5px] leading-[1.6] text-[#4C6472] text-balance"
          >
            {content.subtitle}
          </p>
        </div>

        {/* 6 Compact Health Package Cards — Single Horizontal Row on Wide Desktop (xl:grid-cols-6), 3-Col on Tablet/Small Laptop, 2-Col on Small, 1-Col on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 xl:gap-4">
          {content.items.map((pkg) => (
            <article
              key={pkg.id}
              data-pkg-card
              className="group services-glass-card rounded-[20px] overflow-hidden flex flex-col h-full"
            >
              {/* Compact Landscape Photo */}
              <div className="relative h-[132px] sm:h-[126px] xl:h-[110px] overflow-hidden bg-[#E7F5EE] shrink-0">
                <ClinicImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  objectPosition={pkg.imagePosition || 'center center'}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <svg
                  viewBox="0 0 240 22"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px left-0 right-0 w-full h-[16px]"
                >
                  <path
                    d="M0 10 C60 22, 150 0, 240 12 L240 22 L0 22 Z"
                    fill="#F8FDFA"
                    fillOpacity="0.96"
                  />
                </svg>
              </div>

              {/* Small Overlapping Glass Icon */}
              <div className="relative z-10 px-3.5 -mt-4.5">
                <div className="w-8 h-8 rounded-[10px] bg-white/96 border border-white shadow-[0_6px_14px_rgba(0,115,82,0.12)] flex items-center justify-center">
                  <PackageCardIcon icon={pkg.icon} />
                </div>
              </div>

              {/* Package Text & Compact Outlined Button */}
              <div className="px-3.5 pt-2.5 pb-4 flex flex-col flex-1">
                <h3 className="font-heading text-[15.5px] xl:text-[15px] font-bold leading-[1.26] text-[#09254A]">
                  {pkg.title}
                </h3>

                <p className="mt-1.5 text-[12.5px] xl:text-[12.5px] leading-[1.52] text-[#4C6472]">
                  {pkg.description}
                </p>

                <div className="mt-auto pt-3.5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => onViewPackage(pkg)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F1]/85 hover:bg-[#009747] text-[#008643] hover:text-white border border-[#A5DCBF] hover:border-[#009747] px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-250 cursor-pointer whitespace-nowrap"
                  >
                    <span>{content.viewDetailsLabel}</span>
                    <ArrowRight
                      className="w-3 h-3 stroke-[2.3] transition-transform duration-250 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

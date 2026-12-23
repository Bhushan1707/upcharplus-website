import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import {
  servicePageMotion,
  type MedicalService,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ClinicImage } from '../MedicalVisuals';
import { ServiceCategoryIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ServicesGridProps {
  heading: ServicesLocaleContent['grid'];
  services: MedicalService[];
  highlightedServiceId: string | null;
  onViewDetails: (service: MedicalService) => void;
  onNavigate: (href: string, id: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  heading,
  services,
  highlightedServiceId,
  onViewDetails,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-sg-heading-line]');
      const subtitle = el.querySelector('[data-sg-subtitle]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-service-card]'));

      if (headingLine || subtitle) {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: servicePageMotion.scroll.revealStart,
            once: true,
          },
        });

        if (headingLine) {
          headerTl.fromTo(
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
          headerTl.fromTo(
            subtitle,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: servicePageMotion.duration.paragraph,
              ease: servicePageMotion.easing.standard,
              clearProps: 'transform,opacity',
            },
            0.16
          );
        }
      }

      // Responsive row-by-row reveal without breaking tablet/mobile CSS grid
      const cols = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      for (let i = 0; i < cards.length; i += cols) {
        const rowCards = cards.slice(i, i + cols);
        const rowTrigger = rowCards[0];
        if (!rowTrigger) continue;

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: rowTrigger,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
          },
        });

        rowCards.forEach((card, idx) => {
          const offset = idx * servicePageMotion.stagger.cards;
          const imgWrap = card.querySelector('[data-card-img-wrap]');
          const iconTile = card.querySelector('[data-card-icon]');
          const features = card.querySelectorAll('[data-card-feature]');

          rowTl.fromTo(
            card,
            { opacity: 0, y: 32, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: servicePageMotion.duration.card,
              ease: servicePageMotion.easing.standard,
              clearProps: 'transform,opacity',
            },
            offset
          );

          if (imgWrap) {
            rowTl.fromTo(
              imgWrap,
              { scale: 1.05 },
              {
                scale: 1,
                duration: 0.95,
                ease: servicePageMotion.easing.image,
                clearProps: 'transform',
              },
              offset + 0.04
            );
          }

          if (iconTile) {
            rowTl.fromTo(
              iconTile,
              { opacity: 0, y: 8, scale: 0.9 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.45,
                ease: servicePageMotion.easing.standard,
                clearProps: 'transform,opacity',
              },
              offset + 0.14
            );
          }

          if (features.length) {
            rowTl.fromTo(
              features,
              { opacity: 0, x: -6 },
              {
                opacity: 1,
                x: 0,
                duration: 0.38,
                stagger: 0.05,
                ease: servicePageMotion.easing.standard,
                clearProps: 'transform,opacity',
              },
              offset + 0.2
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
      id="services-catalogue"
      aria-labelledby="services-grid-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#F5FCF9] via-[#EFF9F4] to-[#F7FCFA] overflow-x-clip"
    >
      {/* Subtle organic pale mint backdrop glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 w-96 h-96 rounded-full bg-[#D8F3E6]/45 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-24 w-[420px] h-[420px] rounded-full bg-[#D8F3E6]/45 blur-3xl z-0"
      />

      <div className="upchar-container relative z-10">
        {/* Centered Section Header with Side Green Accent Lines */}
        <div className="text-center max-w-[740px] mx-auto mb-10 lg:mb-12">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-[2px] w-14 rounded-full bg-gradient-to-l from-[#89D5B0] to-transparent"
            />
            <h2
              id="services-grid-heading"
              className="font-heading text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-sg-heading-line className="heading-line">
                  <span>{heading.headingPrefix}</span>
                  <span className="text-[#009747]">{heading.headingHighlight}</span>
                </span>
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-[2px] w-14 rounded-full bg-gradient-to-r from-[#89D5B0] to-transparent"
            />
          </div>

          <p
            data-sg-subtitle
            className="mt-3 text-[15px] lg:text-[16px] leading-[1.62] text-[#455F6E]"
          >
            {heading.subtitle}
          </p>
        </div>

        {/* 3x3 Responsive Grid of Exactly 9 Glassmorphism Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((service) => {
            const isHighlighted = highlightedServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                data-service-card
                className={`group services-glass-card rounded-[24px] overflow-hidden flex flex-col h-full scroll-mt-24 ${
                  isHighlighted ? 'ring-2 ring-[#009747]/55 ring-offset-2 ring-offset-[#F2FAF6]' : ''
                }`}
              >
                {/* Landscape Medical Photograph Header with Curved Lower Transition */}
                <div className="relative h-[204px] sm:h-[214px] 2xl:h-[250px] overflow-hidden bg-[#E5F4ED] shrink-0">
                  <div data-card-img-wrap className="w-full h-full">
                    <ClinicImage
                      src={service.image}
                      alt={service.imageAlt}
                      objectPosition={service.imagePosition || 'center center'}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  {/* Soft curved lower wave blending photo into translucent glass surface */}
                  <svg
                    viewBox="0 0 400 34"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px left-0 right-0 w-full h-[26px]"
                  >
                    <path
                      d="M0 16 C95 36, 235 0, 400 20 L400 34 L0 34 Z"
                      fill="#F7FCFA"
                      fillOpacity="0.96"
                    />
                  </svg>
                </div>

                {/* Floating Glass Icon Tile Overlapping Photo/Content Seam */}
                <div className="relative z-10 px-6 -mt-8 flex items-end justify-between">
                  <div
                    data-card-icon
                    className="w-[52px] h-[52px] rounded-[15px] bg-white/96 border border-white shadow-[0_8px_22px_rgba(0,115,82,0.12)] flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:shadow-[0_10px_26px_rgba(0,151,71,0.18)]"
                  >
                    <ServiceCategoryIcon
                      icon={service.icon}
                      className="w-[24px] h-[24px] stroke-[1.9] text-[#009747]"
                    />
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="px-6 pt-3.5 pb-6 flex flex-col flex-1">
                  <h3 className="font-heading text-[20px] xl:text-[21.5px] font-bold leading-[1.24] text-[#09254A]">
                    <a
                      href={service.route}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(service.route, '');
                      }}
                      className="transition-colors hover:text-[#007A3D]"
                    >
                      {service.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4A6371]">
                    {service.shortDescription}
                  </p>

                  {/* Three Key Service Features */}
                  <ul className="mt-4 space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        data-card-feature
                        className="flex items-start gap-2.5 text-[13.5px] font-medium text-[#1D3B53]"
                      >
                        <span className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#009747] text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Check className="w-3 h-3 stroke-[2.8]" aria-hidden="true" />
                        </span>
                        <span className="leading-[1.4]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Outlined Green Pill Button */}
                  <div className="mt-auto pt-5 flex justify-center">
                    <button
                      type="button"
                      onClick={() => onViewDetails(service)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF8F1]/85 hover:bg-[#009747] text-[#008643] hover:text-white border border-[#9FD9BC] hover:border-[#009747] px-5 py-2 text-[13.5px] font-semibold shadow-[0_4px_14px_rgba(0,151,71,0.08)] transition-all duration-250 cursor-pointer"
                    >
                      <span>{heading.viewDetailsLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 stroke-[2.3] transition-transform duration-250 group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

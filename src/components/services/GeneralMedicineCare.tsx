import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SERVICES_IMAGES,
  servicePageMotion,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ClinicImage } from '../MedicalVisuals';
import { OngoingCareIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface GeneralMedicineCareProps {
  content: ServicesLocaleContent['ongoingCare'];
  onNavigate: (href: string, id: string) => void;
}

/** Care areas that have their own service page. */
const AREA_PAGE_PATHS: Record<string, string> = {
  diabetes: '/services/diabetes-care',
  hypertension: '/services/hypertension',
};

export const GeneralMedicineCare: React.FC<GeneralMedicineCareProps> = ({ content, onNavigate }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scrollWrap = el.querySelector('[data-gm-scroll-wrap]');
      const revealMask = el.querySelector('[data-gm-reveal-mask]');
      const imgInner = el.querySelector('[data-gm-img-inner]');
      const headingLine = el.querySelector('[data-gm-heading-line]');
      const subtitle = el.querySelector('[data-gm-subtitle]');
      const chips = el.querySelectorAll('[data-gm-chip]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: servicePageMotion.scroll.revealStart,
          once: true,
        },
      });

      if (revealMask) {
        tl.fromTo(
          revealMask,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: servicePageMotion.duration.image,
            ease: servicePageMotion.easing.standard,
            clearProps: 'clipPath',
          },
          0
        );
      }

      if (imgInner) {
        tl.fromTo(
          imgInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.2,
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
          0.12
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
          0.24
        );
      }

      if (chips.length) {
        tl.fromTo(
          chips,
          { opacity: 0, y: 16, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.52,
            stagger: 0.045,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.3
        );
      }

      // Independent scroll-linked scale & gentle rotation on desktop only (photo only, never text)
      if (scrollWrap && window.matchMedia('(min-width: 1024px)').matches) {
        gsap.fromTo(
          scrollWrap,
          { scale: 0.94, rotation: -2.4, y: 18 },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: servicePageMotion.scroll.transformStart,
              end: servicePageMotion.scroll.transformEnd,
              scrub: servicePageMotion.scroll.scrub,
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
      aria-labelledby="general-medicine-care-heading"
      className="relative py-14 lg:py-20 bg-white overflow-x-clip"
    >
      {/* Subtle mint backdrop wave on left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-10 bottom-10 w-[32%] bg-[radial-gradient(ellipse_at_left_center,rgba(227,246,237,0.75)_0%,transparent_72%)] z-0"
      />

      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Consultation Photograph (~40% -> 5 cols) */}
          <div className="lg:col-span-5 relative">
            <div data-gm-scroll-wrap className="relative">
              {/* Soft mint organic backing silhouette */}
              <div
                aria-hidden="true"
                className="services-ongoing-photo-mask absolute -left-3 -bottom-3 right-4 top-4 bg-gradient-to-br from-[#CBEFDE] via-[#DFF5EA] to-[#EEF9F4] border border-[#BFE6D2]/70"
              />
              <div data-gm-reveal-mask className="relative z-10">
                <div className="services-ongoing-photo-mask aspect-[4/3.1] shadow-[0_20px_46px_rgba(9,37,74,0.1)] border-[2px] border-white bg-[#EAF7F1]">
                  <div data-gm-img-inner className="w-full h-full">
                    <ClinicImage
                      src={SERVICES_IMAGES.ongoingCareConsult}
                      alt={content.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.025]"
                      objectPosition="center 22%"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content & All 11 Official Medical Care Areas (~60% -> 7 cols) */}
          <div className="lg:col-span-7">
            <h2
              id="general-medicine-care-heading"
              className="font-heading text-[clamp(1.8rem,2.85vw,2.45rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-gm-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h2>

            <p
              data-gm-subtitle
              className="mt-3 text-[15px] lg:text-[15.5px] leading-[1.62] text-[#455F6E] max-w-[650px]"
            >
              {content.subtitle}
            </p>

            {/* All 11 Official Areas of Medical Care as Compact Glass Labels */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {content.areas.map((area) => (
                <div
                  key={area.id}
                  data-gm-chip
                  className="services-condition-chip flex items-center gap-2.5 rounded-[14px] px-3.5 py-2.5"
                >
                  <span className="w-8 h-8 rounded-[10px] bg-white border border-[#D4EFE2] shadow-2xs flex items-center justify-center shrink-0">
                    <OngoingCareIcon icon={area.icon} />
                  </span>
                  <span className="font-heading text-[13.5px] font-semibold leading-[1.28] text-[#09254A]">
                    {AREA_PAGE_PATHS[area.id] ? (
                      <a
                        href={AREA_PAGE_PATHS[area.id]}
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigate(AREA_PAGE_PATHS[area.id], '');
                        }}
                        className="underline decoration-[#9FD9BC] underline-offset-4 transition-colors hover:text-[#007A3D]"
                      >
                        {area.label}
                      </a>
                    ) : (
                      area.label
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

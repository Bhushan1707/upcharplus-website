import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BookOpen, ChevronRight, Home } from 'lucide-react';
import {
  PATIENT_INFO_ASSETS,
  patientPageMotion,
  type PatientInfoLocaleContent,
} from '../../config/patientInformationData';
import { HOME_ROUTE_PATH } from '../../utils/routing';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { HealthCrossHeartTileIcon } from './PatientInfoIcons';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface PatientInformationHeroProps {
  breadcrumb: PatientInfoLocaleContent['breadcrumb'];
  content: PatientInfoLocaleContent['hero'];
  onNavigateHome: () => void;
  onExploreGuide: () => void;
}

export const PatientInformationHero: React.FC<PatientInformationHeroProps> = ({
  breadcrumb,
  content,
  onNavigateHome,
  onExploreGuide,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: patientPageMotion.easing.standard } });

      tl.fromTo(
        el.querySelector('[data-hero-breadcrumb]'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity' },
        0
      )
        .fromTo(
          el.querySelector('[data-hero-eyebrow]'),
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.42, clearProps: 'transform,opacity' },
          0.08
        )
        .fromTo(
          el.querySelectorAll('[data-hero-line]'),
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: patientPageMotion.duration.heading,
            stagger: patientPageMotion.stagger.headingLines,
            ease: patientPageMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.14
        )
        .fromTo(
          el.querySelector('[data-hero-desc]'),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: patientPageMotion.duration.paragraph,
            clearProps: 'transform,opacity',
          },
          0.36
        )
        .fromTo(
          el.querySelectorAll('[data-hero-cta]'),
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          0.48
        )
        .fromTo(
          el.querySelector('[data-hero-photo-clip]'),
          { clipPath: 'inset(0 12% 0 0 round 28px)', opacity: 0.25 },
          {
            clipPath: 'inset(0 0% 0 0 round 28px)',
            opacity: 1,
            duration: 0.95,
            ease: patientPageMotion.easing.standard,
            clearProps: 'clipPath,opacity',
          },
          0.18
        )
        .fromTo(
          el.querySelector('[data-hero-photo-img]'),
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.15,
            ease: patientPageMotion.easing.image,
            clearProps: 'transform',
          },
          0.18
        )
        .fromTo(
          el.querySelector('[data-hero-heart-tile]'),
          { opacity: 0, scale: 0.88, y: 12 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.62
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF8] to-[#E6F6EF] pt-5 pb-20 sm:pb-24 lg:pt-6 lg:pb-28"
    >
      {/* Subtle Organic Ambient Background Waves */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
        aria-hidden="true"
      >
        <path
          d="M0 390 C320 330, 620 470, 980 390 C1210 340, 1340 280, 1440 310 L1440 520 L0 520 Z"
          fill="#E5F6EE"
          fillOpacity="0.65"
        />
        <ellipse cx="1180" cy="110" rx="340" ry="200" fill="#D5F1E5" fillOpacity="0.45" />
        <ellipse cx="180" cy="430" rx="280" ry="150" fill="#E3F5EE" fillOpacity="0.5" />
      </svg>

      <div className="upchar-container relative z-10 max-w-[1520px]">
        {/* Section 02: Breadcrumb directly below global header */}
        <nav
          data-hero-breadcrumb
          aria-label="Breadcrumb"
          className="mb-6 lg:mb-8 flex items-center gap-2 text-[13px] font-medium text-[#536477]"
        >
          <a
            href={HOME_ROUTE_PATH}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-1.5 text-[#536477] hover:text-[#00984F] transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
            <span>{breadcrumb.home}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-[#102B50]">
            {breadcrumb.current}
          </span>
        </nav>

        {/* Section 03: Two-column Hero (44% left content | 56% right photograph) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:min-h-[410px]">
          {/* Left Content (~44% -> 5 of 12 cols) */}
          <div className="lg:col-span-5 xl:pr-4">
            <p
              data-hero-eyebrow
              className="inline-flex items-center gap-2 text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#00984F]"
            >
              <span className="w-5 h-[2px] rounded-full bg-[#00984F]" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,3.9vw,3.55rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#102B50] [text-wrap:balance]">
              <span className="heading-mask">
                <span data-hero-line className="heading-line">
                  {content.headingLine1}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-hero-line className="heading-line text-[#00984F]">
                  {content.headingLine2}
                </span>
              </span>
            </h1>

            <p
              data-hero-desc
              className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#536477] max-w-[500px]"
            >
              {content.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                data-hero-cta
                type="button"
                onClick={onExploreGuide}
                className="btn-secondary-outline px-6 py-3.5 text-[14.5px] font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-[#00984F] shrink-0" aria-hidden="true" />
                <span>{content.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Right Photograph (~56% -> 7 of 12 cols) with organic curved edge + soft mint layer */}
          <div className="lg:col-span-7 relative">
            <div className="relative mx-auto lg:ml-auto max-w-[740px]">
              {/* Soft layered mint-green organic backdrop shape matching reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 -top-4 right-5 bottom-3 rounded-tl-[130px] rounded-tr-[34px] rounded-br-[34px] rounded-bl-[56px] bg-gradient-to-br from-[#CDEFE0]/85 via-[#E4F7EE]/75 to-[#D5F2E6]/60"
              />

              {/* Organic clipped photograph */}
              <div
                data-hero-photo-clip
                className="relative overflow-hidden rounded-tl-[110px] sm:rounded-tl-[135px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[44px] border border-white/90 bg-[#E6F6EF] shadow-[0_20px_50px_rgba(16,43,80,0.1)] aspect-[16/10] sm:aspect-[16/9.6]"
              >
                <img
                  data-hero-photo-img
                  {...getResponsiveImageProps(PATIENT_INFO_ASSETS.heroConsult)}
                  src={PATIENT_INFO_ASSETS.heroConsult}
                  alt={content.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle glass highlight rim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/55"
                />
              </div>

              {/* Single floating frosted-glass heart tile near left edge of photograph */}
              <div
                data-hero-heart-tile
                title={content.floatingLabel}
                aria-hidden="true"
                className="hidden sm:flex items-center justify-center absolute -left-5 top-1/2 -translate-y-1/2 w-[72px] h-[68px] rounded-[20px] border border-white/95 shadow-[0_14px_34px_rgba(0,112,76,0.12)]"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(234,248,242,0.78))',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                <HealthCrossHeartTileIcon className="w-9 h-9" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

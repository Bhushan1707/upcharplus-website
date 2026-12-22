import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, Globe } from 'lucide-react';
import {
  ABOUT_IMAGES,
  ABOUT_MOTION_CONFIG,
  type AboutLanguage,
  type AboutLocaleContent,
} from '../../config/aboutContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface AboutBannerProps {
  content: AboutLocaleContent['banner'];
  language: AboutLanguage;
  onChangeLanguage: (lang: AboutLanguage) => void;
  onNavigateHome: () => void;
}

const LANGUAGES: { code: AboutLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const AboutBanner: React.FC<AboutBannerProps> = ({
  content,
  language,
  onChangeLanguage,
  onNavigateHome,
}) => {
  const bannerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const breadcrumb = el.querySelector('[data-banner-breadcrumb]');
      const headingLine = el.querySelector('[data-banner-heading-line]');
      const desc = el.querySelector('[data-banner-desc]');
      const accentLine = el.querySelector('[data-banner-accent]');
      const photoMask = el.querySelector('[data-banner-photo-mask]');
      const photoInner = el.querySelector('[data-banner-photo-inner]');

      const tl = gsap.timeline({ defaults: { ease: ABOUT_MOTION_CONFIG.standardEase } });

      if (breadcrumb) {
        tl.fromTo(
          breadcrumb,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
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
            duration: 0.85,
            ease: ABOUT_MOTION_CONFIG.headingEase,
            clearProps: 'transform,opacity',
          },
          0.1
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          0.26
        );
      }

      if (accentLine) {
        tl.fromTo(
          accentLine,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform' },
          0.42
        );
      }

      if (photoMask) {
        tl.fromTo(
          photoMask,
          { clipPath: 'inset(0 0 0 18%)', opacity: 0.4 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
          },
          0.12
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.05,
            ease: ABOUT_MOTION_CONFIG.imageEase,
            clearProps: 'transform',
          },
          0.12
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      aria-labelledby="about-page-heading"
      className="relative overflow-hidden bg-white border-b border-[#E3F1EB]"
    >
      {/* Subtle organic pale mint backdrop curve behind lower-left content */}
      <svg
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <path
          d="M0 245 C140 212, 290 250, 455 360 H0 Z"
          fill="#E8F7F0"
          fillOpacity="0.72"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[330px] xl:min-h-[348px] items-stretch">
          {/* Left Content Column (~42% on desktop -> 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center py-9 sm:py-11 lg:py-10 pl-[var(--container-gutter)] pr-[var(--container-gutter)] lg:pr-8 relative z-20">
            {/* Breadcrumb + Language Switcher Row */}
            <div
              data-banner-breadcrumb
              className="flex flex-wrap items-center justify-between gap-3 mb-4"
            >
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-1.5 text-[13px] font-medium text-[#526B7A]">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateHome();
                      }}
                      className="hover:text-[#009747] transition-colors"
                    >
                      {content.breadcrumbHome}
                    </a>
                  </li>
                  <li aria-hidden="true" className="text-[#8CA3B0]">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </li>
                  <li aria-current="page" className="font-semibold text-[#09254A]">
                    {content.breadcrumbCurrent}
                  </li>
                </ol>
              </nav>

              {/* Compact Trilingual Language Switcher (EN | मराठी | हिन्दी) */}
              <div
                role="group"
                aria-label="Page language selector"
                className="inline-flex items-center gap-1 rounded-full bg-white/95 border border-[#D4E8DF] px-2 py-0.5 shadow-[0_2px_8px_rgba(9,37,74,0.04)]"
              >
                <Globe className="w-3.5 h-3.5 text-[#008477] ml-0.5 mr-0.5 shrink-0" aria-hidden="true" />
                {LANGUAGES.map((item) => {
                  const isActive = language === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onChangeLanguage(item.code)}
                      aria-pressed={isActive}
                      className={`px-2 py-0.5 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#009747] text-white shadow-xs'
                          : 'text-[#395567] hover:text-[#009747]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Masked Main H1 Heading */}
            <h1
              id="about-page-heading"
              className="font-heading text-[clamp(2.2rem,3.6vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-banner-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h1>

            {/* Supporting Description */}
            <p
              data-banner-desc
              className="mt-3.5 text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#405765] max-w-[460px]"
            >
              {content.description}
            </p>

            {/* Small Green Horizontal Accent Line */}
            <div
              data-banner-accent
              aria-hidden="true"
              className="mt-5 w-14 h-[3px] rounded-full bg-gradient-to-r from-[#009747] to-[#2BB874]"
            />
          </div>

          {/* Right Architectural Clinic Interior Photograph (~58% on desktop -> 7 cols) */}
          <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[260px] lg:min-h-full overflow-hidden">
            {/* Flowing Organic Curved Transition on Left Boundary (Desktop) */}
            <svg
              viewBox="0 0 180 360"
              preserveAspectRatio="none"
              className="pointer-events-none hidden lg:block absolute -left-[2px] -top-[2px] h-[calc(100%+4px)] w-[132px] xl:w-[162px] z-20"
              aria-hidden="true"
            >
              {/* Soft pale mint organic silk layer */}
              <path
                d="M0 0 H158 C98 72, 64 178, 94 274 C106 312, 124 340, 148 360 H0 Z"
                fill="#D4F0E2"
                fillOpacity="0.68"
              />
              {/* Subtle translucent brand-green ribbon accent */}
              <path
                d="M0 0 H128 C74 82, 44 186, 72 282 C84 318, 100 342, 120 360 H0 Z"
                fill="#009747"
                fillOpacity="0.15"
              />
              {/* Clean white front curve seamlessly merging into left panel */}
              <path
                d="M0 0 H112 C56 80, 26 186, 56 286 C68 320, 84 344, 102 360 H0 Z"
                fill="#FFFFFF"
              />
            </svg>

            <div
              data-banner-photo-mask
              className="relative w-full h-full min-h-[220px] sm:min-h-[260px] lg:min-h-full overflow-hidden bg-[#E5F4ED]"
            >
              <div data-banner-photo-inner className="w-full h-full">
                <ClinicImage
                  src={ABOUT_IMAGES.bannerInterior}
                  alt={content.imageAlt}
                  className="w-full h-full object-cover"
                  objectPosition="center 52%"
                  eager
                />
              </div>
              {/* Subtle atmospheric brightening vignette on left seam */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#EAF7F1]/55 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

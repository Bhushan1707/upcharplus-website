import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import {
  HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG,
  HEALTH_PACKAGES_UI_LABELS_BY_LANG,
} from '../../config/healthPackagesByLang';
import { HEALTH_PACKAGES_IMAGES } from '../../config/healthPackagesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface PackagesHeroProps {
  onNavigateHome: () => void;
  onExplorePackages: () => void;
}

export const PackagesHero: React.FC<PackagesHeroProps> = ({
  onNavigateHome,
  onExplorePackages,
}) => {
  const { language } = useLanguage();
  const heroRef = useRef<HTMLElement | null>(null);
  const { breadcrumb, hero } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];
  const { breadcrumbAriaLabel } = HEALTH_PACKAGES_UI_LABELS_BY_LANG[language];

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const shapes = el.querySelectorAll('[data-ph-shape]');
      const crumb = el.querySelector('[data-ph-breadcrumb]');
      const eyebrow = el.querySelector('[data-ph-eyebrow]');
      const headingLines = el.querySelectorAll('[data-ph-heading-line]');
      const desc = el.querySelector('[data-ph-desc]');
      const buttons = el.querySelectorAll('[data-ph-btn]');
      const photoFrame = el.querySelector('[data-ph-photo-frame]');
      const photoInner = el.querySelector('[data-ph-photo-inner]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (shapes.length) {
        tl.fromTo(
          shapes,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.95, stagger: 0.08, clearProps: 'transform,opacity' },
          0
        );
      }

      if (crumb) {
        tl.fromTo(
          crumb,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.04
        );
      }

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity' },
          0.1
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          0.34
        );
      }

      if (buttons.length) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          0.46
        );
      }

      if (photoFrame) {
        tl.fromTo(
          photoFrame,
          { opacity: 0.2, y: 18 },
          { opacity: 1, y: 0, duration: 0.95, clearProps: 'transform,opacity' },
          0.14
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.06 },
          { scale: 1, duration: 1.15, ease: 'power2.out', clearProps: 'transform' },
          0.14
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="packages-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7FCF9] via-[#EEF9F4] to-[#E2F5EC] pb-18 lg:pb-22"
    >
      {/* Layered curved organic background shapes matching reference */}
      <svg
        data-ph-shape
        viewBox="0 0 1440 660"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <ellipse
          cx="1120"
          cy="290"
          rx="600"
          ry="430"
          fill="#CBEBDD"
          fillOpacity="0.62"
        />
        <path
          d="M0 460 C290 405, 550 455, 810 660 H0 Z"
          fill="#DCF3E9"
          fillOpacity="0.52"
        />
        <path
          d="M1440 330 C1245 395, 1105 495, 955 660 H1440 Z"
          fill="#079B50"
          fillOpacity="0.09"
        />
      </svg>

      <div className="upchar-container relative z-10 pt-5 sm:pt-7 lg:pt-8">
        {/* Breadcrumb Navigation */}
        <nav data-ph-breadcrumb aria-label={breadcrumbAriaLabel} className="mb-5 lg:mb-6">
          <ol className="flex items-center gap-1.5 text-[13px] font-medium text-[#56707E]">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#079B50] transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#079B50]" aria-hidden="true" />
                <span>{breadcrumb.homeLabel}</span>
              </a>
            </li>
            <li aria-hidden="true" className="text-[#8BA3B0]">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-[#102C50]">
              {breadcrumb.currentLabel}
            </li>
          </ol>
        </nav>

        {/* Generous Hero Composition (Left Copy + Right Large Organic-Masked Indian Family Photo) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] gap-10 lg:gap-10 xl:gap-12 items-center lg:min-h-[470px] xl:min-h-[510px]">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center">
            <div data-ph-eyebrow className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] rounded-full bg-[#079B50]" aria-hidden="true" />
              <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="packages-hero-heading"
              className="font-heading text-[clamp(2.25rem,3.35vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#102C50]"
            >
              <span className="heading-mask">
                <span data-ph-heading-line className="heading-line">
                  {hero.headingLine1}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-ph-heading-line className="heading-line text-[#079B50]">
                  {hero.headingLine2}
                </span>
              </span>
            </h1>

            <p
              data-ph-desc
              className="mt-5 text-[16px] lg:text-[17px] leading-[1.7] text-[#405765] max-w-[520px]"
            >
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-ph-btn
                onClick={onExplorePackages}
                className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[#B5DFCB] text-[#102C50] hover:bg-white hover:border-[#079B50] hover:text-[#079B50] px-7 py-3.5 text-[15px] font-semibold shadow-[0_6px_18px_rgba(16,44,80,0.06)] transition-[background-color,border-color,color,box-shadow] duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.15] text-[#079B50]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Large Sunlit Indian Family Photograph with Organic Mask */}
          <div className="relative">
            {/* Soft curved mint backing shape */}
            <div
              data-ph-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-5 top-4 -bottom-4 right-3 rounded-tl-[195px] rounded-tr-[40px] rounded-br-[116px] rounded-bl-[36px] bg-gradient-to-br from-[#BFEAD5] via-[#D8F3E5] to-[#98D9B8]/75 border border-white/80"
            />
            <div
              data-ph-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-4 -bottom-5 w-56 h-32 rounded-tl-[110px] rounded-br-[42px] bg-gradient-to-tl from-[#079B50]/20 via-[#159B91]/12 to-transparent"
            />

            <div data-ph-photo-frame className="relative z-10">
              <div className="rounded-tl-[88px] sm:rounded-tl-[154px] lg:rounded-tl-[196px] rounded-tr-[34px] rounded-br-[68px] lg:rounded-br-[106px] rounded-bl-[30px] overflow-hidden border-[3.5px] border-white/95 shadow-[0_24px_56px_rgba(16,44,80,0.12)] bg-[#E3F4EC] h-[310px] sm:h-[400px] lg:h-[465px] xl:h-[505px]">
                <div data-ph-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={HEALTH_PACKAGES_IMAGES[hero.imageKey]}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover"
                    objectPosition="72% 20%"
                    eager
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

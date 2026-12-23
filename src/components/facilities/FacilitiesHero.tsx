import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { FACILITIES_PAGE_CONTENT_BY_LANG, FACILITIES_UI_LABELS_BY_LANG } from '../../config/facilitiesByLang';
import { FACILITIES_IMAGES } from '../../config/facilitiesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface FacilitiesHeroProps {
  onNavigateHome: () => void;
  onExploreCentre: () => void;
}

export const FacilitiesHero: React.FC<FacilitiesHeroProps> = ({
  onNavigateHome,
  onExploreCentre,
}) => {
  const { language } = useLanguage();
  const heroRef = useRef<HTMLElement | null>(null);
  const { breadcrumb, hero } = FACILITIES_PAGE_CONTENT_BY_LANG[language];
  const { breadcrumbAriaLabel } = FACILITIES_UI_LABELS_BY_LANG[language];

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const shapes = el.querySelectorAll('[data-fh-shape]');
      const crumb = el.querySelector('[data-fh-breadcrumb]');
      const eyebrow = el.querySelector('[data-fh-eyebrow]');
      const headingLines = el.querySelectorAll('[data-fh-heading-line]');
      const desc = el.querySelector('[data-fh-desc]');
      const buttons = el.querySelectorAll('[data-fh-btn]');
      const photoFrame = el.querySelector('[data-fh-photo-frame]');
      const photoInner = el.querySelector('[data-fh-photo-inner]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (shapes.length) {
        tl.fromTo(
          shapes,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 1.0, stagger: 0.08, clearProps: 'transform,opacity' },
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
          { scale: 1.07 },
          { scale: 1, duration: 1.2, ease: 'power2.out', clearProps: 'transform' },
          0.14
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="facilities-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4FBF8] via-[#ECF8F3] to-[#E3F5ED] pb-16 lg:pb-20"
    >
      {/* Organic layered mint background curves matching reference */}
      <svg
        data-fh-shape
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <ellipse
          cx="1110"
          cy="280"
          rx="580"
          ry="410"
          fill="#CFECE0"
          fillOpacity="0.65"
        />
        <path
          d="M0 440 C280 385, 530 435, 790 620 H0 Z"
          fill="#DCF3E8"
          fillOpacity="0.55"
        />
        <path
          d="M1440 310 C1255 375, 1110 475, 965 620 H1440 Z"
          fill="#079B55"
          fillOpacity="0.09"
        />
      </svg>

      <div className="upchar-container relative z-10 pt-5 sm:pt-7 lg:pt-8">
        {/* SECTION 2: Breadcrumb Navigation */}
        <nav data-fh-breadcrumb aria-label={breadcrumbAriaLabel} className="mb-5 lg:mb-6">
          <ol className="flex items-center gap-1.5 text-[13px] font-medium text-[#56707E]">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#079B55] transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#079B55]" aria-hidden="true" />
                <span>{breadcrumb.homeLabel}</span>
              </a>
            </li>
            <li aria-hidden="true" className="text-[#8BA3B0]">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-[#102A50]">
              {breadcrumb.currentLabel}
            </li>
          </ol>
        </nav>

        {/* SECTION 3: Expanded 45:55 Hero Composition (500–580px desktop height) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,47%)_minmax(0,53%)] gap-10 lg:gap-10 xl:gap-12 items-center lg:min-h-[440px] xl:min-h-[475px]">
          {/* Left Text Column */}
          <div className="flex flex-col justify-center">
            <div data-fh-eyebrow className="inline-flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[2px] rounded-full bg-[#079B55]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#079B55]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="facilities-hero-heading"
              className="font-heading text-[clamp(2.15rem,3.05vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.028em] text-[#102A50]"
            >
              <span className="heading-mask">
                <span data-fh-heading-line className="heading-line">
                  {hero.headingLine1}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-fh-heading-line className="heading-line text-[#079B55]">
                  {hero.headingLine2}
                </span>
              </span>
            </h1>

            <p
              data-fh-desc
              className="mt-5 text-[16px] lg:text-[17px] leading-[1.68] text-[#405765] max-w-[500px]"
            >
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-fh-btn
                onClick={onExploreCentre}
                className="inline-flex items-center gap-2 rounded-full bg-white/88 backdrop-blur-md border border-[#B5DFCB] text-[#102A50] hover:bg-white hover:border-[#079B55] hover:text-[#079B55] px-7 py-3.5 text-[15px] font-semibold shadow-[0_6px_18px_rgba(16,42,80,0.06)] transition-[background-color,border-color,color,box-shadow] duration-250 cursor-pointer whitespace-nowrap"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.15] text-[#079B55]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Prominent Reception Photograph (55%) */}
          <div className="relative">
            {/* Soft green organic backing shape */}
            <div
              data-fh-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-5 top-4 -bottom-4 right-3 rounded-tl-[185px] rounded-tr-[40px] rounded-br-[110px] rounded-bl-[36px] bg-gradient-to-br from-[#BFEAD5] via-[#D8F3E5] to-[#98D9B8]/75 border border-white/80"
            />
            <div
              data-fh-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-4 -bottom-5 w-56 h-32 rounded-tl-[110px] rounded-br-[42px] bg-gradient-to-tl from-[#079B55]/22 via-[#159B94]/12 to-transparent"
            />

            <div data-fh-photo-frame className="relative z-10">
              <div className="rounded-tl-[84px] sm:rounded-tl-[148px] lg:rounded-tl-[188px] rounded-tr-[34px] rounded-br-[64px] lg:rounded-br-[100px] rounded-bl-[30px] overflow-hidden border-[3.5px] border-white/95 shadow-[0_24px_56px_rgba(16,42,80,0.12)] bg-[#E3F4EC] h-[300px] sm:h-[390px] lg:h-[440px] xl:h-[480px]">
                <div data-fh-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={FACILITIES_IMAGES.heroReception}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover"
                    objectPosition="center center"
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

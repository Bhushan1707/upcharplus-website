import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, Globe, Home } from 'lucide-react';
import type { FaqLanguage, FaqLocaleContent } from '../../config/faqData';
import { FAQ_IMAGES } from '../../config/faqAssets';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface FaqHeroProps {
  content: FaqLocaleContent;
  language: FaqLanguage;
  onChangeLanguage: (lang: FaqLanguage) => void;
  onNavigateHome: () => void;
  onContactUs: () => void;
}

const LANGUAGES: Array<{ code: FaqLanguage; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const FaqHero: React.FC<FaqHeroProps> = ({
  content,
  language,
  onChangeLanguage,
  onNavigateHome,
  onContactUs,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { breadcrumb, hero } = content;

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
          { opacity: 1, scale: 1, duration: 0.85, stagger: 0.08, clearProps: 'transform,opacity' },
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
          0.08
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.12,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
          0.32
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
          0.44
        );
      }

      if (photoFrame) {
        tl.fromTo(
          photoFrame,
          { clipPath: 'inset(0 0 0 14%)', opacity: 0.35 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 0.92,
            clearProps: 'clipPath,opacity',
          },
          0.14
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.07 },
          { scale: 1, duration: 1.08, ease: 'power2.out', clearProps: 'transform' },
          0.14
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="faq-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FDFA] via-[#EEF9F4] to-[#E2F5EC] pb-14 lg:pb-16"
    >
      {/* Layered Soft Mint Organic Curves Matching Reference */}
      <svg
        data-fh-shape
        viewBox="0 0 1440 580"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <ellipse
          cx="1110"
          cy="265"
          rx="580"
          ry="390"
          fill="#CBEBDD"
          fillOpacity="0.6"
        />
        <path
          d="M0 420 C280 370, 560 415, 840 580 H0 Z"
          fill="#DCF3E8"
          fillOpacity="0.5"
        />
        <path
          d="M1440 285 C1245 350, 1100 445, 955 580 H1440 Z"
          fill="#079B50"
          fillOpacity="0.1"
        />
      </svg>

      <div className="upchar-container relative z-10 pt-5 sm:pt-7 lg:pt-8">
        {/* Top Row: Minimal Breadcrumb + EN / MR / HI Language Switcher */}
        <div
          data-fh-breadcrumb
          className="flex flex-wrap items-center justify-between gap-3 mb-6 lg:mb-7"
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-[13px] font-medium text-[#536477]">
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
              <li aria-hidden="true" className="text-[#8CA3B0]">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-[#079B50]">
                {breadcrumb.currentLabel}
              </li>
            </ol>
          </nav>

          <div
            role="group"
            aria-label="FAQ page language selector"
            className="inline-flex items-center gap-1 rounded-full bg-white/92 backdrop-blur-md border border-[#D4E8DF] px-2 py-0.5 shadow-[0_2px_10px_rgba(16,43,80,0.05)]"
          >
            <Globe className="w-3.5 h-3.5 text-[#006B52] ml-0.5 mr-0.5 shrink-0" aria-hidden="true" />
            {LANGUAGES.map((item) => {
              const isActive = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  aria-pressed={isActive}
                  className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#079B50] text-white shadow-xs'
                      : 'text-[#395567] hover:text-[#079B50]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,44%)_minmax(0,56%)] gap-9 lg:gap-10 xl:gap-12 items-center lg:min-h-[430px] xl:min-h-[465px]">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center">
            <div data-fh-eyebrow className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] rounded-full bg-[#079B50]" aria-hidden="true" />
              <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="faq-hero-heading"
              className="font-heading text-[clamp(2.35rem,3.6vw,3.55rem)] font-bold leading-[1.1] tracking-[-0.026em] text-[#102B50]"
            >
              <span className="heading-mask">
                <span data-fh-heading-line className="heading-line">
                  {hero.headingLine1}
                </span>
              </span>
              <span className="heading-mask">
                <span data-fh-heading-line className="heading-line text-[#079B50]">
                  {hero.headingLine2}
                </span>
              </span>
            </h1>

            <p
              data-fh-desc
              className="mt-5 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#536477] max-w-[500px]"
            >
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                data-fh-btn
                onClick={onContactUs}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/92 backdrop-blur-md border border-[#B5DFCB] text-[#102B50] hover:bg-white hover:border-[#079B50] hover:text-[#079B50] px-7 py-3.5 text-[14.5px] font-semibold shadow-[0_6px_18px_rgba(16,43,80,0.06)] transition-[background-color,border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.15] text-[#079B50]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Large Editorial Doctor-Patient Consultation Photograph */}
          <div className="relative">
            {/* Soft Mint Organic Ribbon Arc Behind Photo */}
            <div
              data-fh-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-5 top-3 -bottom-4 right-3 rounded-tl-[190px] rounded-tr-[38px] rounded-br-[116px] rounded-bl-[34px] bg-gradient-to-br from-[#BFEAD5] via-[#D8F3E5] to-[#98D9B8]/75 border border-white/80"
            />
            <div
              data-fh-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-4 -bottom-5 w-56 h-32 rounded-tl-[110px] rounded-br-[42px] bg-gradient-to-tl from-[#079B50]/20 via-[#006B52]/12 to-transparent"
            />

            <div data-fh-photo-frame className="relative z-10">
              <div className="rounded-tl-[84px] sm:rounded-tl-[150px] lg:rounded-tl-[192px] rounded-tr-[32px] rounded-br-[68px] lg:rounded-br-[106px] rounded-bl-[28px] overflow-hidden border-[3.5px] border-white/95 shadow-[0_24px_56px_rgba(16,43,80,0.12)] bg-[#E3F4EC] h-[270px] sm:h-[365px] lg:h-[420px] xl:h-[450px]">
                <div data-fh-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={FAQ_IMAGES.heroConsultation}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover scale-[1.14] origin-top"
                    objectPosition="50% 14%"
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

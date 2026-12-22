import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ChevronRight, Globe } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticsLanguage,
  type DiagnosticsLocaleContent,
} from '../../config/diagnosticsData';
import { DIAGNOSTIC_IMAGES } from '../../config/diagnosticsAssets';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface DiagnosticsHeroProps {
  content: DiagnosticsLocaleContent['hero'];
  language: DiagnosticsLanguage;
  onChangeLanguage: (lang: DiagnosticsLanguage) => void;
  onNavigateHome: () => void;
  onExploreDiagnostics: () => void;
}

const LANGUAGES: { code: DiagnosticsLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const DiagnosticsHero: React.FC<DiagnosticsHeroProps> = ({
  content,
  language,
  onChangeLanguage,
  onNavigateHome,
  onExploreDiagnostics,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const shapes = el.querySelectorAll('[data-dh-shape]');
      const breadcrumb = el.querySelector('[data-dh-breadcrumb]');
      const headingLines = el.querySelectorAll('[data-dh-heading-line]');
      const desc = el.querySelector('[data-dh-desc]');
      const buttons = el.querySelectorAll('[data-dh-btn]');
      const photoMask = el.querySelector('[data-dh-photo-mask]');
      const photoInner = el.querySelector('[data-dh-photo-inner]');

      const tl = gsap.timeline({
        defaults: { ease: diagnosticMotion.easing.standard },
      });

      if (shapes.length) {
        tl.fromTo(
          shapes,
          { opacity: 0 },
          { opacity: 1, duration: 0.9, stagger: 0.08, clearProps: 'opacity' },
          0
        );
      }

      if (breadcrumb) {
        tl.fromTo(
          breadcrumb,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.04
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: diagnosticMotion.duration.heading,
            stagger: diagnosticMotion.stagger.headingLines,
            ease: diagnosticMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.1
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.paragraph,
            clearProps: 'transform,opacity',
          },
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
          0.48
        );
      }

      if (photoMask) {
        tl.fromTo(
          photoMask,
          { clipPath: 'inset(0 0 0 18%)', opacity: 0.35 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
          },
          0.14
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.07 },
          {
            scale: 1,
            duration: diagnosticMotion.duration.image,
            ease: diagnosticMotion.easing.image,
            clearProps: 'transform',
          },
          0.14
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="diagnostics-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F3FBF8] via-[#ECF8F3] to-[#E2F4EC] pb-14 lg:pb-16"
    >
      {/* Large layered organic mint-green arcs matching reference composition */}
      <svg
        data-dh-shape
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <ellipse
          cx="1090"
          cy="220"
          rx="520"
          ry="340"
          fill="#CFECE0"
          fillOpacity="0.62"
        />
        <path
          d="M0 360 C260 310, 480 355, 720 480 H0 Z"
          fill="#DCF3E8"
          fillOpacity="0.52"
        />
        <path
          d="M1440 245 C1270 290, 1135 375, 995 480 H1440 Z"
          fill="#009747"
          fillOpacity="0.09"
        />
      </svg>

      <div className="upchar-container relative z-10 pt-7 sm:pt-9 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center lg:min-h-[370px] xl:min-h-[400px]">
          {/* Left Content Column (6 cols so 2-line H1 never wraps to 3 lines on desktop) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Breadcrumb + Language Switcher Row */}
            <div
              data-dh-breadcrumb
              className="flex flex-wrap items-center justify-between gap-3 mb-4 max-w-[560px]"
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

              <div
                role="group"
                aria-label="Page language selector"
                className="inline-flex items-center gap-1 rounded-full bg-white/92 border border-[#D4E8DF] px-2 py-0.5 shadow-[0_2px_8px_rgba(9,37,74,0.04)]"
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

            {/* Masked 2-Line Hero Heading */}
            <h1
              id="diagnostics-hero-heading"
              className="font-heading text-[clamp(2.15rem,3.3vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.028em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-dh-heading-line className="heading-line">
                  {content.headingLine1}
                </span>
              </span>
              <span className="heading-mask">
                <span data-dh-heading-line className="heading-line text-[#009747]">
                  {content.headingLine2}
                </span>
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p
              data-dh-desc
              className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#405765] max-w-[520px]"
            >
              {content.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-dh-btn
                onClick={onExploreDiagnostics}
                className="inline-flex items-center gap-2 rounded-full bg-white/88 backdrop-blur-md border border-[#B7DFCC] text-[#008643] hover:bg-white hover:border-[#009747] hover:text-[#00733B] px-6 py-3 text-[14.5px] font-semibold shadow-[0_6px_18px_rgba(9,37,74,0.05)] transition-[background-color,border-color,color,box-shadow] duration-250 cursor-pointer whitespace-nowrap"
              >
                <span>{content.secondaryCta}</span>
                <ArrowDown className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Organic Rounded Diagnostic Room Photograph (6 cols) */}
          <div className="lg:col-span-6 relative">
            {/* Soft mint-green organic backing layer */}
            <div
              data-dh-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 top-3 -bottom-3 right-3 rounded-tl-[160px] rounded-tr-[36px] rounded-br-[96px] rounded-bl-[32px] bg-gradient-to-br from-[#C8ECD9] via-[#DCF4E8] to-[#A9DEC3]/75 border border-white/75"
            />
            {/* Lower-right curved accent */}
            <div
              data-dh-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-3 -bottom-4 w-48 h-28 rounded-tl-[96px] rounded-br-[36px] bg-gradient-to-tl from-[#009747]/20 via-[#1AB16A]/12 to-transparent"
            />

            <div data-dh-photo-mask className="relative z-10">
              <div className="rounded-tl-[72px] sm:rounded-tl-[136px] lg:rounded-tl-[168px] rounded-tr-[32px] rounded-br-[56px] lg:rounded-br-[88px] rounded-bl-[28px] overflow-hidden border-[3px] border-white/95 shadow-[0_22px_50px_rgba(9,37,74,0.11)] bg-[#E3F4EC] aspect-[16/9.6] lg:aspect-[16/9]">
                <div data-dh-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={DIAGNOSTIC_IMAGES.heroRoom}
                    alt={content.imageAlt}
                    className="w-full h-full object-cover"
                    objectPosition="center 55%"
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

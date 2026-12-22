import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, Globe, Phone } from 'lucide-react';
import {
  SERVICES_IMAGES,
  servicePageMotion,
  type ServicesLanguage,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface ServicesHeroProps {
  content: ServicesLocaleContent['hero'];
  language: ServicesLanguage;
  onChangeLanguage: (lang: ServicesLanguage) => void;
  onNavigateHome: () => void;
  onContactUs: () => void;
}

const LANGUAGES: { code: ServicesLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const ServicesHero: React.FC<ServicesHeroProps> = ({
  content,
  language,
  onChangeLanguage,
  onNavigateHome,
  onContactUs,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const breadcrumb = el.querySelector('[data-sh-breadcrumb]');
      const headingLines = el.querySelectorAll('[data-sh-heading-line]');
      const paragraphs = el.querySelectorAll('[data-sh-paragraph]');
      const buttons = el.querySelectorAll('[data-sh-btn]');
      const photoMask = el.querySelector('[data-sh-photo-mask]');
      const photoInner = el.querySelector('[data-sh-photo-inner]');
      const shapes = el.querySelectorAll('[data-sh-shape]');

      const tl = gsap.timeline({
        defaults: { ease: servicePageMotion.easing.standard },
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
          { yPercent: 106, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: servicePageMotion.stagger.headingLines,
            ease: servicePageMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.1
        );
      }

      if (paragraphs.length) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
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
          0.5
        );
      }

      if (photoMask) {
        tl.fromTo(
          photoMask,
          { clipPath: 'inset(0 0 0 18%)', opacity: 0.4 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 1.0,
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
            duration: 1.15,
            ease: servicePageMotion.easing.image,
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
      aria-labelledby="services-page-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4FBF8] via-[#EDF9F3] to-[#E2F4EC] pb-14 lg:pb-16"
    >
      {/* Subtle layered organic mint waves behind hero */}
      <svg
        data-sh-shape
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <path
          d="M0 330 C240 285, 430 345, 680 480 H0 Z"
          fill="#DCF3E7"
          fillOpacity="0.58"
        />
        <path
          d="M1440 240 C1280 275, 1140 365, 980 480 H1440 Z"
          fill="#009747"
          fillOpacity="0.1"
        />
      </svg>

      <div className="upchar-container relative z-10 pt-7 sm:pt-9 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center lg:min-h-[380px] xl:min-h-[415px]">
          {/* Left Content Column (~42% -> 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Breadcrumb + Language Switcher Row */}
            <div
              data-sh-breadcrumb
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

            {/* Masked 2-Line Main H1 */}
            <h1
              id="services-page-heading"
              className="font-heading text-[clamp(2.25rem,3.6vw,3.45rem)] font-bold leading-[1.1] tracking-[-0.028em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-sh-heading-line className="heading-line">
                  {content.headingLine1}
                </span>
              </span>
              <span className="heading-mask">
                <span data-sh-heading-line className="heading-line text-[#009747]">
                  {content.headingLine2}
                </span>
              </span>
            </h1>

            {/* Supporting Paragraphs */}
            <p
              data-sh-paragraph
              className="mt-4 text-[15.5px] lg:text-[16px] font-medium leading-[1.58] text-[#1A3955] max-w-[490px]"
            >
              {content.leadParagraph}
            </p>
            <p
              data-sh-paragraph
              className="mt-2.5 text-[14.5px] lg:text-[15px] leading-[1.6] text-[#4C6573] max-w-[490px]"
            >
              {content.supportingParagraph}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-sh-btn
                onClick={onContactUs}
                className="inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-[#B9E1CE] text-[#09254A] hover:bg-white hover:border-[#009747] hover:text-[#008543] px-6 py-3 text-[14px] font-semibold shadow-[0_6px_18px_rgba(9,37,74,0.05)] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-4 h-4 stroke-[2] text-[#009747]" aria-hidden="true" />
                <span>{content.secondaryButton}</span>
              </button>
            </div>
          </div>

          {/* Right Diagnostic Room Photograph with Organic Curved Frame (~58% -> 7 cols) */}
          <div className="lg:col-span-7 relative">
            {/* Soft layered mint-green organic shape behind photo */}
            <div
              data-sh-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 top-3 -bottom-3 right-3 rounded-tl-[180px] rounded-tr-[32px] rounded-br-[90px] rounded-bl-[32px] bg-gradient-to-br from-[#CBEFDE] via-[#DDF5E9] to-[#AEE2C8]/75 border border-white/70"
            />
            {/* Secondary translucent green swoosh lower-right */}
            <div
              data-sh-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-3 -bottom-4 w-44 h-28 rounded-tl-[90px] rounded-br-[36px] bg-gradient-to-tl from-[#009747]/22 via-[#1AB16A]/14 to-transparent"
            />

            <div data-sh-photo-mask className="relative z-10">
              <div className="rounded-tl-[72px] sm:rounded-tl-[140px] lg:rounded-tl-[175px] rounded-tr-[28px] rounded-br-[56px] lg:rounded-br-[84px] rounded-bl-[24px] overflow-hidden border-[3px] border-white/95 shadow-[0_22px_50px_rgba(9,37,74,0.11)] bg-[#E3F4EC] aspect-[16/9.6] lg:aspect-[16/9]">
                <div data-sh-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={SERVICES_IMAGES.heroDiagnosticRoom}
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

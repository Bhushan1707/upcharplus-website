import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, Globe, Home, Phone } from 'lucide-react';
import {
  contactConfig,
  normalizeDialableNumber,
  type ContactLanguage,
  type ContactLocaleContent,
} from '../../config/contactConfig';
import { SITE_IMAGES } from '../../config/siteContent';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface ContactHeroProps {
  content: ContactLocaleContent;
  language: ContactLanguage;
  onChangeLanguage: (lang: ContactLanguage) => void;
  onNavigateHome: () => void;
  onCallUsFallback: () => void;
}

const LANGUAGES: Array<{ code: ContactLanguage; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const ContactHero: React.FC<ContactHeroProps> = ({
  content,
  language,
  onChangeLanguage,
  onNavigateHome,
  onCallUsFallback,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { breadcrumb, hero } = content;
  const dialablePhone = normalizeDialableNumber(contactConfig.phone);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const shapes = el.querySelectorAll('[data-ch-shape]');
      const crumb = el.querySelector('[data-ch-breadcrumb]');
      const eyebrow = el.querySelector('[data-ch-eyebrow]');
      const headingLines = el.querySelectorAll('[data-ch-heading-line]');
      const desc = el.querySelector('[data-ch-desc]');
      const buttons = el.querySelectorAll('[data-ch-btn]');
      const photoFrame = el.querySelector('[data-ch-photo-frame]');
      const photoInner = el.querySelector('[data-ch-photo-inner]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (shapes.length) {
        tl.fromTo(
          shapes,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.72, stagger: 0.08, clearProps: 'transform,opacity' },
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
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.48, clearProps: 'transform,opacity' },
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
            duration: 0.68,
            stagger: 0.11,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.56, clearProps: 'transform,opacity' },
          0.3
        );
      }

      if (buttons.length) {
        tl.fromTo(
          buttons,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          0.4
        );
      }

      if (photoFrame) {
        tl.fromTo(
          photoFrame,
          { clipPath: 'inset(0 0 0 14%)', opacity: 0.35 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 0.85,
            clearProps: 'clipPath,opacity',
          },
          0.14
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.07 },
          { scale: 1, duration: 1.0, ease: 'power2.out', clearProps: 'transform' },
          0.14
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F9FEFB] via-[#EFFAF4] to-[#E2F5EC] pb-12 lg:pb-16"
    >
      {/* Layered Soft Mint Organic Background Curves & Decorative Plus Matching Reference */}
      <svg
        data-ch-shape
        viewBox="0 0 1440 580"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <ellipse
          cx="1120"
          cy="250"
          rx="590"
          ry="390"
          fill="#CBEBDD"
          fillOpacity="0.6"
        />
        <path
          d="M0 430 C300 375, 580 420, 860 580 H0 Z"
          fill="#DCF3E8"
          fillOpacity="0.55"
        />
        <path
          d="M1440 285 C1245 355, 1095 450, 960 580 H1440 Z"
          fill="#079B50"
          fillOpacity="0.09"
        />
      </svg>

      {/* Subtle Soft Mint Plus Accent Bottom-Left */}
      <svg
        data-ch-shape
        viewBox="0 0 110 110"
        fill="none"
        className="pointer-events-none hidden lg:block absolute left-4 bottom-6 w-24 h-24 text-[#D2F0E2] opacity-80 z-0"
        aria-hidden="true"
      >
        <rect x="38" y="8" width="34" height="94" rx="12" fill="currentColor" />
        <rect x="8" y="38" width="94" height="34" rx="12" fill="currentColor" />
      </svg>

      <div className="upchar-container relative z-10 pt-5 sm:pt-7 lg:pt-8">
        {/* Top Row: Minimal Breadcrumb + EN / MR / HI Language Selector */}
        <div
          data-ch-breadcrumb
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
            aria-label="Contact page language selector"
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
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,44%)_minmax(0,56%)] gap-9 lg:gap-10 xl:gap-12 items-center lg:min-h-[420px] xl:min-h-[450px]">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center">
            <div data-ch-eyebrow className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] rounded-full bg-[#079B50]" aria-hidden="true" />
              <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="contact-hero-heading"
              className="font-heading text-[clamp(2.35rem,3.6vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.026em] text-[#102B50]"
            >
              <span className="heading-mask">
                <span data-ch-heading-line className="heading-line">
                  {hero.headingLine1}
                </span>
              </span>
              <span className="heading-mask">
                <span data-ch-heading-line className="heading-line text-[#079B50]">
                  {hero.headingLine2}
                </span>
              </span>
            </h1>

            <p
              data-ch-desc
              className="mt-5 text-[15.5px] lg:text-[16px] leading-[1.68] text-[#536477] max-w-[495px]"
            >
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              {dialablePhone ? (
                <a
                  href={`tel:${dialablePhone}`}
                  data-ch-btn
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#9FD9BC] text-[#006B52] hover:bg-white hover:border-[#079B50] hover:text-[#079B50] px-7 py-3.5 text-[14.5px] font-semibold shadow-[0_6px_18px_rgba(16,43,80,0.06)] transition-[background-color,border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 stroke-[2.15] text-[#079B50]" aria-hidden="true" />
                  <span>{hero.callUsCta}</span>
                </a>
              ) : (
                <button
                  type="button"
                  data-ch-btn
                  onClick={onCallUsFallback}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#9FD9BC] text-[#006B52] hover:bg-white hover:border-[#079B50] hover:text-[#079B50] px-7 py-3.5 text-[14.5px] font-semibold shadow-[0_6px_18px_rgba(16,43,80,0.06)] transition-[background-color,border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 stroke-[2.15] text-[#079B50]" aria-hidden="true" />
                  <span>{hero.callUsCta}</span>
                </button>
              )}

            </div>
          </div>

          {/* Right Large Modern Clinic Reception Photograph */}
          <div className="relative">
            {/* Soft Mint Organic Backdrop Matching Reference */}
            <div
              data-ch-shape
              aria-hidden="true"
              className="hidden sm:block absolute -left-5 top-3 -bottom-4 right-3 rounded-tl-[190px] rounded-tr-[36px] rounded-br-[100px] rounded-bl-[32px] bg-gradient-to-br from-[#C2ECD7] via-[#DDF5EA] to-[#98D9B8]/70 border border-white/80"
            />
            <div
              data-ch-shape
              aria-hidden="true"
              className="hidden lg:block absolute -right-4 -bottom-5 w-52 h-28 rounded-tl-[100px] rounded-br-[40px] bg-gradient-to-tl from-[#079B50]/18 via-[#006B52]/10 to-transparent"
            />

            <div data-ch-photo-frame className="relative z-10">
              <div className="rounded-tl-[80px] sm:rounded-tl-[148px] lg:rounded-tl-[188px] rounded-tr-[30px] rounded-br-[64px] lg:rounded-br-[96px] rounded-bl-[26px] overflow-hidden border-[3.5px] border-white/95 shadow-[0_24px_54px_rgba(16,43,80,0.12)] bg-[#E3F4EC] h-[255px] sm:h-[355px] lg:h-[405px] xl:h-[435px]">
                <div data-ch-photo-inner className="w-full h-full">
                  <ClinicImage
                    src={SITE_IMAGES.heroReception}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover"
                    objectPosition="62% 45%"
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

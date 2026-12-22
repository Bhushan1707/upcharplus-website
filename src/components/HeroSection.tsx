import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Users } from 'lucide-react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { SITE_IMAGES } from '../config/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedHeading, prefersReducedMotion } from './motion/MotionPrimitives';
import { UpcharLogo } from './UpcharLogo';
import { ClinicImage } from './MedicalVisuals';
import { QuickServicesStrip } from './QuickServicesStrip';

interface HeroSectionProps {
  onMeetDoctors: () => void;
  onSelectQuickService: (serviceValue: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onMeetDoctors,
  onSelectQuickService,
}) => {
  const { language } = useLanguage();
  const hero = HOME_CONTENT_BY_LANG[language].hero;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-hero-eyebrow]');
      const desc = el.querySelector('[data-hero-desc]');
      const ctas = el.querySelectorAll('[data-hero-cta]');
      const photoClip = el.querySelector('[data-hero-photo-clip]');
      const photoImg = el.querySelector('[data-hero-photo-img]');
      const wallLogo = el.querySelector('[data-hero-wall-logo]');
      const strip = el.querySelector('[data-hero-strip]');
      const stripItems = el.querySelectorAll('[data-hero-strip-item]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.48, clearProps: 'transform,opacity' },
          0.1
        );
      }
      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.58, clearProps: 'transform,opacity' },
          0.32
        );
      }
      if (ctas.length) {
        tl.fromTo(
          ctas,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.09, clearProps: 'transform,opacity' },
          0.44
        );
      }
      if (photoClip) {
        tl.fromTo(
          photoClip,
          { opacity: 0.35, scale: 1.03 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.88,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }
      if (wallLogo) {
        tl.fromTo(
          wallLogo,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          0.46
        );
      }
      if (strip) {
        tl.fromTo(
          strip,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          0.54
        );
      }
      if (stripItems.length) {
        tl.fromTo(
          stripItems,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, clearProps: 'transform,opacity' },
          0.66
        );
      }

      // Gentle desktop scroll parallax on hero reception photograph
      if (photoImg && window.innerWidth >= 1024) {
        gsap.to(photoImg, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-x-clip bg-hero-gradient lg:min-h-[calc(100svh-80px)] flex flex-col justify-center pt-5 lg:pt-4 pb-5 lg:pb-6"
    >
      {/* Hidden SVG ClipPath definition for the organic curved reception photo mask on desktop */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="upchar-hero-organic-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.31,0 L 1,0 L 1,1 L 0,1 C 0.085,0.89 0.128,0.72 0.142,0.49 C 0.158,0.22 0.205,0.02 0.31,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle mint-green ambient background layers */}
      <svg
        viewBox="0 0 1440 680"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroBgMintSoft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#EDF9F3" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#DFF4EA" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <rect width="1440" height="680" fill="url(#heroBgMintSoft)" />
        {/* Gentle ambient curve sweeping beneath left column */}
        <path
          d="M0 440 C260 510, 560 470, 920 560 C1150 615, 1320 630, 1440 595 L1440 680 L0 680 Z"
          fill="#DCF3E9"
          opacity="0.58"
        />
      </svg>

      {/* Main Hero Composition Wrapper */}
      <div className="relative z-10 w-full">
        {/* Desktop Canvas: ~40% Left Content + ~60% Right Organic Image Composition */}
        <div className="relative w-full lg:h-[clamp(560px,calc(100svh-142px),740px)] flex flex-col lg:block">
          {/* RIGHT IMAGE LAYER (Desktop: spans right 68% flush to right edge; Mobile: stacks naturally below buttons) */}
          <div className="order-2 lg:order-none relative mt-8 lg:mt-0 px-[var(--container-gutter)] lg:px-0 lg:absolute lg:top-0 lg:bottom-0 lg:right-0 lg:w-[68%] xl:w-[67%] z-10">
            {/* Soft layered mint-green crescent curve hugging the upper-left arch of the photo */}
            <svg
              viewBox="0 0 1000 700"
              fill="none"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute -top-2 bottom-0 left-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroMintCrescent" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8EDFB9" stopOpacity="0.62" />
                  <stop offset="55%" stopColor="#C8F0DD" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#E6F8EF" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M 325,0 C 195,8 135,155 118,350 C 108,465 92,555 56,635 L 185,635 C 180,450 205,190 360,15 Z"
                fill="url(#heroMintCrescent)"
              />
            </svg>

            {/* Clipped Reception Photograph Container */}
            <div
              data-hero-photo-clip
              className="relative z-10 hero-organic-mask h-[260px] sm:h-[380px] lg:h-full w-full shadow-[0_20px_52px_rgba(9,37,74,0.1)]"
            >
              <div
                data-hero-photo-img
                className="relative w-full h-[108%] -top-[4%]"
              >
                <ClinicImage
                  src={SITE_IMAGES.heroReception}
                  alt="Upchar PLUS Polyclinic and Diagnostic Center modern luxury wooden reception desk and sunlit lobby"
                  eager
                  className="w-full h-full object-cover"
                  objectPosition="center 52%"
                />

                {/* Authentic composited Upchar PLUS wall signage centered on the backlit white feature wall */}
                <div
                  data-hero-wall-logo
                  className="flex absolute left-[44%] right-[11%] top-[23%] sm:top-[24%] lg:top-[25%] items-center justify-center pointer-events-none"
                >
                  <UpcharLogo variant="wall" />
                </div>
              </div>
            </div>

            {/* Subtle vibrant two-layer emerald green organic wave at the lower-right corner */}
            <svg
              viewBox="0 0 420 340"
              fill="none"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute right-0 -bottom-14 w-[280px] xl:w-[340px] 2xl:w-[400px] h-[250px] xl:h-[300px] 2xl:h-[340px] z-20"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroEmeraldBack" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#77DFA9" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#1DB869" stopOpacity="0.62" />
                </linearGradient>
                <linearGradient id="heroEmeraldFront" x1="15%" y1="100%" x2="95%" y2="10%">
                  <stop offset="0%" stopColor="#65D69A" />
                  <stop offset="52%" stopColor="#18B462" />
                  <stop offset="100%" stopColor="#0BA052" />
                </linearGradient>
              </defs>
              {/* Translucent secondary soft green sweep behind main wave */}
              <path
                d="M 40,340 C 120,275 185,245 255,165 C 315,96 365,45 420,18 L 420,340 Z"
                fill="url(#heroEmeraldBack)"
              />
              {/* Crisp foreground healthcare green curve matching reference */}
              <path
                d="M 105,340 C 175,280 230,248 292,162 C 340,95 375,58 420,36 L 420,340 Z"
                fill="url(#heroEmeraldFront)"
              />
            </svg>
          </div>

          {/* LEFT CONTENT COLUMN (~40% desktop width, vertically centered above the glass panel) */}
          <div className="order-1 lg:order-none relative z-20 upchar-container lg:h-full flex items-center">
            <div className="w-full lg:w-[42%] xl:w-[41%] lg:pb-12">
              {/* Introductory Label with green accent rule matching reference */}
              <div
                data-hero-eyebrow
                className="inline-flex items-center gap-3 mb-3.5"
              >
                <span className="w-6 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[12.5px] md:text-[13.5px] font-bold tracking-[0.18em] text-[#09254A] uppercase">
                  {hero.eyebrow}
                </span>
              </div>

              {/* Main Display Heading */}
              <AnimatedHeading
                as="h1"
                immediate
                delay={0.14}
                className="font-heading text-[38px] sm:text-[48px] lg:text-[52px] xl:text-[62px] 2xl:text-[72px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#09254A]"
                lines={[
                  { text: hero.headingLine1, className: 'text-[#09254A]' },
                  {
                    text: hero.headingLine2,
                    className: 'text-[#009747]',
                    heartAccent: true,
                  },
                ]}
              />

              {/* Supporting Paragraph */}
              <p
                data-hero-desc
                className="mt-4 xl:mt-5 text-[15px] md:text-[16px] xl:text-[17px] leading-[1.64] text-[#3E5566] max-w-[465px] xl:max-w-[500px]"
              >
                {hero.description}
              </p>

              {/* Action Buttons */}
              <div className="mt-6 xl:mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  data-hero-cta
                  onClick={onMeetDoctors}
                  className="btn-secondary-outline inline-flex items-center gap-2.5 px-5 xl:px-6 py-3.5 text-[14px] xl:text-[15px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#09254A]" />
                  <span>{hero.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Glassmorphism Services Panel overlapping lower hero edge */}
      <QuickServicesStrip onSelectService={onSelectQuickService} />
    </section>
  );
};

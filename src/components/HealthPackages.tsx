import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion } from './motion/MotionPrimitives';
import { PackageCard } from './PackageCard';

gsap.registerPlugin(ScrollTrigger);

interface HealthPackagesProps {
  onSelectPackage: (serviceValue: string) => void;
}

export const HealthPackages: React.FC<HealthPackagesProps> = ({ onSelectPackage }) => {
  const { language } = useLanguage();
  const packagesContent = HOME_CONTENT_BY_LANG[language].packages;
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [snapIndex, setSnapIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(3);

  const canSlidePrev = snapIndex > 0;
  const canSlideNext = snapIndex < Math.max(snapCount - 1, 0);

  const syncSwiperState = (instance: SwiperInstance) => {
    setSnapIndex(instance.snapIndex);
    setSnapCount(Math.max(instance.snapGrid.length, 1));
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-packages-eyebrow]');
      const heading = el.querySelector('[data-packages-heading]');
      const subtitle = el.querySelector('[data-packages-subtitle]');
      const intro = el.querySelector('[data-packages-intro]');
      const initialCards = Array.from(el.querySelectorAll<HTMLElement>('[data-package-card="initial"]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }

      if (intro) {
        tl.fromTo(
          intro,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }

      // Staggered reveal for initial 4 package cards (~100ms stagger)
      initialCards.forEach((card, idx) => {
        const cardStart = 0.22 + idx * 0.1;
        const imgWrap = card.querySelector('[data-package-img-wrap="initial"]');
        const imgEl = card.querySelector('[data-package-img="initial"]');
        const iconTile = card.querySelector('[data-package-icon="initial"]');

        tl.fromTo(
          card,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.58,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          cardStart
        );

        if (imgWrap) {
          tl.fromTo(
            imgWrap,
            { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.65 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.78,
              ease: 'power3.out',
              clearProps: 'clipPath,opacity',
            },
            cardStart + 0.05
          );
        }

        if (imgEl) {
          tl.fromTo(
            imgEl,
            { scale: 1.04 },
            {
              scale: 1,
              duration: 0.82,
              ease: 'power2.out',
              clearProps: 'transform',
            },
            cardStart + 0.05
          );
        }

        if (iconTile) {
          tl.fromTo(
            iconTile,
            { opacity: 0, y: 8, scale: 0.86 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.48,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            cardStart + 0.2
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSlidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleSlideNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleDotClick = (dotIdx: number) => {
    const instance = swiperRef.current;
    if (!instance) return;
    const perGroup = Number(instance.params.slidesPerGroup) || 1;
    const targetSlide = Math.min(dotIdx * perGroup, packagesContent.packages.length - 1);
    instance.slideTo(targetSlide);
  };

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="relative scroll-mt-20 py-14 lg:py-14 lg:min-h-[min(calc(100svh-80px),820px)] lg:flex lg:items-center bg-gradient-to-b from-[#FFFFFF] via-[#F2FAF6] to-[#E8F6EF] overflow-x-clip"
    >
      {/* Subtle organic mint silk curves */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pkgBgSilkTop" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D3F1E3" stopOpacity="0.52" />
            <stop offset="60%" stopColor="#EAF8F1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pkgBgSilkBottom" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4F2E4" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#EAF8F1" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M860 0 H1440 V260 C1230 190, 1040 120, 860 0 Z"
          fill="url(#pkgBgSilkTop)"
        />
        <path
          d="M0 570 C360 490, 960 660, 1440 535 L1440 720 L0 720 Z"
          fill="url(#pkgBgSilkBottom)"
        />
      </svg>

      {/* Soft green radial backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[82%] max-w-[1260px] h-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,151,71,0.08)_0%,rgba(126,216,174,0.05)_45%,transparent_75%)] z-0"
      />

      <div className="upchar-container relative z-10 w-full">
        {/* Centered Header Matching Brand Hierarchy */}
        <div className="text-center max-w-[780px] mx-auto mb-8 lg:mb-9">
          <div
            data-packages-eyebrow
            className="inline-flex items-center gap-2.5 mb-2.5"
          >
            <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
            <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#008C45] uppercase">
              {packagesContent.eyebrow}
            </span>
            <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
          </div>

          <h2
            data-packages-heading
            className="font-heading text-[30px] sm:text-[36px] lg:text-[43px] font-bold leading-[1.15] tracking-[-0.025em] text-[#09254A]"
          >
            <span>{packagesContent.headingPrefix}</span>
            <span className="text-[#009747]">{packagesContent.headingHighlight}</span>
            <span className="text-[#EF3B2D]">.</span>
          </h2>

          <p
            data-packages-subtitle
            className="mt-2.5 text-[15.5px] md:text-[16.5px] font-medium leading-[1.55] text-[#223E56]"
          >
            {packagesContent.subtitle}
          </p>

          <p
            data-packages-intro
            className="mt-1.5 text-[13.5px] md:text-[14.5px] font-normal leading-[1.6] text-[#4E6574] max-w-[660px] mx-auto"
          >
            {packagesContent.introText}
          </p>
        </div>

        {/* 6-Package Horizontal Glassmorphism Carousel (4 Desktop / 2 Tablet / 1 Mobile) */}
        <div className="relative lg:px-14">
          <button
            type="button"
            onClick={handleSlidePrev}
            aria-label="Previous health check-up packages"
            disabled={!canSlidePrev}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/84 backdrop-blur-md border border-white/95 ring-1 ring-[#CDEADF]/75 text-[#009747] shadow-[0_8px_22px_rgba(9,37,74,0.09)] items-center justify-center transition-all duration-300 hover:bg-[#009747] hover:text-white hover:border-[#009747] hover:ring-[#009747] hover:shadow-[0_10px_26px_rgba(0,151,71,0.28)] disabled:opacity-45 disabled:cursor-default disabled:hover:bg-white/84 disabled:hover:text-[#009747] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          <Swiper
            onSwiper={(instance) => {
              swiperRef.current = instance;
              syncSwiperState(instance);
            }}
            onSlideChange={syncSwiperState}
            onSnapGridLengthChange={syncSwiperState}
            onResize={syncSwiperState}
            spaceBetween={18}
            speed={580}
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              640: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 18 },
              1024: { slidesPerView: 4, slidesPerGroup: 1, spaceBetween: 20 },
              1536: { slidesPerView: 5, slidesPerGroup: 1, spaceBetween: 20 },
            }}
            className="!pt-2 !pb-4 !-mx-1 !px-1"
          >
            {packagesContent.packages.map((pkg, idx) => (
              <SwiperSlide key={pkg.id} className="!h-auto">
                <PackageCard
                  pkg={pkg}
                  index={idx}
                  viewDetailsLabel={packagesContent.viewDetailsLabel}
                  onSelect={onSelectPackage}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            onClick={handleSlideNext}
            aria-label="Next health check-up packages"
            disabled={!canSlideNext}
            className={`hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full backdrop-blur-md items-center justify-center transition-all duration-300 cursor-pointer disabled:opacity-45 disabled:cursor-default ${
              canSlideNext
                ? 'bg-gradient-to-br from-[#0EA958] to-[#008C45] border-2 border-white/85 text-white shadow-[0_10px_26px_rgba(0,151,71,0.32)] hover:from-[#008C45] hover:to-[#007339] hover:scale-105'
                : 'bg-white/84 border border-white/95 ring-1 ring-[#CDEADF]/75 text-[#009747] shadow-[0_8px_22px_rgba(9,37,74,0.09)]'
            }`}
          >
            <ChevronRight className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Pagination Indicators & Mobile/Tablet Arrows */}
        <div className="mt-2 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleSlidePrev}
            aria-label="Previous health check-up package"
            disabled={!canSlidePrev}
            className="lg:hidden w-9 h-9 rounded-full bg-white/84 backdrop-blur-md border border-white/95 ring-1 ring-[#CDEADF]/70 text-[#009747] shadow-sm flex items-center justify-center hover:bg-[#009747] hover:text-white disabled:opacity-45 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
          </button>

          <div
            className="flex items-center"
            role="tablist"
            aria-label="Health check-up package slides"
          >
            {Array.from({ length: snapCount }).map((_, dotIdx) => {
              const isActive = snapIndex === dotIdx;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View health check-up packages view ${dotIdx + 1} of ${snapCount}`}
                  onClick={() => handleDotClick(dotIdx)}
                  className="group/dot grid h-6 min-w-6 place-items-center px-1 cursor-pointer"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#009747] shadow-[0_0_0_3px_rgba(0,151,71,0.16)]'
                        : 'w-2.5 bg-[#BCD9CE] group-hover/dot:bg-[#82C9A5]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSlideNext}
            aria-label="Next health check-up package"
            disabled={!canSlideNext}
            className="lg:hidden w-9 h-9 rounded-full bg-gradient-to-br from-[#0EA958] to-[#008C45] border border-white/80 text-white shadow-sm flex items-center justify-center hover:from-[#008C45] hover:to-[#007339] disabled:opacity-45 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </section>
  );
};

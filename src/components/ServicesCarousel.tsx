import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES_CONTENT } from '../config/siteContent';
import { prefersReducedMotion } from './motion/MotionPrimitives';
import { renderServiceBadgeIcon, ServiceCard } from './ServiceCard';

gsap.registerPlugin(ScrollTrigger);

interface ServicesCarouselProps {
  onSelectService?: (serviceValue: string) => void;
}

export const ServicesCarousel: React.FC<ServicesCarouselProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [snapIndex, setSnapIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visiblePerView, setVisiblePerView] = useState(3);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  const canSlidePrev = snapIndex > 0;
  const canSlideNext = snapIndex < Math.max(snapCount - 1, 0);

  const syncSwiperState = (instance: SwiperInstance) => {
    const perView =
      typeof instance.params.slidesPerView === 'number' ? instance.params.slidesPerView : 1;
    setSnapIndex(instance.snapIndex);
    setSnapCount(Math.max(instance.snapGrid.length, 1));
    setActiveIndex(instance.activeIndex);
    setVisiblePerView(perView);
  };

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const ecgPaths = el.querySelectorAll<SVGPathElement>('[data-ecg-draw]');
      const ecgHeart = el.querySelector('[data-ecg-heart]');
      const heading = el.querySelector('[data-services-heading]');
      const subtitle = el.querySelector('[data-services-subtitle]');
      const intro = el.querySelector('[data-services-intro]');
      const initialCards = Array.from(el.querySelectorAll<HTMLElement>('[data-service-card="initial"]'));
      const overviewStrip = el.querySelector('[data-services-overview]');

      ecgPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      if (ecgPaths.length) {
        tl.to(
          ecgPaths,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: 'power2.out',
            stagger: 0.14,
          },
          0
        );
      }

      if (ecgHeart) {
        tl.fromTo(
          ecgHeart,
          { opacity: 0, scale: 0.72 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.06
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
          0.16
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
          0.24
        );
      }

      // Staggered Card Reveal Sequence (Card 1 -> +140ms Card 2 -> +140ms Card 3)
      initialCards.forEach((card, idx) => {
        const cardStart = 0.28 + idx * 0.14;
        const imgWrap = card.querySelector('[data-service-img-wrap="initial"]');
        const imgEl = card.querySelector('[data-service-img="initial"]');
        const iconTile = card.querySelector('[data-service-icon="initial"]');
        const panel = card.querySelector('[data-service-panel="initial"]');
        const features = card.querySelectorAll('[data-service-feature-item="initial"]');

        tl.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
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
              duration: 0.8,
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
              duration: 0.85,
              ease: 'power2.out',
              clearProps: 'transform',
            },
            cardStart + 0.05
          );
        }

        if (iconTile) {
          tl.fromTo(
            iconTile,
            { opacity: 0, y: 10, scale: 0.86 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            cardStart + 0.22
          );
        }

        if (panel) {
          tl.fromTo(
            panel,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            cardStart + 0.3
          );
        }

        if (features.length) {
          tl.fromTo(
            features,
            { opacity: 0, y: 6 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            cardStart + 0.38
          );
        }
      });

      if (overviewStrip) {
        tl.fromTo(
          overviewStrip,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.62
        );
      }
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
    const perView =
      typeof instance.params.slidesPerView === 'number' ? instance.params.slidesPerView : 1;
    const maxStart = Math.max(SERVICES_CONTENT.cards.length - perView, 0);
    const targetSlide = Math.min(dotIdx * perGroup, maxStart);
    instance.slideTo(targetSlide);
  };

  const handleOverviewSelect = (cardIndex: number, cardId: string) => {
    const instance = swiperRef.current;
    if (instance) {
      const perGroup = Number(instance.params.slidesPerGroup) || 1;
      const perView =
        typeof instance.params.slidesPerView === 'number' ? instance.params.slidesPerView : 1;
      const maxStart = Math.max(SERVICES_CONTENT.cards.length - perView, 0);
      const isAlreadyVisible =
        cardIndex >= instance.activeIndex && cardIndex < instance.activeIndex + perView;
      if (!isAlreadyVisible) {
        const targetSlide = Math.min(Math.floor(cardIndex / perGroup) * perGroup, maxStart);
        instance.slideTo(targetSlide);
      }
    }

    setHighlightedId(cardId);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === cardId ? null : prev));
    }, 1800);
  };

  const getIsServiceInCurrentSlide = (cardIndex: number) => {
    return cardIndex >= activeIndex && cardIndex < activeIndex + visiblePerView;
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-20 py-9 lg:py-9 bg-gradient-to-b from-[#F4FCF8] via-[#E8F7F0] to-[#F3FBF7] overflow-x-clip"
    >
      {/* Subtle organic mint silk waves across background */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="svcBgSilkTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CBEEDF" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#E3F6EE" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcBgSilkBottom" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#C9ECDD" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#E6F8F0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 H540 C380 85, 220 120, 0 250 Z" fill="url(#svcBgSilkTop)" />
        <path
          d="M0 215 C195 105, 420 55, 680 0"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
        <path
          d="M940 0 H1440 V260 C1240 200, 1080 125, 940 0 Z"
          fill="#DDF4EA"
          opacity="0.45"
        />
        <path
          d="M840 760 C1060 660, 1260 620, 1440 530 V760 Z"
          fill="url(#svcBgSilkBottom)"
        />
      </svg>

      {/* Subtle healthcare cross outline in upper-right background */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden lg:block absolute right-10 xl:right-16 top-10 w-24 h-24 xl:w-28 xl:h-28 text-[#BCE3D3] opacity-70 z-0"
        aria-hidden="true"
      >
        <path
          d="M44 10 H76 V44 H110 V76 H76 V110 H44 V76 H10 V44 H44 Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          fill="#E5F7EF"
          fillOpacity="0.35"
        />
      </svg>

      {/* Gentle green radial glow behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[82%] max-w-[1280px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,151,71,0.09)_0%,rgba(126,216,174,0.06)_45%,transparent_75%)] z-0"
      />

      {/* Subtle out-of-focus botanical accent in far bottom-left corner */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none hidden md:block absolute -left-8 -bottom-6 w-40 h-40 opacity-35 blur-[2.5px] z-0"
        aria-hidden="true"
      >
        <path d="M12 175 C28 112, 60 72, 118 46 C94 94, 70 138, 12 175 Z" fill="#47AE68" />
        <path d="M40 178 C78 144, 124 128, 168 122 C126 150, 90 168, 40 178 Z" fill="#6EC488" />
      </svg>

      <div className="upchar-container relative z-10 w-full">
        {/* Centered Section Header + Decorative ECG Heartbeat Motif */}
        <div className="text-center max-w-[780px] mx-auto mb-5 lg:mb-5">
          <div className="flex items-center justify-center mb-1.5" aria-hidden="true">
            <svg viewBox="0 0 280 34" fill="none" className="w-[200px] sm:w-[235px] h-[24px]">
              <defs>
                <linearGradient id="ecgFadeLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#009747" stopOpacity="0" />
                  <stop offset="65%" stopColor="#009747" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#009747" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="ecgFadeRight" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#009747" stopOpacity="1" />
                  <stop offset="35%" stopColor="#009747" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#009747" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                data-ecg-draw
                d="M12 18 H98 L104 18 L108 11 L113 24 L118 14 L122 18 H126"
                stroke="url(#ecgFadeLeft)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                data-ecg-heart
                d="M140 28.2 C140 28.2 128.5 21 128.5 13.8 C128.5 10.2 131.3 7.5 134.8 7.5 C137 7.5 138.9 8.7 140 10.6 C141.1 8.7 143 7.5 145.2 7.5 C148.7 7.5 151.5 10.2 151.5 13.8 C151.5 21 140 28.2 140 28.2 Z"
                stroke="#009747"
                strokeWidth="1.8"
                strokeLinejoin="round"
                fill="#E8F9F0"
                fillOpacity="0.7"
              />
              <path
                data-ecg-draw
                d="M154 18 H158 L162 14 L167 24 L172 11 L176 18 H268"
                stroke="url(#ecgFadeRight)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h2
            data-services-heading
            className="font-heading text-[29px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.14] tracking-[-0.025em] text-[#09254A]"
          >
            <span>{SERVICES_CONTENT.headingPrefix}</span>
            <span className="text-[#009747]">{SERVICES_CONTENT.headingHighlight}</span>
            <span className="text-[#EF3B2D]">.</span>
          </h2>

          <p
            data-services-subtitle
            className="mt-2 text-[15px] md:text-[16px] font-medium leading-[1.48] text-[#223E56]"
          >
            {SERVICES_CONTENT.subtitle}
          </p>

          <p
            data-services-intro
            className="mt-1 text-[13px] md:text-[13.5px] font-normal leading-[1.52] text-[#4E6574] max-w-[650px] mx-auto"
          >
            {SERVICES_CONTENT.introText}
          </p>
        </div>

        {/* 9-Card Carousel (3 Slides of 3 on Desktop, 2 on Tablet, 1 on Mobile) */}
        <div className="relative lg:px-14">
          <button
            type="button"
            onClick={handleSlidePrev}
            aria-label="Previous medical services slide"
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
            speed={600}
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              640: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 24 },
              1536: { slidesPerView: 4, slidesPerGroup: 3, spaceBetween: 22 },
            }}
            className="!pt-2 !pb-4 !-mx-1 !px-1"
          >
            {SERVICES_CONTENT.cards.map((card, idx) => (
              <SwiperSlide key={card.id} className="!h-auto">
                <ServiceCard
                  item={card}
                  index={idx}
                  isHighlighted={highlightedId === card.id}
                  onSelectService={onSelectService}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            onClick={handleSlideNext}
            aria-label="Next medical services slide"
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

        {/* Pagination Dots & Mobile/Tablet Arrows */}
        <div className="mt-1.5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleSlidePrev}
            aria-label="Previous medical service"
            disabled={!canSlidePrev}
            className="lg:hidden w-9 h-9 rounded-full bg-white/84 backdrop-blur-md border border-white/95 ring-1 ring-[#CDEADF]/70 text-[#009747] shadow-sm flex items-center justify-center hover:bg-[#009747] hover:text-white disabled:opacity-45 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Medical services slides">
            {Array.from({ length: snapCount }).map((_, dotIdx) => {
              const isActive = snapIndex === dotIdx;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View services slide ${dotIdx + 1} of ${snapCount}`}
                  onClick={() => handleDotClick(dotIdx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#009747] shadow-[0_0_0_3px_rgba(0,151,71,0.16)]'
                      : 'w-2.5 bg-[#BCD9CE] hover:bg-[#82C9A5]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSlideNext}
            aria-label="Next medical service"
            disabled={!canSlideNext}
            className="lg:hidden w-9 h-9 rounded-full bg-gradient-to-br from-[#0EA958] to-[#008C45] border border-white/80 text-white shadow-sm flex items-center justify-center hover:from-[#008C45] hover:to-[#007339] disabled:opacity-45 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>

        {/* All Our Services at a Glance — Compact Horizontal Glass Overview Strip */}
        <div
          data-services-overview
          className="mt-4 lg:mt-5 lg:px-14"
        >
          <div className="rounded-[20px] bg-white/76 backdrop-blur-md border border-white/95 ring-1 ring-[#CDEADF]/75 shadow-[0_10px_28px_rgba(9,37,74,0.05),inset_0_1px_1px_rgba(255,255,255,0.96)] px-3.5 py-2.5 sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-3 mb-2 px-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-4 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#09254A]">
                  {SERVICES_CONTENT.overviewTitle}
                </span>
              </div>
              <span className="hidden sm:inline text-[11px] font-medium text-[#526C7B]">
                Select any service to view its card
              </span>
            </div>

            <div
              role="list"
              aria-label="All medical and diagnostic services overview"
              className="flex items-stretch gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:grid xl:grid-cols-9 xl:overflow-visible"
            >
              {SERVICES_CONTENT.cards.map((service, idx) => {
                const isVisibleInSlide = getIsServiceInCurrentSlide(idx);
                const isSelected = highlightedId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="listitem"
                    onClick={() => handleOverviewSelect(idx, service.id)}
                    className={`group/item shrink-0 flex items-center xl:flex-col xl:justify-center gap-1.5 xl:gap-1 rounded-[12px] px-2.5 py-1.5 xl:px-1.5 xl:py-2 text-left xl:text-center border transition-all duration-250 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E5F7EE] border-[#009747]/50 text-[#09254A] shadow-[0_4px_12px_rgba(0,151,71,0.14)]'
                        : isVisibleInSlide
                          ? 'bg-[#F2FBF6] border-[#BCE6D2] text-[#09254A]'
                          : 'bg-white/65 border-[#E1F1EA] text-[#355061] hover:bg-[#EFFAF4] hover:border-[#B6E2CD] hover:text-[#09254A]'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-md bg-[#E9F8F0] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-105">
                      {renderServiceBadgeIcon(service.icon, 'w-3.5 h-3.5')}
                    </span>
                    <span className="text-[11px] xl:text-[10.5px] font-semibold leading-[1.22] whitespace-nowrap xl:whitespace-normal">
                      {service.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

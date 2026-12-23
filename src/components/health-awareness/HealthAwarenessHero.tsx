import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, Home } from 'lucide-react';
import {
  HEALTH_AWARENESS_ASSETS,
  HEALTH_AWARENESS_MOTION,
  type HealthAwarenessLocaleCopy,
} from '../../config/healthAwarenessData';
import { HOME_ROUTE_PATH } from '../../utils/routing';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface HealthAwarenessHeroProps {
  breadcrumb: HealthAwarenessLocaleCopy['breadcrumb'];
  content: HealthAwarenessLocaleCopy['hero'];
  onNavigateHome: () => void;
}

export const HealthAwarenessHero: React.FC<HealthAwarenessHeroProps> = ({
  breadcrumb,
  content,
  onNavigateHome,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: HEALTH_AWARENESS_MOTION.easing.standard } });

      tl.fromTo(
        el.querySelector('[data-ha-breadcrumb]'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity' },
        0
      )
        .fromTo(
          el.querySelector('[data-ha-eyebrow]'),
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, clearProps: 'transform,opacity' },
          0.08
        )
        .fromTo(
          el.querySelectorAll('[data-ha-line]'),
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: HEALTH_AWARENESS_MOTION.duration.heading,
            stagger: HEALTH_AWARENESS_MOTION.stagger.headingLines,
            ease: HEALTH_AWARENESS_MOTION.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.14
        )
        .fromTo(
          el.querySelector('[data-ha-desc]'),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: HEALTH_AWARENESS_MOTION.duration.paragraph,
            clearProps: 'transform,opacity',
          },
          0.34
        )
        .fromTo(
          el.querySelector('[data-ha-photo-clip]'),
          { clipPath: 'inset(0 10% 0 0 round 28px)', opacity: 0.25 },
          {
            clipPath: 'inset(0 0% 0 0 round 28px)',
            opacity: 1,
            duration: 0.9,
            ease: HEALTH_AWARENESS_MOTION.easing.standard,
            clearProps: 'clipPath,opacity',
          },
          0.16
        )
        .fromTo(
          el.querySelector('[data-ha-photo-img]'),
          { scale: 1.06 },
          {
            scale: 1,
            duration: HEALTH_AWARENESS_MOTION.duration.image,
            ease: HEALTH_AWARENESS_MOTION.easing.image,
            clearProps: 'transform',
          },
          0.16
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF8] to-[#E4F6EE] pt-5 pb-12 sm:pb-14 lg:pt-6 lg:pb-16"
    >
      {/* Subtle Organic Ambient Mint Waves */}
      <svg
        viewBox="0 0 1440 500"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
        aria-hidden="true"
      >
        <path
          d="M0 370 C300 315, 620 455, 980 375 C1210 325, 1340 270, 1440 295 L1440 500 L0 500 Z"
          fill="#E1F5EC"
          fillOpacity="0.65"
        />
        <ellipse cx="1180" cy="95" rx="340" ry="190" fill="#CFEFE0" fillOpacity="0.48" />
        <ellipse cx="160" cy="410" rx="260" ry="145" fill="#E3F5EE" fillOpacity="0.52" />
      </svg>

      <div className="upchar-container relative z-10 max-w-[1440px]">
        {/* Section 02: Breadcrumb (Home > Patient Guide > Health Awareness) */}
        <nav
          data-ha-breadcrumb
          aria-label="Breadcrumb"
          className="mb-7 lg:mb-9 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#536477]"
        >
          <a
            href={HOME_ROUTE_PATH}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-1.5 text-[#536477] hover:text-[#00984F] transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
            <span>{breadcrumb.home}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#7B92A0]" aria-hidden="true" />
          <span className="text-[#536477]">{breadcrumb.patientGuide}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-[#00984F]">
            {breadcrumb.current}
          </span>
        </nav>

        {/* Section 03: Two-column Hero (~42% Left Text | ~58% Right Organic Photograph) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center lg:min-h-[370px]">
          {/* Left Content (~42% -> 5 of 12 cols) */}
          <div className="lg:col-span-5 xl:pr-4">
            <p
              data-ha-eyebrow
              className="inline-flex items-center gap-2.5 text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#00984F]"
            >
              <span className="w-6 h-[2.5px] rounded-full bg-[#00984F]" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </p>

            <h1 className="mt-4 text-[clamp(2.2rem,3.6vw,3.45rem)] font-extrabold leading-[1.12] tracking-[-0.026em] text-[#102B50]">
              <span className="heading-mask">
                <span data-ha-line className="heading-line">
                  {content.headingNavy}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-ha-line className="heading-line">
                  {content.headingLine2Navy ? (
                    <span className="text-[#102B50]">{content.headingLine2Navy}</span>
                  ) : null}
                  <span className="text-[#00984F]">{content.headingGreen}</span>
                </span>
              </span>
            </h1>

            <p
              data-ha-desc
              className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#536477] max-w-[490px]"
            >
              {content.description}
            </p>
          </div>

          {/* Right Photograph (~58% -> 7 of 12 cols) with organic curved edge + layered mint shape */}
          <div className="lg:col-span-7 relative">
            <div className="relative mx-auto lg:ml-auto max-w-[740px]">
              {/* Soft layered mint-green organic backdrop curve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 -top-4 right-4 bottom-2 rounded-tl-[140px] rounded-tr-[36px] rounded-br-[36px] rounded-bl-[68px] bg-gradient-to-br from-[#C8EDD9]/85 via-[#E4F7EE]/75 to-[#D5F2E6]/55"
              />

              {/* Organic clipped clinical photograph */}
              <div
                data-ha-photo-clip
                className="relative overflow-hidden rounded-tl-[115px] sm:rounded-tl-[145px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[52px] border border-white/95 bg-[#E7F7F0] shadow-[0_22px_52px_rgba(16,43,80,0.095)] aspect-[16/9.4]"
              >
                <img
                  data-ha-photo-img
                  {...getResponsiveImageProps(HEALTH_AWARENESS_ASSETS.heroHeartStethoscope)}
                  src={HEALTH_AWARENESS_ASSETS.heroHeartStethoscope}
                  alt={content.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/60"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

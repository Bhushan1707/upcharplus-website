import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import {
  LEADERSHIP_MOTION,
  type TeamLocaleContent,
} from '../../config/teamData';
import { TEAM_IMAGES } from '../../config/teamAssets';
import { ABOUT_ROUTE_PATH, HOME_ROUTE_PATH } from '../../utils/routing';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface LeadershipBannerProps {
  content: TeamLocaleContent['banner'];
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
}

export const LeadershipBanner: React.FC<LeadershipBannerProps> = ({
  content,
  onNavigateHome,
  onNavigateAbout,
}) => {
  const bannerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const breadcrumb = el.querySelector('[data-lb-breadcrumb]');
      const headingLine = el.querySelector('[data-lb-heading-line]');
      const desc = el.querySelector('[data-lb-desc]');
      const accent = el.querySelector('[data-lb-accent]');
      const photoMask = el.querySelector('[data-lb-photo-mask]');
      const photoInner = el.querySelector('[data-lb-photo-inner]');

      const tl = gsap.timeline({ defaults: { ease: LEADERSHIP_MOTION.ease.standard } });

      if (breadcrumb) {
        tl.fromTo(
          breadcrumb,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0
        );
      }

      if (headingLine) {
        tl.fromTo(
          headingLine,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: LEADERSHIP_MOTION.ease.heading,
            clearProps: 'transform,opacity',
          },
          0.1
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
          0.26
        );
      }

      if (accent) {
        tl.fromTo(
          accent,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.55, clearProps: 'transform' },
          0.4
        );
      }

      if (photoMask) {
        tl.fromTo(
          photoMask,
          { clipPath: 'inset(0 0 0 18%)', opacity: 0.45 },
          {
            clipPath: 'inset(0 0 0 0%)',
            opacity: 1,
            duration: 0.95,
            clearProps: 'clipPath,opacity',
          },
          0.12
        );
      }

      if (photoInner) {
        tl.fromTo(
          photoInner,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.08,
            ease: LEADERSHIP_MOTION.ease.image,
            clearProps: 'transform',
          },
          0.12
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      aria-labelledby="leadership-page-heading"
      className="relative overflow-hidden bg-white border-b border-[#E3F1EB]"
    >
      {/* Subtle pale mint organic backdrop curve */}
      <svg
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <path
          d="M0 245 C140 212, 290 250, 455 360 H0 Z"
          fill="#E8F7F0"
          fillOpacity="0.72"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[340px] xl:min-h-[364px] items-stretch">
          {/* Left Content Column (~45% -> 5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-center py-9 sm:py-11 lg:py-10 pl-[var(--container-gutter)] pr-[var(--container-gutter)] lg:pr-8 relative z-20">
            {/* Breadcrumb */}
            <div
              data-lb-breadcrumb
              className="mb-4"
            >
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#526B7A]">
                  <li>
                    <a
                      href={HOME_ROUTE_PATH}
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
                  <li>
                    <a
                      href={ABOUT_ROUTE_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateAbout();
                      }}
                      className="hover:text-[#009747] transition-colors"
                    >
                      {content.breadcrumbAbout}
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
            </div>

            {/* Main H1 Heading */}
            <h1
              id="leadership-page-heading"
              className="font-heading text-[clamp(2.05rem,3.4vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09254A]"
            >
              <span className="heading-mask">
                <span data-lb-heading-line className="heading-line">
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#009747]">{content.headingHighlight}</span>
                </span>
              </span>
            </h1>

            {/* Supporting Text */}
            <p
              data-lb-desc
              className="mt-3.5 text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#405765] max-w-[470px]"
            >
              {content.subtitle}
            </p>

            {/* Short Green Decorative Underline */}
            <div
              data-lb-accent
              aria-hidden="true"
              className="mt-5 w-14 h-[3px] rounded-full bg-gradient-to-r from-[#009747] to-[#2BB874]"
            />
          </div>

          {/* Right Modern Boardroom Photograph (~55% -> 7 cols on desktop) */}
          <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[260px] lg:min-h-full overflow-hidden">
            {/* Organic Curved Transition Layer */}
            <svg
              viewBox="0 0 180 360"
              preserveAspectRatio="none"
              className="pointer-events-none hidden lg:block absolute -left-[2px] -top-[2px] h-[calc(100%+4px)] w-[132px] xl:w-[162px] z-20"
              aria-hidden="true"
            >
              <path
                d="M0 0 H158 C98 72, 64 178, 94 274 C106 312, 124 340, 148 360 H0 Z"
                fill="#D4F0E2"
                fillOpacity="0.68"
              />
              <path
                d="M0 0 H128 C74 82, 44 186, 72 282 C84 318, 100 342, 120 360 H0 Z"
                fill="#009747"
                fillOpacity="0.15"
              />
              <path
                d="M0 0 H112 C56 80, 26 186, 56 286 C68 320, 84 344, 102 360 H0 Z"
                fill="#FFFFFF"
              />
            </svg>

            <div
              data-lb-photo-mask
              className="relative w-full h-full min-h-[220px] sm:min-h-[260px] lg:min-h-full overflow-hidden bg-[#E5F4ED]"
            >
              <div data-lb-photo-inner className="w-full h-full">
                <ClinicImage
                  src={TEAM_IMAGES.bannerBoardroom}
                  alt={content.imageAlt}
                  className="w-full h-full object-cover"
                  objectPosition="center 55%"
                  eager
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#EAF7F1]/55 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

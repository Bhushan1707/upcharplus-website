import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG } from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface PackagesCTAProps {
  onContactUs: () => void;
}

export const PackagesCTA: React.FC<PackagesCTAProps> = ({ onContactUs }) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ctaSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const card = el.querySelector('[data-pcta-card]');
      const bgGlow = el.querySelector('[data-pcta-glow]');

      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (bgGlow) {
        gsap.fromTo(
          bgGlow,
          { scale: 0.92, opacity: 0.55 },
          {
            scale: 1.04,
            opacity: 0.9,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="packages-cta-heading"
      className="relative py-16 lg:py-22 bg-gradient-to-b from-[#F2FAF6] to-[#E9F6F0]"
    >
      <div className="upchar-container">
        <div
          data-pcta-card
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#082A49] via-[#064B50] to-[#006B45] px-7 py-12 sm:px-11 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_56px_rgba(8,42,73,0.22)] border border-white/15"
        >
          {/* Curved Green Decorative Background Shapes & Glowing Accent */}
          <div
            data-pcta-glow
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#079B50]/28 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-12 w-80 h-80 rounded-full bg-[#159B91]/30 blur-2xl"
          />
          <svg
            viewBox="0 0 640 280"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-35"
            aria-hidden="true"
          >
            <path
              d="M210 280 C260 175, 365 95, 515 40 C565 22, 608 10, 640 0 L640 280 Z"
              fill="#079B50"
              fillOpacity="0.4"
            />
            <path
              d="M340 280 C390 205, 480 140, 640 95 L640 280 Z"
              fill="#159B91"
              fillOpacity="0.45"
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-[650px]">
              <h2
                id="packages-cta-heading"
                className="font-heading text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.16] tracking-[-0.024em] text-white"
              >
                <span>{ctaSection.headingPrefix}</span>
                <span className="text-[#4BE296]">{ctaSection.headingHighlight}</span>
              </h2>
              <p className="mt-3.5 text-[15.5px] lg:text-[17px] leading-[1.65] text-[#D8EFE9]">
                {ctaSection.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/35 text-white px-7 py-3.5 text-[15px] font-semibold transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-4 h-4 stroke-[2.1] text-[#4BE296]" aria-hidden="true" />
                <span>{ctaSection.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

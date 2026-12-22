import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { FACILITIES_PAGE_CONTENT_BY_LANG } from '../../config/facilitiesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface FacilitiesCTAProps {
  onContactUs: () => void;
}

export const FacilitiesCTA: React.FC<FacilitiesCTAProps> = ({
  onContactUs,
}) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ctaSection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const card = el.querySelector('[data-fcta-card]');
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
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="facilities-cta-heading"
      className="relative py-16 lg:py-20 bg-[#EAF7F1]"
    >
      <div className="upchar-container">
        <div
          data-fcta-card
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#082A49] via-[#074B52] to-[#087B4B] px-7 py-12 sm:px-11 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_56px_rgba(8,42,73,0.22)] border border-white/15"
        >
          {/* Soft abstract circular & curved background layers matching reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-14 w-80 h-80 rounded-full bg-[#159B94]/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#079B55]/25 blur-3xl"
          />
          <svg
            viewBox="0 0 600 260"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30"
            aria-hidden="true"
          >
            <circle cx="470" cy="130" r="190" fill="#159B94" fillOpacity="0.35" />
            <circle cx="515" cy="175" r="130" fill="#079B55" fillOpacity="0.45" />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            {/* Left Heading + Tagline + Red Heart Brand Accent */}
            <div className="max-w-[640px]">
              <h2
                id="facilities-cta-heading"
                className="font-heading text-[clamp(1.9rem,3.1vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.024em] text-white inline-flex flex-wrap items-center gap-x-2.5 gap-y-1"
              >
                <span>{ctaSection.headingPrefix}</span>
                <span className="text-[#45E396]">{ctaSection.headingHighlight}</span>
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-[#FF4935]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </h2>
              <p className="mt-3.5 text-[15.5px] lg:text-[17px] leading-[1.65] text-[#D8EFE9]">
                {ctaSection.description}
              </p>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/35 text-white px-7 py-3.5 text-[15px] font-semibold transition-[background-color,border-color,transform] duration-250 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-4 h-4 stroke-[2.1] text-[#45E396]" aria-hidden="true" />
                <span>{ctaSection.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

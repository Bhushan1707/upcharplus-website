import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG } from '../../config/healthPackagesByLang';
import { HEALTH_PACKAGES_IMAGES } from '../../config/healthPackagesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const WhoShouldExploreSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { whoShouldExploreSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-wse-header]');
      const cards = el.querySelectorAll('[data-wse-card]');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el.querySelector('[data-wse-grid]') || el,
              start: 'top 85%',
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
      id="who-should-explore"
      ref={sectionRef}
      aria-labelledby="who-should-explore-heading"
      className="relative py-20 lg:py-26 bg-gradient-to-b from-[#FFFFFF] via-[#F4FBF8] to-[#ECF8F3] overflow-hidden"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header */}
        <div data-wse-header className="text-center max-w-[740px] mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
              {whoShouldExploreSection.eyebrow}
            </span>
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
          </div>

          <h2
            id="who-should-explore-heading"
            className="font-heading text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102C50]"
            style={{ textWrap: 'balance' }}
          >
            <span>{whoShouldExploreSection.headingPrefix}</span>
            <span className="text-[#079B50]">{whoShouldExploreSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#455C6A]">
            {whoShouldExploreSection.description}
          </p>
        </div>

        {/* Four Lifestyle Wellness Cards */}
        <div
          data-wse-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          {whoShouldExploreSection.categories.map((category) => (
            <article
              key={category.id}
              data-wse-card
              className="packages-glass-card group flex flex-col overflow-hidden"
            >
              <div className="h-[195px] overflow-hidden bg-[#E5F5EE]">
                <ClinicImage
                  src={HEALTH_PACKAGES_IMAGES[category.imageKey]}
                  alt={category.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  objectPosition={category.imagePosition}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-[#102C50]">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.64] text-[#455C6A]">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Medical Guidance Disclaimer */}
        <p className="mt-10 text-center text-[13.5px] leading-[1.65] text-[#556D7A] max-w-[780px] mx-auto">
          {whoShouldExploreSection.disclaimer}
        </p>
      </div>
    </section>
  );
};

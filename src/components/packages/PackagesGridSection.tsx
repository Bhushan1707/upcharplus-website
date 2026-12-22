import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Info } from 'lucide-react';
import type { OfficialHealthPackage } from '../../config/healthPackagesData';
import {
  HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG,
  HEALTH_PACKAGES_UI_LABELS_BY_LANG,
  getLocalizedVisibleHealthPackages,
} from '../../config/healthPackagesByLang';
import { HEALTH_PACKAGES_IMAGES } from '../../config/healthPackagesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { PackageCardIcon } from './PackagesIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface PackagesGridSectionProps {
  onSelectPackage: (pkg: OfficialHealthPackage) => void;
}

export const PackagesGridSection: React.FC<PackagesGridSectionProps> = ({
  onSelectPackage,
}) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { packagesSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];
  const uiLabels = HEALTH_PACKAGES_UI_LABELS_BY_LANG[language];
  const visiblePackages = getLocalizedVisibleHealthPackages(language);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-pg-header]');
      const cards = el.querySelectorAll('[data-pg-card]');
      const notice = el.querySelector('[data-pg-notice]');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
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
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el.querySelector('[data-pg-grid]') || el,
              start: 'top 84%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (notice) {
        gsap.fromTo(
          notice,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: notice,
              start: 'top 92%',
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
      id="health-packages-grid"
      ref={sectionRef}
      aria-labelledby="packages-grid-heading"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-[#F4FBF8] via-[#FFFFFF] to-[#EFF9F4] overflow-hidden"
    >
      {/* Subtle organic mint glow shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#DCF4E8]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 w-[420px] h-[420px] rounded-full bg-[#E3F6EE]/55 blur-3xl"
      />

      <div className="upchar-container relative z-10">
        {/* Centered Section Header matching reference */}
        <div data-pg-header className="text-center max-w-[780px] mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
              {packagesSection.eyebrow}
            </span>
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
          </div>

          <h2
            id="packages-grid-heading"
            className="font-heading text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.16] tracking-[-0.024em] text-[#102C50]"
            style={{ textWrap: 'balance' }}
          >
            <span>{packagesSection.headingPrefix}</span>
            <span className="text-[#079B50]">{packagesSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#455C6A]">
            {packagesSection.description}
          </p>
        </div>

        {/* 6 Official Health Check-up Packages (3 per row x 2 rows on desktop, 2 cols tablet, 1 col mobile) */}
        <div
          data-pg-grid
          data-testid="health-packages-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
        >
          {visiblePackages.map((pkg) => (
            <article
              key={pkg.id}
              data-pg-card
              data-testid="health-package-card"
              onClick={() => onSelectPackage(pkg)}
              className="packages-glass-card group relative flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Generous Medical Photograph Area */}
              <div className="relative h-[215px] sm:h-[230px] 2xl:h-[268px] overflow-hidden bg-[#E5F5EE]">
                <ClinicImage
                  src={HEALTH_PACKAGES_IMAGES[pkg.imageKey]}
                  alt={pkg.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  objectPosition={pkg.imagePosition}
                />
                {/* Soft organic bottom fade into glass card surface */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/75 via-white/20 to-transparent"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#E9F8F2] border border-[#CBEAD9] flex items-center justify-center shrink-0 mt-0.5">
                    <PackageCardIcon
                      icon={pkg.icon}
                      className="w-5 h-5 text-[#079B50] stroke-[1.85]"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium tracking-[0.04em] text-[#159B91]">
                      {pkg.category}
                    </p>
                    <h3
                      data-pg-title
                      className="mt-0.5 font-heading text-[18px] xl:text-[19px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#102C50] group-hover:text-[#079B50] transition-colors"
                      style={{ textWrap: 'balance' }}
                    >
                      {pkg.title.replace('Check-up', 'Check\u2011up')}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#455C6A] flex-1">
                  {pkg.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-[#DCEEE6] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                    }}
                    aria-label={uiLabels.viewDetailsAria(pkg.title)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#006B45] hover:text-[#079B50] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{packagesSection.viewDetailsLabel}</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
                  </button>

                </div>
              </div>

              {/* Subtle decorative healthcare green bottom accent bar */}
              <div
                aria-hidden="true"
                className="h-[3.5px] w-full bg-gradient-to-r from-[#079B50]/75 via-[#159B91]/65 to-[#079B50]/30"
              />
            </article>
          ))}
        </div>

        {/* Official Pending Finalization Announcement Notice */}
        <div
          data-pg-notice
          className="mt-12 max-w-[740px] mx-auto rounded-2xl bg-white/85 backdrop-blur-md border border-[#CFECE0] px-6 py-4 shadow-[0_8px_24px_rgba(16,44,80,0.045)] flex items-center justify-center gap-3 text-center"
        >
          <Info className="w-5 h-5 text-[#079B50] shrink-0" aria-hidden="true" />
          <p className="text-[14.5px] font-medium text-[#2F4A5C]">
            {packagesSection.announcementNotice}
          </p>
        </div>
      </div>
    </section>
  );
};

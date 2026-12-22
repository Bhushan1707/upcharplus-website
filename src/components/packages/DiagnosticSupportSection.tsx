import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG,
  getLocalizedDiagnosticAvailabilityLabel,
} from '../../config/healthPackagesByLang';
import { HEALTH_PACKAGES_IMAGES } from '../../config/healthPackagesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface DiagnosticSupportSectionProps {
  onNavigateDiagnosticDetail: (href: string) => void;
}

export const DiagnosticSupportSection: React.FC<DiagnosticSupportSectionProps> = ({
  onNavigateDiagnosticDetail,
}) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { diagnosticSupportSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];
  const topRowServices = diagnosticSupportSection.services.slice(0, 3);
  const bottomRowServices = diagnosticSupportSection.services.slice(3, 5);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-ds-header]');
      const cards = el.querySelectorAll('[data-ds-card]');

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
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el.querySelector('[data-ds-grid]') || el,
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
      id="diagnostic-support"
      ref={sectionRef}
      aria-labelledby="diagnostic-support-heading"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F2FAF6] to-[#EAF7F1] overflow-hidden"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Header */}
        <div data-ds-header className="text-center max-w-[980px] mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#079B50]">
              {diagnosticSupportSection.eyebrow}
            </span>
            <span className="w-10 h-[1.5px] rounded-full bg-[#8ED5B1]" aria-hidden="true" />
          </div>

          <h2
            id="diagnostic-support-heading"
            className="font-heading text-[clamp(1.8rem,2.65vw,2.45rem)] font-bold leading-[1.2] tracking-[-0.024em] text-[#102C50]"
            style={{ textWrap: 'balance' }}
          >
            <span>{diagnosticSupportSection.headingPrefix}</span>
            <span className="text-[#079B50]">{diagnosticSupportSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[15.5px] lg:text-[16.5px] leading-[1.68] text-[#455C6A] max-w-[740px] mx-auto">
            {diagnosticSupportSection.description}
          </p>
        </div>

        {/* 5 Feature Cards: Balanced 3 + 2 Glass Composition */}
        <div data-ds-grid className="space-y-7 lg:space-y-8">
          {/* Row 1: 3 Vertical Glass Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {topRowServices.map((service) => (
              <article
                key={service.id}
                data-ds-card
                className="packages-glass-card group flex flex-col overflow-hidden"
              >
                <div className="h-[205px] sm:h-[215px] overflow-hidden bg-[#E5F5EE]">
                  <ClinicImage
                    src={HEALTH_PACKAGES_IMAGES[service.imageKey]}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    objectPosition={service.imagePosition}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12px] font-semibold tracking-[0.03em] text-[#079B50]">
                    {getLocalizedDiagnosticAvailabilityLabel(service.availability, language)}
                  </p>

                  <h3 className="mt-1.5 font-heading text-[19.5px] font-semibold leading-[1.28] text-[#102C50]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#455C6A] flex-1">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#DCEEE6]">
                    <a
                      href={service.detailHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateDiagnosticDetail(service.detailHref);
                      }}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#006B45] hover:text-[#079B50] transition-colors"
                    >
                      <span>{diagnosticSupportSection.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Row 2: 2 Wider Horizontal Split Glass Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
            {bottomRowServices.map((service) => (
              <article
                key={service.id}
                data-ds-card
                className="packages-glass-card group grid grid-cols-1 sm:grid-cols-[minmax(0,44%)_minmax(0,56%)] overflow-hidden"
              >
                <div className="h-[205px] sm:h-full min-h-[215px] overflow-hidden bg-[#E5F5EE]">
                  <ClinicImage
                    src={HEALTH_PACKAGES_IMAGES[service.imageKey]}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    objectPosition={service.imagePosition}
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.03em] text-[#159B91]">
                      {getLocalizedDiagnosticAvailabilityLabel(service.availability, language)}
                    </p>

                    <h3 className="mt-1.5 font-heading text-[19.5px] font-semibold leading-[1.28] text-[#102C50]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#455C6A]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCEEE6]">
                    <a
                      href={service.detailHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateDiagnosticDetail(service.detailHref);
                      }}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#006B45] hover:text-[#079B50] transition-colors"
                    >
                      <span>{diagnosticSupportSection.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Clear Operational vs Planned Scope Disclaimer */}
        <p className="mt-10 text-center text-[13.5px] leading-[1.65] text-[#556D7A] max-w-[820px] mx-auto">
          {diagnosticSupportSection.scopeNote}
        </p>
      </div>
    </section>
  );
};

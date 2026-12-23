import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import type { DiagnosticFacilityCardItem } from '../../config/facilitiesData';
import {
  FACILITIES_PAGE_CONTENT_BY_LANG,
  FACILITIES_UI_LABELS_BY_LANG,
  getLocalizedDiagnosticFacilitiesByRow,
  getLocalizedFacilityStatusLabel,
} from '../../config/facilitiesByLang';
import { FACILITIES_IMAGES } from '../../config/facilitiesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { DiagnosticFacilityIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface DiagnosticFacilitiesSectionProps {
  onOpenDiagnosticDetail?: (facilityId: string) => void;
}

const DIAGNOSTIC_ROUTE_MAP: Record<string, string> = {
  'ultrasound-imaging': '/services/ultrasonography',
  'laboratory-investigation': '/services/pathology-lab',
  'digital-xray-facility': '/services/x-ray',
  'ecg-cardiac-facilities': '/services/ecg',
  'pulmonary-function-testing': '/services/pulmonary-function-test',
};

export const DiagnosticFacilitiesSection: React.FC<DiagnosticFacilitiesSectionProps> = ({
  onOpenDiagnosticDetail,
}) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { diagnosticFacilitiesSection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];
  const uiLabels = FACILITIES_UI_LABELS_BY_LANG[language];
  const row1Cards = getLocalizedDiagnosticFacilitiesByRow(1, language);
  const row2Cards = getLocalizedDiagnosticFacilitiesByRow(2, language);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = el.querySelector('[data-df-header]');
      const row1 = el.querySelectorAll('[data-df-row1-card]');
      const row2 = el.querySelectorAll('[data-df-row2-card]');

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (row1.length) {
        gsap.fromTo(
          row1,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row1[0],
              start: 'top 88%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (row2.length) {
        gsap.fromTo(
          row2,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row2[0],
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

  const getCardHref = (card: DiagnosticFacilityCardItem) =>
    DIAGNOSTIC_ROUTE_MAP[card.id] || '/diagnostics';

  return (
    <section
      ref={sectionRef}
      id="diagnostic-facilities"
      aria-labelledby="diagnostic-facilities-heading"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F2FAF6] to-[#EAF7F1] overflow-x-clip scroll-mt-24"
    >
      {/* Subtle soft mint organic shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-24 w-[420px] h-[420px] rounded-full bg-[#D2EFE0]/50 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 w-[460px] h-[460px] rounded-full bg-[#D7F2E4]/55 blur-3xl z-0"
      />

      <div className="upchar-container relative z-10">
        {/* Centered Section Heading */}
        <div data-df-header className="text-center max-w-[960px] mx-auto mb-14 lg:mb-16">
          <h2
            id="diagnostic-facilities-heading"
            className="font-heading text-[clamp(1.9rem,2.9vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#102A50]"
          >
            {diagnosticFacilitiesSection.headingPrefix}
            <span className="text-[#079B55]">{diagnosticFacilitiesSection.headingHighlight}</span>
          </h2>
          <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.68] text-[#455E6C] max-w-[740px] mx-auto">
            {diagnosticFacilitiesSection.description}
          </p>
        </div>

        {/* Row 1: 3 Prominent Glass Facility Cards (Ultrasound, Laboratory, X-ray) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {row1Cards.map((card) => (
            <article
              key={card.id}
              id={card.anchorId}
              data-df-row1-card
              className="group facilities-glass-card relative overflow-hidden p-5 sm:p-6 flex flex-col h-full min-h-[380px] lg:min-h-[410px] scroll-mt-28"
            >
              {/* Prominent Rounded Image */}
              <div className="rounded-[18px] overflow-hidden border border-white/95 shadow-[0_10px_26px_rgba(16,42,80,0.08)] bg-[#E3F4EC] h-[205px] xl:h-[235px] shrink-0">
                <ClinicImage
                  src={FACILITIES_IMAGES[card.imageKey]}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  objectPosition="center center"
                />
              </div>

              {/* Card Body */}
              <div className="mt-5 flex items-start gap-3.5 flex-1">
                <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C5EAD7] flex items-center justify-center shrink-0 mt-0.5">
                  <DiagnosticFacilityIcon icon={card.icon} />
                </div>
                <div className="min-w-0 flex-1 flex flex-col h-full">
                  <h3 className="font-heading text-[19px] xl:text-[20.5px] font-extrabold leading-[1.28] text-[#102A50]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] lg:text-[15px] leading-[1.6] text-[#486270]">
                    {card.description}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-[12.5px]">
                    <span className="font-medium text-[#587280]">
                      {getLocalizedFacilityStatusLabel(card.status, language)}
                    </span>
                    {onOpenDiagnosticDetail && (
                      <a
                        href={getCardHref(card)}
                        aria-label={`${uiLabels.detailsButton}: ${card.title}`}
                        onClick={(event) => {
                          event.preventDefault();
                          onOpenDiagnosticDetail(getCardHref(card));
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#079B55] hover:text-[#087B4B] transition-colors cursor-pointer shrink-0"
                      >
                        <span>{uiLabels.detailsButton}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Thin Green Bottom Accent Bar matching reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.5px] bg-gradient-to-r from-[#079B55]/80 via-[#159B94]/70 to-[#079B55]/80"
              />
            </article>
          ))}
        </div>

        {/* Row 2: 2 Wider Horizontal Glass Cards (ECG & Cardiac, Pulmonary Function Testing) */}
        <div className="mt-7 lg:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          {row2Cards.map((card) => (
            <article
              key={card.id}
              id={card.anchorId}
              data-df-row2-card
              className="group facilities-glass-card relative overflow-hidden p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center min-h-[250px] lg:min-h-[275px] scroll-mt-28"
            >
              {/* Left Rounded Photo (~48%) */}
              <div className="sm:col-span-6 rounded-[18px] overflow-hidden border border-white/95 shadow-[0_10px_26px_rgba(16,42,80,0.08)] bg-[#E3F4EC] h-[210px] sm:h-full sm:min-h-[225px]">
                <ClinicImage
                  src={FACILITIES_IMAGES[card.imageKey]}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  objectPosition="center center"
                />
              </div>

              {/* Right Content (~52%) */}
              <div className="sm:col-span-6 flex flex-col justify-center h-full py-1">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C5EAD7] flex items-center justify-center shrink-0 mt-0.5">
                    <DiagnosticFacilityIcon icon={card.icon} />
                  </div>
                  <h3 className="font-heading text-[20px] xl:text-[21.5px] font-extrabold leading-[1.25] text-[#102A50]">
                    {card.title}
                  </h3>
                </div>

                <p className="mt-3 text-[15px] leading-[1.62] text-[#486270]">
                  {card.description}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-medium text-[#587280]">
                    {getLocalizedFacilityStatusLabel(card.status, language)}
                  </span>
                  {onOpenDiagnosticDetail && (
                    <a
                      href={getCardHref(card)}
                      aria-label={`${uiLabels.detailsButton}: ${card.title}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onOpenDiagnosticDetail(getCardHref(card));
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-[#079B55] hover:text-[#087B4B] transition-colors cursor-pointer shrink-0"
                    >
                      <span>{uiLabels.detailsButton}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Thin Green Bottom Accent Bar matching reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.5px] bg-gradient-to-r from-[#079B55]/80 via-[#159B94]/70 to-[#079B55]/80"
              />
            </article>
          ))}
        </div>

        {/* Quiet Availability & Approval Footnote */}
        <p className="mt-7 text-center text-[13px] text-[#556E7C]">
          {diagnosticFacilitiesSection.statusFootnote}
        </p>
      </div>
    </section>
  );
};

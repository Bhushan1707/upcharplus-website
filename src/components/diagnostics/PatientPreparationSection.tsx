import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Info, Phone, X } from 'lucide-react';
import {
  diagnosticMotion,
  type DiagnosticsLocaleContent,
  type PatientPreparationCard,
} from '../../config/diagnosticsData';
import { useScrollLock } from '../../utils/useScrollLock';
import { PreparationCardIcon } from './DiagnosticIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface PatientPreparationSectionProps {
  content: DiagnosticsLocaleContent['preparationSection'];
  onContactReception: () => void;
}

export const PatientPreparationSection: React.FC<PatientPreparationSectionProps> = ({
  content,
  onContactReception,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCard, setSelectedCard] = useState<PatientPreparationCard | null>(null);
  useScrollLock(selectedCard !== null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-prep-eyebrow]');
      const headingLine = el.querySelector('[data-prep-heading-line]');
      const subtitle = el.querySelector('[data-prep-subtitle]');
      const cards = el.querySelectorAll('[data-prep-card]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: diagnosticMotion.scroll.revealStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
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
            duration: diagnosticMotion.duration.heading,
            ease: diagnosticMotion.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.06
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: diagnosticMotion.duration.paragraph,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCard]);

  return (
    <section
      ref={sectionRef}
      id="patient-information"
      aria-labelledby="patient-prep-heading"
      className="relative py-14 lg:py-18 bg-gradient-to-b from-[#F4FBF8] to-[#EEF9F4] overflow-x-clip scroll-mt-24"
    >
      <div className="upchar-container relative z-10">
        {/* Section Header */}
        <div className="max-w-[740px] mb-9 lg:mb-11">
          <p
            data-prep-eyebrow
            className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#008477] mb-2"
          >
            {content.eyebrow}
          </p>
          <h2
            id="patient-prep-heading"
            className="font-heading text-[clamp(1.95rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#09254A]"
          >
            <span className="heading-mask">
              <span data-prep-heading-line className="heading-line">
                {content.heading}
              </span>
            </span>
          </h2>
          <p
            data-prep-subtitle
            className="mt-3 text-[15px] lg:text-[16px] leading-[1.6] text-[#405765]"
          >
            {content.subtitle}
          </p>
        </div>

        {/* 4 Compact Glass Cards in One Horizontal Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
          {content.cards.map((card) => (
            <button
              key={card.id}
              type="button"
              data-prep-card
              onClick={() => setSelectedCard(card)}
              className="group diagnostic-glass rounded-[20px] p-5 sm:p-6 text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008477]"
            >
              <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C3E9D6] flex items-center justify-center shrink-0 transition-colors duration-250 group-hover:bg-white group-hover:border-[#94D8B5]">
                <PreparationCardIcon icon={card.icon} />
              </div>

              <h3 className="mt-4 font-heading text-[16.5px] xl:text-[17.5px] font-bold leading-[1.3] text-[#09254A] group-hover:text-[#008477] transition-colors">
                {card.title}
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4C6573]">
                {card.description}
              </p>

              <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#009747]">
                <span>{card.actionLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 stroke-[2.3] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Clinic Preparation Guidance Modal (No Unapproved Fasting/Medication Instructions) */}
      {selectedCard && (
        <div
          role="dialog"
          data-lenis-prevent
          aria-modal="true"
          aria-labelledby="prep-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label={content.modalCloseLabel}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 bg-[#071C3D]/50 backdrop-blur-[2px] cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-[540px] max-h-[88dvh] overflow-y-auto overscroll-contain rounded-[24px] bg-white border border-[#D8EDE3] shadow-[0_24px_60px_rgba(9,37,74,0.2)] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5F2EC]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C3E9D6] flex items-center justify-center shrink-0">
                  <PreparationCardIcon icon={selectedCard.icon} />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#008477]">
                    {content.modalTitleSuffix}
                  </p>
                  <h3
                    id="prep-modal-title"
                    className="font-heading text-[20px] font-bold text-[#09254A] leading-snug"
                  >
                    {selectedCard.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label={content.modalCloseLabel}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#4C6573] hover:bg-[#EDF8F3] hover:text-[#09254A] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#324D5E]">
              {selectedCard.enquiryNotice}
            </p>

            <ul className="mt-4 space-y-2.5">
              {selectedCard.clinicGuidancePoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#1D3B53]"
                >
                  <span
                    className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#E3F6EC] border border-[#BCE6D1] text-[#009747] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 stroke-[2.8]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-[14px] bg-[#F3FAF7] border border-[#DCEEE5] p-3.5 flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[#4C6573]">
              <Info className="w-4 h-4 text-[#008477] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{content.modalDisclaimer}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="px-4 py-2.5 rounded-full text-[13.5px] font-semibold text-[#3C5869] hover:bg-[#F2F8F5] transition-colors cursor-pointer"
              >
                {content.modalCloseLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCard(null);
                  onContactReception();
                }}
                className="btn-primary-green inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              >
                <Phone className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                <span>{content.modalEnquiryCta}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

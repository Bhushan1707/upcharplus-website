import React from 'react';
import { ArrowRight, Headset } from 'lucide-react';
import { contactConfig } from '../../config/contactConfig';
import type { PatientInfoLocaleContent } from '../../config/patientInformationData';
import { resolvePatientContactActions } from '../../utils/patientInfoUtils';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { WhatsAppOutlineIcon } from './PatientInfoIcons';

interface PatientAssistanceCTAProps {
  content: PatientInfoLocaleContent['assistanceCta'];
  onContactUs: () => void;
}

export const PatientAssistanceCTA: React.FC<PatientAssistanceCTAProps> = ({
  content,
  onContactUs,
}) => {
  const { hasWhatsapp, whatsappHref } = resolvePatientContactActions({
    phone: contactConfig.phone,
    whatsapp: contactConfig.whatsapp,
  });

  return (
    <section aria-label={content.heading} className="relative pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pb-24">
      <div className="upchar-container max-w-[1520px]">
        <RevealOnScroll y={22}>
          <div className="patient-assistance-cta relative overflow-hidden rounded-[26px] px-7 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-11 text-white">
            {/* Subtle organic light-emerald waves inside deep green banner */}
            <svg
              viewBox="0 0 1200 220"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-30"
              aria-hidden="true"
            >
              <circle cx="960" cy="40" r="220" fill="#2AD184" fillOpacity="0.35" />
              <circle cx="160" cy="210" r="190" fill="#00B06A" fillOpacity="0.32" />
              <path
                d="M0 165 C280 110, 560 215, 860 155 C1020 122, 1120 80, 1200 95 L1200 220 L0 220 Z"
                fill="#044E3D"
                fillOpacity="0.45"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
              {/* Left side: White headset icon + Heading + Description */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-6 flex-1">
                <div className="w-16 h-16 rounded-2xl bg-white/12 border border-white/25 backdrop-blur-md flex items-center justify-center shrink-0">
                  <Headset className="w-8 h-8 text-white" strokeWidth={1.7} aria-hidden="true" />
                </div>

                <div>
                  <h2 className="text-[26px] sm:text-[30px] font-bold leading-tight text-white">
                    {content.heading}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.6] text-white/88 max-w-[580px]">
                    {content.description}
                  </p>
                </div>
              </div>

              {/* Thin translucent vertical divider on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block w-px h-16 bg-white/25 shrink-0"
              />

              {/* Right side: White glass pill CTA */}
              <div className="shrink-0">
                {hasWhatsapp && whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white/95 hover:bg-white text-[#007A48] px-7 py-3.5 text-[15px] font-semibold shadow-[0_12px_28px_rgba(3,52,40,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <WhatsAppOutlineIcon className="w-5 h-5 text-[#00984F]" />
                    <span>{content.whatsappButtonLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onContactUs}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white/95 hover:bg-white text-[#007A48] px-7 py-3.5 text-[15px] font-semibold shadow-[0_12px_28px_rgba(3,52,40,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>{content.fallbackButtonLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

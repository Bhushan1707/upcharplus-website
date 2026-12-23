import React from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import {
  PATIENT_INFO_ASSETS,
  type PatientInfoLocaleContent,
} from '../../config/patientInformationData';
import { RevealImage, RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface ReportsAndFollowUpProps {
  content: PatientInfoLocaleContent['reportsSection'];
  onContactReception: () => void;
}

export const ReportsAndFollowUp: React.FC<ReportsAndFollowUpProps> = ({
  content,
  onContactReception,
}) => {
  return (
    <section id="reports-follow-up" className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <div className="upchar-container max-w-[1520px]">
        <RevealOnScroll y={18}>
          <div className="flex items-start gap-3 mb-7">
            <span
              aria-hidden="true"
              className="mt-1.5 w-[3.5px] h-7 rounded-full bg-[#00984F] shrink-0"
            />
            <div>
              <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.2] text-[#102B50]">
                {content.heading}
              </h2>
            </div>
          </div>
        </RevealOnScroll>

        {/* Single spacious horizontal glass panel */}
        <div className="patient-glass-panel p-6 sm:p-8 lg:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Side: Professional de-identified report review photograph */}
            <div className="lg:col-span-5">
              <RevealImage
                className="w-full"
                maskClassName="rounded-[20px] overflow-hidden border border-white/90 bg-[#EAF7F1] shadow-[0_12px_30px_rgba(16,43,80,0.07)] aspect-[16/10]"
              >
                <img
                  {...getResponsiveImageProps(PATIENT_INFO_ASSETS.reportsHandover)}
                  src={PATIENT_INFO_ASSETS.reportsHandover}
                  alt={content.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </RevealImage>
            </div>

            {/* Right Side: Introduction + Checklist + Contact Reception action */}
            <div className="lg:col-span-7">
              <RevealOnScroll y={16}>
                <p className="text-[15.5px] leading-[1.68] text-[#455B69] font-medium">
                  {content.introduction}
                </p>
              </RevealOnScroll>

              <StaggerContainer stagger={0.07} y={14} className="mt-5 space-y-3.5">
                {content.items.map((item, idx) => (
                  <div
                    key={idx}
                    data-stagger-item
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#263C52]"
                  >
                    <CheckCircle2
                      className="w-[19px] h-[19px] text-[#00984F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </StaggerContainer>

              <RevealOnScroll y={12} delay={0.18}>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={onContactReception}
                    className="btn-secondary-outline px-5 py-2.5 text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
                    <span>{content.contactReceptionLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
                  </button>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

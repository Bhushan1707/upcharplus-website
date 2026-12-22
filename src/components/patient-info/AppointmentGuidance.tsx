import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Info, Laptop, Phone, X } from 'lucide-react';
import { contactConfig } from '../../config/contactConfig';
import type { PatientInfoLocaleContent } from '../../config/patientInformationData';
import { resolvePatientContactActions } from '../../utils/patientInfoUtils';
import { RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { WhatsAppOutlineIcon } from './PatientInfoIcons';

interface AppointmentGuidanceProps {
  content: PatientInfoLocaleContent['appointmentGuidance'];
  onContactUs: () => void;
}

export const AppointmentGuidance: React.FC<AppointmentGuidanceProps> = ({
  content,
  onContactUs,
}) => {
  const [unavailableChannel, setUnavailableChannel] = useState<'phone' | 'whatsapp' | null>(null);
  const contactActions = resolvePatientContactActions({
    phone: contactConfig.phone,
    whatsapp: contactConfig.whatsapp,
  });

  const handlePhoneClick = () => {
    if (contactActions.phoneHref) {
      window.location.href = contactActions.phoneHref;
      return;
    }
    setUnavailableChannel('phone');
  };

  const handleWhatsAppClick = () => {
    if (contactActions.whatsappHref) {
      window.location.href = contactActions.whatsappHref;
      return;
    }
    setUnavailableChannel('whatsapp');
  };

  return (
    <section
      id="book-appointment"
      className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div className="upchar-container max-w-[1520px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-start">
          {/* Left Column: Appointment Methods */}
          <div className="lg:col-span-6">
            <RevealOnScroll y={20}>
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-[3.5px] h-7 rounded-full bg-[#00984F] shrink-0"
                />
                <div>
                  <h2 className="text-[clamp(1.75rem,2.5vw,2.2rem)] font-bold leading-[1.2] text-[#102B50]">
                    {content.heading}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#536477]">
                    {content.subtitle}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <StaggerContainer
              stagger={0.1}
              y={22}
              className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {/* Card 1: Online */}
              <article data-stagger-item className="patient-glass-card text-center px-4 py-6 flex flex-col items-center">
                <span className="w-12 h-12 rounded-2xl bg-[#EBF9F2] text-[#00984F] flex items-center justify-center">
                  <Laptop className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[#102B50]">
                  {content.methods.online.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#536477]">
                  {content.methods.online.description}
                </p>
              </article>

              {/* Card 2: Phone */}
              <button
                data-stagger-item
                type="button"
                onClick={handlePhoneClick}
                className="patient-glass-card group text-center px-4 py-6 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00984F]"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#EBF9F2] text-[#00984F] flex items-center justify-center group-hover:bg-[#00984F] group-hover:text-white transition-colors duration-200">
                  <Phone className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[#102B50]">
                  {content.methods.phone.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#536477]">
                  {content.methods.phone.description}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 whitespace-nowrap text-[12.5px] font-semibold text-[#00984F] group-hover:gap-1.5 transition-all">
                  <span>{contactConfig.phone || content.methods.phone.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </button>

              {/* Card 3: WhatsApp */}
              <button
                data-stagger-item
                type="button"
                onClick={handleWhatsAppClick}
                className="patient-glass-card group text-center px-4 py-6 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00984F]"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#EBF9F2] text-[#00984F] flex items-center justify-center group-hover:bg-[#00984F] group-hover:text-white transition-colors duration-200">
                  <WhatsAppOutlineIcon className="w-6 h-6" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[#102B50]">
                  {content.methods.whatsapp.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#536477]">
                  {content.methods.whatsapp.description}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 whitespace-nowrap text-[12.5px] font-semibold text-[#00984F] group-hover:gap-1.5 transition-all">
                  <span>{content.methods.whatsapp.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </button>
            </StaggerContainer>

            {/* Graceful inline availability panel when phone/WhatsApp is not yet configured */}
            {unavailableChannel && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-2xl border border-[#CBEAD9] bg-[#F2FBF7] p-4 flex items-start gap-3 text-[13.5px] text-[#334B5D]"
              >
                <Info className="w-4 h-4 text-[#00984F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="leading-[1.6]">
                    {unavailableChannel === 'phone'
                      ? content.unavailableNotice.phone
                      : content.unavailableNotice.whatsapp}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onContactUs}
                      className="text-[13px] font-semibold text-[#102B50] hover:text-[#00984F] underline underline-offset-4 cursor-pointer"
                    >
                      {content.unavailableNotice.contactCta}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setUnavailableChannel(null)}
                  aria-label="Dismiss notice"
                  className="p-1 rounded-full text-[#536477] hover:bg-[#E1F4EB] hover:text-[#102B50] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Simple Appointment Process (with subtle vertical divider on lg+) */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#DCECE5] lg:pl-10 xl:pl-12">
            <RevealOnScroll y={20}>
              <h3 className="text-[21px] sm:text-[23px] font-bold text-[#102B50]">
                {content.processHeading}
              </h3>
            </RevealOnScroll>

            <StaggerContainer
              stagger={0.1}
              y={18}
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
            >
              {content.steps.map((step, index) => (
                <div
                  key={step.number}
                  data-stagger-item
                  className="relative flex flex-col items-start sm:items-center sm:text-center"
                >
                  <div className="flex items-center justify-center w-full sm:w-auto">
                    <span className="w-12 h-12 rounded-full bg-[#E5F7EE] border border-[#C6ECDA] text-[#00984F] text-[15px] font-bold tabular-nums flex items-center justify-center shadow-[0_6px_16px_rgba(0,152,79,0.08)]">
                      {step.number}
                    </span>
                  </div>

                  {index < content.steps.length - 1 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="hidden xl:block w-4 h-4 text-[#00984F]/70 absolute -right-[18px] top-4"
                    />
                  )}

                  <h4 className="mt-4 text-[15px] font-semibold text-[#102B50] leading-snug">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#536477]">
                    {step.description}
                  </p>
                </div>
              ))}
            </StaggerContainer>

            {/* Clear notice distinguishing appointment request from confirmed slot */}
            <RevealOnScroll y={14} delay={0.15}>
              <div className="mt-7 rounded-2xl bg-[#F2FBF7] border border-[#DCECE5] px-4 py-3.5 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#536477]">
                <Info className="w-4 h-4 text-[#00984F] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{content.processNote}</p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsappHref,
  contactConfig,
  normalizeDialableNumber,
  type ContactLocaleContent,
} from '../../config/contactConfig';
import { StaggerContainer } from '../motion/MotionPrimitives';
import { WhatsAppIcon } from './ContactIcons';

interface QuickContactCardsProps {
  content: ContactLocaleContent['quickCards'];
  onScrollToEnquiry: () => void;
  onScrollToLocation: () => void;
}

export const QuickContactCards: React.FC<QuickContactCardsProps> = ({
  content,
  onScrollToEnquiry,
  onScrollToLocation,
}) => {
  const dialablePhone = normalizeDialableNumber(contactConfig.phone);
  const whatsappHref = buildWhatsappHref(contactConfig.whatsapp);
  const emailAddress = contactConfig.email;

  const baseCardClass =
    'group relative flex items-center gap-3.5 sm:gap-4 rounded-[20px] bg-white/90 backdrop-blur-md border border-[#E1EEE8] hover:border-[#9AD8B9] px-4 py-4 sm:px-5 sm:py-5 text-left shadow-[0_10px_28px_rgba(16,43,80,0.05),inset_0_1px_0_rgba(255,255,255,0.92)] hover:shadow-[0_16px_34px_rgba(7,155,80,0.1)] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-1 cursor-pointer h-full';

  const iconBoxClass =
    'w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#ECF9F3] border border-[#D4EFE1] flex items-center justify-center shrink-0 transition-transform duration-250 group-hover:scale-105';

  return (
    <section
      aria-label="Quick Contact Options"
      className="relative py-7 sm:py-8 lg:py-9 bg-gradient-to-b from-[#E7F7EF] via-[#EFFAF5] to-[#F4FBF8]"
    >
      <div className="upchar-container">
        <StaggerContainer
          stagger={0.09}
          y={18}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {/* Card 1: Call Us */}
          {dialablePhone ? (
            <a href={`tel:${dialablePhone}`} data-stagger-item className={baseCardClass}>
              <span className={iconBoxClass}>
                <Phone className="w-5 h-5 text-[#079B50] stroke-[1.95]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.call.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] font-medium text-[#079B50] tabular-nums truncate">
                  {contactConfig.phone}
                </span>
                <span className="mt-0.5 hidden sm:block text-[12px] text-[#536477] leading-snug">
                  {content.call.description}
                </span>
              </span>
            </a>
          ) : (
            <button
              type="button"
              data-stagger-item
              onClick={onScrollToEnquiry}
              className={baseCardClass}
            >
              <span className={iconBoxClass}>
                <Phone className="w-5 h-5 text-[#079B50] stroke-[1.95]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.call.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] text-[#536477] leading-snug">
                  {content.call.description}
                </span>
                <span className="mt-1 block text-[11.5px] font-medium text-[#006B52]">
                  {content.call.fallbackLabel}
                </span>
              </span>
            </button>
          )}

          {/* Card 2: WhatsApp */}
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-stagger-item
              className={baseCardClass}
            >
              <span className={iconBoxClass}>
                <WhatsAppIcon className="w-5 h-5 text-[#079B50]" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.whatsapp.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] font-medium text-[#079B50] tabular-nums truncate">
                  {contactConfig.whatsapp}
                </span>
                <span className="mt-0.5 hidden sm:block text-[12px] text-[#536477] leading-snug">
                  {content.whatsapp.description}
                </span>
              </span>
            </a>
          ) : (
            <button
              type="button"
              data-stagger-item
              onClick={onScrollToEnquiry}
              className={baseCardClass}
            >
              <span className={iconBoxClass}>
                <WhatsAppIcon className="w-5 h-5 text-[#079B50]" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.whatsapp.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] text-[#536477] leading-snug">
                  {content.whatsapp.description}
                </span>
                <span className="mt-1 block text-[11.5px] font-medium text-[#006B52]">
                  {content.whatsapp.fallbackLabel}
                </span>
              </span>
            </button>
          )}

          {/* Card 3: Email Us */}
          {emailAddress ? (
            <a href={`mailto:${emailAddress}`} data-stagger-item className={baseCardClass}>
              <span className={iconBoxClass}>
                <Mail className="w-5 h-5 text-[#079B50] stroke-[1.95]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.email.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] font-medium text-[#006B52] truncate">
                  {emailAddress}
                </span>
                <span className="mt-0.5 hidden sm:block text-[12px] text-[#536477] leading-snug">
                  {content.email.description}
                </span>
              </span>
            </a>
          ) : (
            <button
              type="button"
              data-stagger-item
              onClick={onScrollToEnquiry}
              className={baseCardClass}
            >
              <span className={iconBoxClass}>
                <Mail className="w-5 h-5 text-[#079B50] stroke-[1.95]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                  {content.email.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[13px] text-[#536477] leading-snug">
                  {content.email.fallbackLabel}
                </span>
              </span>
            </button>
          )}

          {/* Card 4: Visit Us */}
          <button
            type="button"
            data-stagger-item
            onClick={onScrollToLocation}
            className={baseCardClass}
          >
            <span className={iconBoxClass}>
              <MapPin className="w-5 h-5 text-[#079B50] stroke-[1.95]" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-[15.5px] sm:text-[16.5px] font-bold text-[#102B50] leading-snug">
                {content.visit.title}
              </span>
              <span className="mt-0.5 block text-[12.5px] sm:text-[13px] text-[#536477] leading-snug">
                {content.visit.description}
              </span>
            </span>
          </button>
        </StaggerContainer>
      </div>
    </section>
  );
};

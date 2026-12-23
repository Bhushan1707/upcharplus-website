import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsappHref,
  contactConfig,
  normalizeDialableNumber,
  type ContactLanguage,
  type ContactLocaleContent,
} from '../../config/contactConfig';
import { WhatsAppIcon } from './ContactIcons';
import { WhatsAppButton } from '../WhatsAppButton';
import { GoogleMap } from './GoogleMap';

interface CentreDetailsProps {
  language: ContactLanguage;
  content: ContactLocaleContent['centre'];
}

export const CentreDetails: React.FC<CentreDetailsProps> = ({ language, content }) => {
  const dialablePhone = normalizeDialableNumber(contactConfig.phone);
  const whatsappHref = buildWhatsappHref(contactConfig.whatsapp);

  const iconSquareClass =
    'w-10 h-10 rounded-xl bg-[#ECF9F3] border border-[#D4EFE1] flex items-center justify-center shrink-0';

  return (
    <div id="centre-location" className="relative scroll-mt-24 flex flex-col justify-between h-full">
      {/* Subtle Soft Mint Medical Plus Watermark in Upper-Right Corner Matching Reference */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden sm:block absolute -top-2 -right-2 w-24 h-24 text-[#DDF5EA] opacity-90"
        aria-hidden="true"
      >
        <rect x="42" y="10" width="36" height="100" rx="12" fill="currentColor" />
        <rect x="10" y="42" width="100" height="36" rx="12" fill="currentColor" />
      </svg>

      <div className="relative z-10">
        {/* 1. Our Centre Heading */}
        <div className="inline-flex items-center gap-2.5 mb-2.5">
          <span className="w-6 h-[2px] rounded-full bg-[#079B50]" aria-hidden="true" />
          <span className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#079B50]">
            {content.eyebrow}
          </span>
        </div>

        <h2 className="font-heading text-[clamp(1.65rem,2.4vw,2.15rem)] font-extrabold leading-[1.12] tracking-[-0.024em]">
          <span className="text-[#102B50]">UPCHAR </span>
          <span className="text-[#079B50]">PLUS</span>
        </h2>
        <p className="mt-1 text-[12.5px] font-bold tracking-[0.09em] uppercase text-[#102B50]">
          {contactConfig.clinicSubtitle}
        </p>

        {/* 2–5. Address, Phone, Email, WhatsApp in strict required order */}
        <ul className="mt-6 space-y-4">
          {/* 2. Full Official Address */}
          <li className="flex items-start gap-3.5">
            <span className={iconSquareClass}>
              <MapPin className="w-4.5 h-4.5 text-[#079B50] stroke-[2]" aria-hidden="true" />
            </span>
            <div className="pt-0.5 min-w-0">
              <span className="sr-only">{content.locationLabel}: </span>
              <p className="text-[14.5px] leading-[1.6] font-medium text-[#1F3A56]">
                {contactConfig.address}
              </p>
            </div>
          </li>

          {/* 3. Phone Number */}
          <li className="flex items-center gap-3.5">
            <span className={iconSquareClass}>
              <Phone className="w-4.5 h-4.5 text-[#079B50] stroke-[2]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="sr-only">{content.phoneLabel}: </span>
              {dialablePhone ? (
                <a
                  href={`tel:${dialablePhone}`}
                  className="text-[14.5px] font-medium text-[#1F3A56] hover:text-[#079B50] transition-colors tabular-nums"
                >
                  {contactConfig.phone}
                </a>
              ) : (
                <span className="text-[14.5px] text-[#536477]">
                  {content.phoneLabel}: {content.pendingLabel}
                </span>
              )}
            </div>
          </li>

          <li>
            <WhatsAppButton className="w-full sm:w-auto" />
          </li>

          {/* 4. Email */}
          <li className="flex items-center gap-3.5">
            <span className={iconSquareClass}>
              <Mail className="w-4.5 h-4.5 text-[#079B50] stroke-[2]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="sr-only">{content.emailLabel}: </span>
              {contactConfig.email ? (
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="text-[14.5px] font-medium text-[#1F3A56] hover:text-[#079B50] transition-colors break-all"
                >
                  {contactConfig.email}
                </a>
              ) : (
                <span className="text-[14.5px] text-[#536477]">
                  {content.emailLabel}: {content.pendingLabel}
                </span>
              )}
            </div>
          </li>

          {/* 5. WhatsApp */}
          <li className="flex items-center gap-3.5">
            <span className={iconSquareClass}>
              <WhatsAppIcon className="w-4.5 h-4.5 text-[#079B50]" />
            </span>
            <div className="min-w-0">
              <span className="sr-only">{content.whatsappLabel}: </span>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14.5px] font-medium text-[#1F3A56] hover:text-[#079B50] transition-colors tabular-nums"
                >
                  {contactConfig.whatsapp}
                </a>
              ) : (
                <span className="text-[14.5px] text-[#536477]">
                  {content.whatsappLabel}: {content.pendingLabel}
                </span>
              )}
            </div>
          </li>
        </ul>

        {/* 6. Get Directions Button */}
        <div className="mt-6">
          <a
            href={contactConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-green inline-flex items-center justify-center gap-2.5 px-7 py-3 text-[14.5px] font-semibold whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
            <span>{content.getDirectionsCta}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.15] btn-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 7. Interactive Google Map Directly Below Centre Details */}
      <GoogleMap language={language} content={content} />
    </div>
  );
};

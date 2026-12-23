import React from 'react';
import { WHATSAPP_LABELS, buildWhatsappHref, contactConfig } from '../config/contactConfig';
import { useLanguage } from '../context/LanguageContext';

/** WhatsApp's own glyph, for places where the brand must be recognisable at a glance. */
export function WhatsAppGlyph({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075E54]';

const VARIANT_CLASSES = {
  solid: `inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-[14.5px] font-semibold text-[#06281F] shadow-[0_8px_20px_rgba(37,211,102,0.24)] transition-colors duration-200 hover:bg-[#1FC15C] ${focusClass}`,
  outline: `btn-secondary-outline inline-flex items-center justify-center gap-2.5 px-6 py-3 text-[14px] font-semibold ${focusClass}`,
  link: `inline-flex items-center gap-1.5 font-semibold text-[#00704A] underline decoration-[#8CD0AE] underline-offset-4 hover:text-[#00542F] ${focusClass}`,
  floating: `grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(7,55,46,0.28)] transition-[transform,background-color] duration-200 hover:bg-[#1FC15C] motion-safe:hover:scale-105 ${focusClass}`,
};

interface WhatsAppButtonProps {
  variant?: keyof typeof VARIANT_CLASSES;
  /** Text the visitor sees prefilled, and can edit, in WhatsApp. Defaults to the appointment enquiry. */
  message?: string;
  label?: string;
  className?: string;
}

/** Clicks are counted by the site-wide link tracking in utils/analytics.ts, without the message. */
export function WhatsAppButton({ variant = 'solid', message, label, className = '' }: WhatsAppButtonProps) {
  const { language } = useLanguage();
  const labels = WHATSAPP_LABELS[language];
  const href = buildWhatsappHref(contactConfig.whatsapp, message);
  if (!href) return null;

  const isFloating = variant === 'floating';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isFloating ? labels.floating : undefined}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    >
      <WhatsAppGlyph
        className={isFloating ? 'h-7 w-7' : `h-[18px] w-[18px] shrink-0 ${variant === 'solid' ? '' : 'text-[#1DA851]'}`}
      />
      {!isFloating && <span>{label ?? labels.chat}</span>}
    </a>
  );
}

/**
 * Place last inside <main>. Being sticky rather than fixed, it stays in the corner of the
 * screen while scrolling but stops above the footer instead of covering it.
 */
export function FloatingWhatsAppButton() {
  return (
    <div className="pointer-events-none sticky bottom-0 z-30 h-0 print:hidden">
      <WhatsAppButton
        variant="floating"
        className="pointer-events-auto absolute bottom-4 right-4 sm:bottom-6 sm:right-6"
      />
    </div>
  );
}

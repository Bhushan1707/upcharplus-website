import React from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { NAVIGATION_TRANSLATIONS } from '../../config/navigationConfig';
import { APPOINTMENT_DIALOG_ID } from '../AppointmentDialog';

interface AppointmentButtonProps {
  onClick: () => void;
  variant?: 'desktop' | 'compact';
}

export const AppointmentButton: React.FC<AppointmentButtonProps> = ({
  onClick,
  variant = 'desktop',
}) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={locale.bookAppointment}
        aria-haspopup="dialog"
        aria-controls={APPOINTMENT_DIALOG_ID}
        className={`h-[38px] rounded-full bg-gradient-to-r from-[#079B50] to-[#087A48] text-white px-3.5 text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-[0_6px_16px_rgba(7,155,80,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(7,155,80,0.3)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079B50]`}
      >
        <Calendar className="w-3.5 h-3.5 stroke-[2.2] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{locale.bookAppointment}</span>
        <span className="sm:hidden">{locale.bookAppointmentShort}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-header-cta
      onClick={onClick}
      aria-haspopup="dialog"
      aria-controls={APPOINTMENT_DIALOG_ID}
      className={`h-[43px] rounded-full bg-gradient-to-r from-[#079B50] via-[#068E54] to-[#087A48] text-white px-5 xl:px-6 text-[13.5px] xl:text-[14px] font-semibold inline-flex items-center gap-2 shadow-[0_8px_22px_rgba(7,155,80,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(7,155,80,0.32)] hover:brightness-[1.03] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079B50]`}
    >
      <Calendar className="w-4 h-4 stroke-[2.15] shrink-0" aria-hidden="true" />
      <span>{locale.bookAppointment}</span>
    </button>
  );
};

import React from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { NAVIGATION_TRANSLATIONS } from '../../config/navigationConfig';
import { APPOINTMENT_DIALOG_ID } from '../AppointmentDialog';

interface AppointmentButtonProps {
  onClick: () => void;
}

export const AppointmentButton: React.FC<AppointmentButtonProps> = ({ onClick }) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];

  return (
    <button
      type="button"
      data-header-cta
      onClick={onClick}
      aria-label={locale.bookAppointment}
      aria-haspopup="dialog"
      aria-controls={APPOINTMENT_DIALOG_ID}
      className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#079B50] via-[#068E54] to-[#087A48] px-2.5 text-[12px] font-semibold text-white shadow-[0_8px_22px_rgba(7,155,80,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(7,155,80,0.32)] hover:brightness-[1.03] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079B50] sm:px-3.5 min-[1200px]:h-[43px] min-[1200px]:gap-2 min-[1200px]:px-5 min-[1200px]:text-[13.5px] xl:px-6 xl:text-[14px]"
    >
      <Calendar className="hidden h-3.5 w-3.5 shrink-0 stroke-[2.15] min-[360px]:block min-[1200px]:h-4 min-[1200px]:w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{locale.bookAppointment}</span>
      <span className="sm:hidden">{locale.bookAppointmentShort}</span>
    </button>
  );
};

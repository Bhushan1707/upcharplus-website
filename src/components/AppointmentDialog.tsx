import { useLayoutEffect, useRef } from 'react';
import { CalendarPlus, MapPin, X } from 'lucide-react';
import { SITE_IMAGES } from '../config/siteContent';
import { UPCHAR_SHORT_ADDRESS, WHATSAPP_LABELS } from '../config/contactConfig';
import { NAVIGATION_TRANSLATIONS } from '../config/navigationConfig';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import { useScrollLock } from '../utils/useScrollLock';
import { AppointmentForm, type AppointmentServiceSelection } from './AppointmentForm';
import { ClinicImage } from './MedicalVisuals';
import { WhatsAppButton } from './WhatsAppButton';

export const APPOINTMENT_DIALOG_ID = 'appointment-booking-dialog';

const closeLabel = { en: 'Close booking form', mr: 'बुकिंग फॉर्म बंद करा', hi: 'बुकिंग फ़ॉर्म बंद करें' };

interface AppointmentDialogProps {
  open: boolean;
  onClose: () => void;
  serviceSelection?: AppointmentServiceSelection;
}

export function AppointmentDialog({ open, onClose, serviceSelection }: AppointmentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Mounted on first open, then kept so that closing does not lose what was typed
  const hasOpenedRef = useRef(false);
  if (open) hasOpenedRef.current = true;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { language } = useLanguage();
  const { appointment, appointmentForm } = HOME_CONTENT_BY_LANG[language];
  const clinicLocation = appointment.highlights.find((item) => item.id === 'location')?.title;

  useScrollLock(open);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const opener = document.activeElement;
    dialog.showModal();
    titleRef.current?.focus({ preventScroll: true });

    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id={APPOINTMENT_DIALOG_ID}
      data-lenis-prevent
      aria-labelledby="appointment-dialog-title"
      aria-describedby="appointment-dialog-description"
      className="appointment-booking-dialog fixed inset-0 m-auto w-[calc(100%-20px)] max-w-[1060px] max-h-[calc(100dvh-20px)] sm:w-[calc(100%-40px)] sm:max-h-[calc(100dvh-40px)] overflow-auto overscroll-contain rounded-[24px] border border-[#D7EBE1] bg-white p-0 shadow-[0_24px_100px_rgba(7,29,47,0.28)]"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <div className="grid lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.8fr)]">
        <aside className="hidden lg:flex min-w-0 flex-col bg-[#07372E] text-white">
          {open && (
            <ClinicImage
              src={SITE_IMAGES.heroReception}
              alt=""
              eager
              className="min-h-[218px] w-full grow object-cover object-center"
            />
          )}
          <div className="p-7 xl:p-8">
            <p className="font-heading text-[20px] font-extrabold leading-tight">Upchar PLUS</p>
            <p className="mt-1 text-[13px] text-[#D3EEE3]">{appointmentForm.dialogClinicType}</p>
            <div className="mt-5 flex items-start gap-2.5 border-t border-white/20 pt-4 text-[13px] leading-relaxed text-[#E2F4ED]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9CDEBF]" aria-hidden="true" />
              <span>{language === 'en' ? UPCHAR_SHORT_ADDRESS : clinicLocation}</span>
            </div>
          </div>
        </aside>
        <div className="min-w-0 px-5 py-6 sm:px-8 sm:py-9 lg:p-10">
          <div className="flex items-start justify-between gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#E8F7EF] text-[#007D49]">
              <CalendarPlus className="h-6 w-6" aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel[language]}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D8E9E0] bg-[#F3FAF6] text-[#10374A] hover:bg-[#E1F4EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00854E] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <h2
            ref={titleRef}
            tabIndex={-1}
            id="appointment-dialog-title"
            className="mt-4 font-heading text-[28px] leading-tight font-extrabold tracking-[-0.03em] text-[#09254A] sm:text-[38px]"
          >
            {NAVIGATION_TRANSLATIONS[language].bookAppointment}
          </h2>
          <p id="appointment-dialog-description" className="mt-2 text-[14px] leading-relaxed text-[#486371] sm:text-[15px]">
            {appointmentForm.dialogDescription}
          </p>

          {hasOpenedRef.current && <AppointmentForm serviceSelection={serviceSelection} />}

          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[14px] text-[#486371]">
            <span>{WHATSAPP_LABELS[language].prefer}</span>
            <WhatsAppButton variant="link" label={WHATSAPP_LABELS[language].chatWithTeam} />
          </p>
        </div>
      </div>
    </dialog>
  );
}

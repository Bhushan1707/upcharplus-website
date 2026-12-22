import React from 'react';
import { CalendarCheck2, MapPin, Stethoscope } from 'lucide-react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedHeading, RevealOnScroll } from './motion/MotionPrimitives';
import { AppointmentForm, type AppointmentServiceSelection } from './AppointmentForm';

interface AppointmentSectionProps {
  serviceSelection?: AppointmentServiceSelection;
}

const HIGHLIGHT_ICONS = {
  callback: CalendarCheck2,
  'under-one-roof': Stethoscope,
  location: MapPin,
} as const;

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ serviceSelection }) => {
  const { language } = useLanguage();
  const appointment = HOME_CONTENT_BY_LANG[language].appointment;

  return (
    <section
      id="appointment"
      className="relative scroll-mt-20 py-10 md:py-12 lg:py-14 bg-gradient-to-b from-[#E8F6EF] via-[#F1FAF6] to-[#FFFFFF] overflow-x-clip"
    >
      {/* Ambient translucent emerald & teal glows to bring the frosted glass card to life */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[8%] w-[420px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(0,151,71,0.14)_0%,rgba(0,132,119,0.06)_48%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[18%] w-[460px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(14,169,88,0.12)_0%,rgba(143,219,182,0.08)_45%,transparent_72%)] blur-2xl"
      />

      {/* Flowing translucent mint silk ribbon across the backdrop */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="apptSilkWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CBEFDE" stopOpacity="0.48" />
            <stop offset="52%" stopColor="#E1F6EC" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 78 C290 14, 590 165, 960 92 C1175 50, 1320 12, 1440 48 L1440 520 L0 520 Z"
          fill="url(#apptSilkWave)"
        />
      </svg>

      {/* Subtle botanical leaf accent in lower-left matching brand motif */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none hidden md:block absolute -left-8 bottom-0 w-36 h-36 opacity-45 blur-[1px] z-0"
        aria-hidden="true"
      >
        <path
          d="M12 170 C24 110, 62 72, 124 44 C98 92, 74 134, 12 170 Z"
          fill="#4CAF50"
          opacity="0.45"
        />
        <path
          d="M4 176 C12 128, 30 92, 68 58 C58 106, 42 142, 4 176 Z"
          fill="#2E7D32"
          opacity="0.35"
        />
        <path
          d="M36 178 C68 142, 114 126, 162 120 C122 148, 86 168, 36 178 Z"
          fill="#66BB6A"
          opacity="0.4"
        />
      </svg>

      <div className="upchar-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Editorial Column with Frosted Booking Highlights */}
          <div className="lg:col-span-5">
            <RevealOnScroll y={14}>
              <div className="inline-flex items-center gap-2.5 mb-2.5">
                <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#008C45] uppercase">
                  {appointment.eyebrow}
                </span>
              </div>
            </RevealOnScroll>

            <AnimatedHeading
              as="h2"
              className="text-[34px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-extrabold leading-[1.06] text-[#09254A]"
              lines={[
                {
                  text: appointment.headingLine1,
                  className: 'text-[#09254A] font-heading',
                },
                {
                  text: appointment.headingLine2,
                  className: 'font-editorial italic font-bold text-[#009747]',
                },
              ]}
            />

            <RevealOnScroll y={16} delay={0.08}>
              <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#455B69] max-w-[420px]">
                {appointment.description}
              </p>
            </RevealOnScroll>

            {/* Subtle frosted highlight list balancing the right glass form */}
            <RevealOnScroll y={18} delay={0.14}>
              <ul className="mt-5 space-y-2.5 max-w-[430px]">
                {appointment.highlights.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.id];
                  return (
                    <li
                      key={item.id}
                      className="appointment-glass-feature rounded-[16px] px-4 py-3 flex items-start gap-3"
                    >
                      <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E6F8EE] to-[#D4F2E3] border border-white text-[#009747] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Icon className="w-[18px] h-[18px] stroke-[2]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-[#09254A] leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-[1.48] text-[#536875]">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </RevealOnScroll>
          </div>

          {/* Right Premium Glassmorphism Form Column */}
          <div className="lg:col-span-7">
            <RevealOnScroll y={22} delay={0.1}>
              <AppointmentForm serviceSelection={serviceSelection} />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

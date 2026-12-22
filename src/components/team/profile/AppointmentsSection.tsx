import React from 'react';
import { Building2, MapPin } from 'lucide-react';
import type { HospitalAppointment } from '../../../config/teamData';
import { ProfileSectionHeader } from './ProfileSectionHeader';

interface AppointmentsSectionProps {
  headingPrefix: string;
  headingHighlight: string;
  appointments: HospitalAppointment[];
  footnote?: string | null;
}

export const AppointmentsSection: React.FC<AppointmentsSectionProps> = ({
  headingPrefix,
  headingHighlight,
  appointments,
  footnote,
}) => {
  if (appointments.length === 0) return null;

  return (
    <section data-prof-section aria-labelledby="profile-appointments-heading">
      <ProfileSectionHeader
        id="profile-appointments-heading"
        prefix={headingPrefix}
        highlight={headingHighlight}
      />

      {/* Clean two-column desktop grid as specified */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {appointments.map((item, idx) => (
          <article
            key={`${item.hospitalName}-${idx}`}
            data-prof-stagger-card
            className="profile-glass-card rounded-[20px] px-5 py-4.5 sm:px-6 sm:py-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="w-11 h-11 rounded-xl bg-[#EAF8F1] border border-[#CFECE0] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-[#079B50] stroke-[1.85]" aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-[16.5px] sm:text-[17.5px] font-bold leading-[1.28] text-[#102B50]">
                  {item.hospitalName}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[13.5px] text-[#4C6573]">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#0C9488] shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                  <span aria-hidden="true" className="text-[#BCDCCD]">
                    ·
                  </span>
                  <span className="font-semibold text-[#087A48]">{item.designation}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {footnote && (
        <p className="mt-3.5 text-[12.5px] leading-[1.55] text-[#5B7381]">{footnote}</p>
      )}
    </section>
  );
};

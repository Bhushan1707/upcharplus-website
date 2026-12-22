import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToSection } from '../../utils/smoothScroll';
import { FacilitiesHero } from './FacilitiesHero';
import { FacilitiesQuickNav } from './FacilitiesQuickNav';
import { ConsultationExperienceSection } from './ConsultationExperienceSection';
import { DiagnosticFacilitiesSection } from './DiagnosticFacilitiesSection';
import { PatientComfortSection } from './PatientComfortSection';
import { DaycareFacilitiesSection } from './DaycareFacilitiesSection';
import { SafetyStandardsSection } from './SafetyStandardsSection';
import { PatientJourneySection } from './PatientJourneySection';
import { FacilitiesCTA } from './FacilitiesCTA';

interface FacilitiesPageProps {
  onNavigateHome: () => void;
  onContactUs: () => void;
  onNavigateDiagnosticDetail: (href: string) => void;
}

const TRACKED_SECTION_TO_NAV_ID: Array<{ sectionId: string; navId: string }> = [
  { sectionId: 'consultation-rooms', navId: 'consultation-rooms' },
  { sectionId: 'diagnostic-facilities', navId: 'diagnostic-imaging' },
  { sectionId: 'laboratory-area', navId: 'laboratory' },
  { sectionId: 'ecg-cardiac', navId: 'ecg-cardiac' },
  { sectionId: 'patient-comfort', navId: 'reception' },
  { sectionId: 'day-care-facilities', navId: 'day-care-facilities' },
];

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({
  onNavigateHome,
  onContactUs,
  onNavigateDiagnosticDetail,
}) => {
  const [activeFacilityId, setActiveFacilityId] = useState<string | null>('consultation-rooms');

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, []);

  // Keep quick-navigation active indicator synchronized with scroll position
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const threshold = Math.max(150, window.innerHeight * 0.34);
      let current = 'consultation-rooms';

      for (const { sectionId, navId } of TRACKED_SECTION_TO_NAV_ID) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = navId;
        }
      }

      setActiveFacilityId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleSelectFacility = useCallback((targetSectionId: string, itemId: string) => {
    setActiveFacilityId(itemId);
    scrollToSection(`#${targetSectionId}`);
  }, []);

  const handleExploreCentre = useCallback(() => {
    setActiveFacilityId('consultation-rooms');
    scrollToSection('#consultation-rooms');
  }, []);

  return (
    <div className="bg-[#F4FBF8]">
      {/* Sections 2 & 3: Breadcrumb + Hero */}
      <FacilitiesHero
        onNavigateHome={onNavigateHome}
        onExploreCentre={handleExploreCentre}
      />

      {/* Section 4: 8-Item Facilities Quick Navigation */}
      <FacilitiesQuickNav
        activeFacilityId={activeFacilityId}
        onSelectFacility={handleSelectFacility}
      />

      {/* Section 5: The Upchar PLUS Experience / Dedicated Consultation Rooms */}
      <ConsultationExperienceSection />

      {/* Section 6: Diagnostic Facilities Under One Roof (3 + 2 Cards) */}
      <DiagnosticFacilitiesSection onOpenDiagnosticDetail={onNavigateDiagnosticDetail} />

      {/* Section 7: Patient Comfort & Convenience (3-Image Collage + 4 Mint Cards) */}
      <PatientComfortSection />

      {/* Section 8: Day-care Facilities */}
      <DaycareFacilitiesSection />

      {/* Section 9: Safety, Hygiene & Quality Standards */}
      <SafetyStandardsSection />

      {/* Section 10: Patient Healthcare Journey */}
      <PatientJourneySection />

      {/* Section 11: Appointment CTA Banner */}
      <FacilitiesCTA
        onContactUs={onContactUs}
      />
    </div>
  );
};

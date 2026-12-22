import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getPatientInfoContent } from '../../config/patientInformationData';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToSection } from '../../utils/smoothScroll';
import { PatientInformationHero } from './PatientInformationHero';
import { PatientQuickNavigation } from './PatientQuickNavigation';
import { AppointmentGuidance } from './AppointmentGuidance';
import { InvestigationPreparation } from './InvestigationPreparation';
import { PatientVisitChecklist } from './PatientVisitChecklist';
import { PatientJourneyTimeline } from './PatientJourneyTimeline';
import { ReportsAndFollowUp } from './ReportsAndFollowUp';
import { HealthLifestyleGuidance } from './HealthLifestyleGuidance';
import { PatientResources } from './PatientResources';
import { PatientAssistanceCTA } from './PatientAssistanceCTA';

const TRACKED_SECTION_IDS = [
  'book-appointment',
  'investigation-preparation',
  'before-your-visit',
  'during-your-visit',
  'reports-follow-up',
  'health-lifestyle',
];

interface PatientInformationPageProps {
  onNavigateHome: () => void;
  onContactUs: () => void;
  onNavigate: (href: string, id: string) => void;
}

export const PatientInformationPage: React.FC<PatientInformationPageProps> = ({
  onNavigateHome,
  onContactUs,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const content = getPatientInfoContent(language);
  const [activeAnchorId, setActiveAnchorId] = useState<string>('book-appointment');

  // Refresh GSAP ScrollTriggers when language text metrics change
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 130);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    return () => window.clearTimeout(timer);
  }, [language]);

  // Subtle scroll-spy for quick navigation active highlight
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const threshold = Math.max(150, window.innerHeight * 0.3);
      let current = TRACKED_SECTION_IDS[0];

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveAnchorId(current);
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

  const handleSelectAnchor = useCallback((anchor: string, id: string) => {
    setActiveAnchorId(id);
    scrollToSection(anchor);
  }, []);

  const handleExploreGuide = useCallback(() => {
    handleSelectAnchor('#book-appointment', 'book-appointment');
  }, [handleSelectAnchor]);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      data-patient-info-page
      data-patient-info-lang={language}
      className={`bg-gradient-to-b from-[#FFFFFF] via-[#F5FBF8] to-[#ECF8F2] ${
        isDevanagari ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]" : ''
      }`}
    >
      {/* Sections 02 & 03: Breadcrumb + Patient Information Hero */}
      <PatientInformationHero
        breadcrumb={content.breadcrumb}
        content={content.hero}
        onNavigateHome={onNavigateHome}
        onExploreGuide={handleExploreGuide}
      />

      {/* Section 04: Floating Glass Quick Navigation Strip */}
      <PatientQuickNavigation
        items={content.quickNav}
        activeSectionId={activeAnchorId}
        onSelectAnchor={handleSelectAnchor}
      />

      {/* Section 05: How to Book an Appointment + Simple Appointment Process */}
      <AppointmentGuidance
        content={content.appointmentGuidance}
        onContactUs={onContactUs}
      />

      {/* Section 06: Interactive Prepare for Your Investigation */}
      <InvestigationPreparation content={content.investigationsSection} />

      {/* Section 07: Before Your Visit – Interactive Checklist */}
      <PatientVisitChecklist content={content.checklistSection} />

      {/* Section 08: Your Visit Journey at Upchar PLUS */}
      <PatientJourneyTimeline content={content.journeySection} />

      {/* Section 09: Reports & Follow-up Care */}
      <ReportsAndFollowUp
        content={content.reportsSection}
        onContactReception={onContactUs}
      />

      {/* Section 10: General Health & Lifestyle Guidance */}
      <HealthLifestyleGuidance
        content={content.lifestyleSection}
        onExploreHealthAwareness={() => onNavigate('/health-awareness', 'health-awareness')}
      />

      {/* Section 11: Additional Patient Resources */}
      <PatientResources content={content.resourcesSection} onNavigate={onNavigate} />

      {/* Section 12: Need Assistance CTA */}
      <PatientAssistanceCTA content={content.assistanceCta} onContactUs={onContactUs} />
    </div>
  );
};

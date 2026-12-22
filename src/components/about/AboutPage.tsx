import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_CONTENT_BY_LANG } from '../../config/aboutContent';
import { useLanguage } from '../../context/LanguageContext';
import { AboutBanner } from './AboutBanner';
import { WhoWeAre } from './WhoWeAre';
import { VisionMission } from './VisionMission';
import { HealthcarePhilosophy } from './HealthcarePhilosophy';
import { FocusAreas } from './FocusAreas';
import { CoreValues } from './CoreValues';
import { UpcharDifference } from './UpcharDifference';
import { AboutLeadershipSection } from './AboutLeadershipSection';
import { AppointmentCTA } from './AppointmentCTA';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateToTeam: () => void;
  onNavigateToMember: (slug: string) => void;
  onContactUs: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHome,
  onNavigateToTeam,
  onNavigateToMember,
  onContactUs,
}) => {
  const { language, setLanguage } = useLanguage();
  const content = ABOUT_CONTENT_BY_LANG[language];

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 120);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    return () => window.clearTimeout(timer);
  }, [language]);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      data-about-page
      data-about-lang={language}
      className={
        isDevanagari
          ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"
          : undefined
      }
    >
      {/* Section 02: About Us Page Banner */}
      <AboutBanner
        content={content.banner}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigateHome={onNavigateHome}
      />

      {/* Section 03: Who We Are */}
      <WhoWeAre content={content.whoWeAre} />

      {/* Section 04: Our Vision & Mission */}
      <VisionMission content={content.visionMission} />

      {/* Section 05: Our Healthcare Philosophy (5-Step Care Journey) */}
      <HealthcarePhilosophy content={content.philosophy} />

      {/* Section 06: Our Key Focus Areas (4-Item Frosted Glass Strip) */}
      <FocusAreas content={content.focusAreas} />

      {/* Section 07: Our Core Values */}
      <CoreValues content={content.coreValues} />

      {/* Section 08: The Upchar PLUS Difference */}
      <UpcharDifference content={content.difference} />

      {/* Section 08B: Leadership & Management Introduction */}
      <AboutLeadershipSection
        language={language}
        onNavigateToTeam={onNavigateToTeam}
        onNavigateToMember={onNavigateToMember}
      />

      {/* Section 09: Appointment CTA Banner */}
      <AppointmentCTA
        content={content.cta}
        onContactUs={onContactUs}
      />
    </div>
  );
};

import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TEAM_CONTENT_BY_LANG } from '../../config/teamData';
import { useLanguage } from '../../context/LanguageContext';
import { AppointmentCTA } from '../about/AppointmentCTA';
import { LeadershipBanner } from './LeadershipBanner';
import { LeadershipIntro } from './LeadershipIntro';
import { LeadershipCategories } from './LeadershipCategories';
import { SharedVisionSection } from './SharedVisionSection';

interface LeadershipPageProps {
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onSelectMember: (slug: string) => void;
  onBookAppointment: () => void;
  onContactUs: () => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({
  onNavigateHome,
  onNavigateAbout,
  onSelectMember,
  onBookAppointment,
  onContactUs,
}) => {
  const { language } = useLanguage();
  const content = TEAM_CONTENT_BY_LANG[language];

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
      data-leadership-page
      data-team-lang={language}
      className={
        isDevanagari
          ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"
          : undefined
      }
    >
      {/* Section 02: Leadership & Management Banner */}
      <LeadershipBanner
        content={content.banner}
        onNavigateHome={onNavigateHome}
        onNavigateAbout={onNavigateAbout}
      />

      {/* Section 03: Leadership Introduction & Category Shortcuts */}
      <LeadershipIntro intro={content.intro} categories={content.categories} />

      {/* Our Doctors and Executive & Medical Administration */}
      <LeadershipCategories
        categories={content.categories}
        viewProfileLabel={content.viewProfileLabel}
        portraitPendingLabel={content.portraitPendingLabel}
        onSelectMember={onSelectMember}
      />

      {/* Section 07: United by a Shared Vision */}
      <SharedVisionSection content={content.sharedVision} />

      {/* Section 08: Appointment CTA Banner (Reused Internal Page Design) */}
      <AppointmentCTA
        content={content.cta}
        onBookAppointment={onBookAppointment}
        onContactUs={onContactUs}
      />
    </div>
  );
};

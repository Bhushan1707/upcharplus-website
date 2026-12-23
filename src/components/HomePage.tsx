import React, { useState } from 'react';
import { getDefaultHomeService, resolveServiceIdFromQuickValue } from '../utils/homeServicesUtils';
import {
  ABOUT_ROUTE_PATH,
  HEALTH_AWARENESS_ROUTE_PATH,
  TEAM_ROUTE_PATH,
  getHealthArticlePath,
  getTeamMemberPath,
} from '../utils/routing';
import { mapHomepageArticleToAwarenessSlug } from '../utils/healthAwarenessUtils';
import { scrollToSection } from '../utils/smoothScroll';
import { AboutSection } from './AboutSection';
import { AnimatedMarquee } from './AnimatedMarquee';
import { FacilitiesSection } from './FacilitiesSection';
import { FAQSection } from './FAQSection';
import { HealthAwareness } from './HealthAwareness';
import { HealthPackages } from './HealthPackages';
import { HeroSection } from './HeroSection';
import { LeadershipPreviewSection } from './LeadershipPreviewSection';
import { InteractiveServicesSection } from './services-explorer/InteractiveServicesSection';
import { WhyChooseUs } from './WhyChooseUs';

interface HomePageProps {
  onNavigate: (href: string, id: string) => void;
  onMeetDoctors: () => void;
  onSelectAppointmentService: (serviceValue: string) => void;
  onSelectPackage: (packageService: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onMeetDoctors,
  onSelectAppointmentService,
  onSelectPackage,
}) => {
  const [homeServiceId, setHomeServiceId] = useState(() => getDefaultHomeService().id);

  const handleSelectQuickService = (serviceValue: string) => {
    const serviceId = resolveServiceIdFromQuickValue(serviceValue);
    if (serviceId) setHomeServiceId(serviceId);
    onSelectAppointmentService(serviceValue);
    scrollToSection('#services');
  };

  return (
    <>
      <HeroSection onMeetDoctors={onMeetDoctors} onSelectQuickService={handleSelectQuickService} />

      <AboutSection />

      <InteractiveServicesSection
        activeServiceId={homeServiceId}
        onSelectService={setHomeServiceId}
        onViewServiceDetails={(href) => onNavigate(href, '')}
      />

      <AnimatedMarquee />

      <WhyChooseUs onLearnMore={() => onNavigate(ABOUT_ROUTE_PATH, 'about-us')} />

      <LeadershipPreviewSection
        onNavigateToTeam={() => onNavigate(TEAM_ROUTE_PATH, 'leadership')}
        onNavigateToMember={(slug) => onNavigate(getTeamMemberPath(slug), '')}
      />

      <FacilitiesSection />

      <HealthPackages onSelectPackage={onSelectPackage} />

      <FAQSection />

      <HealthAwareness
        onReadArticle={(article) =>
          onNavigate(getHealthArticlePath(mapHomepageArticleToAwarenessSlug(article.id)), '')
        }
        onExploreAll={() => onNavigate(HEALTH_AWARENESS_ROUTE_PATH, 'health-awareness')}
      />
    </>
  );
};

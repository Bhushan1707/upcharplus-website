import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToSection } from '../../utils/smoothScroll';
import { getVisibleHealthPackages } from '../../config/healthPackagesData';
import { getLocalizedVisibleHealthPackages } from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { PackagesHero } from './PackagesHero';
import { PackagesBenefitsStrip } from './PackagesBenefitsStrip';
import { PackagesGridSection } from './PackagesGridSection';
import { CheckupJourneySection } from './CheckupJourneySection';
import { DiagnosticSupportSection } from './DiagnosticSupportSection';
import { PreparationGuidelinesSection } from './PreparationGuidelinesSection';
import { WhoShouldExploreSection } from './WhoShouldExploreSection';
import { WhyChoosePackagesSection } from './WhyChoosePackagesSection';
import { PackagesCTA } from './PackagesCTA';
import { PackageDetailsModal } from './PackageDetailsModal';

interface HealthPackagesPageProps {
  initialPackageService?: string;
  onNavigateHome: () => void;
  onContactUs: () => void;
  onNavigateDiagnosticDetail: (href: string) => void;
}

export const HealthPackagesPage: React.FC<HealthPackagesPageProps> = ({
  initialPackageService,
  onNavigateHome,
  onContactUs,
  onNavigateDiagnosticDetail,
}) => {
  const { language } = useLanguage();
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    () => getVisibleHealthPackages().find((pkg) => pkg.serviceValue === initialPackageService)?.id ?? null
  );
  const selectedPackage = getLocalizedVisibleHealthPackages(language).find((pkg) => pkg.id === selectedPackageId) ?? null;

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleExplorePackages = useCallback(() => {
    scrollToSection('#health-packages-grid');
  }, []);

  const handleClosePackage = useCallback(() => setSelectedPackageId(null), []);

  return (
    <div className="bg-[#F4FBF8]">
      {/* Hero with Breadcrumb & Indian Family Photography */}
      <PackagesHero
        onNavigateHome={onNavigateHome}
        onExplorePackages={handleExplorePackages}
      />

      {/* 6-Item Healthcare Benefits Floating Glass Strip */}
      <PackagesBenefitsStrip />

      {/* 6 Official Health Check-up Packages (3x2 Responsive Grid) */}
      <PackagesGridSection
        onSelectPackage={(pkg) => setSelectedPackageId(pkg.id)}
      />

      {/* 4-Step Health Check-up Journey */}
      <CheckupJourneySection />

      {/* 5-Card Healthcare & Diagnostic Support Under One Roof */}
      <DiagnosticSupportSection onNavigateDiagnosticDetail={onNavigateDiagnosticDetail} />

      {/* 2-Column Preparation Guidelines & Important Information */}
      <PreparationGuidelinesSection />

      {/* 4-Card Who Should Explore These Packages? */}
      <WhoShouldExploreSection />

      {/* 4-Benefit Why Choose Upchar PLUS? */}
      <WhyChoosePackagesSection />

      {/* Dark-Green Appointment CTA Banner */}
      <PackagesCTA
        onContactUs={onContactUs}
      />

      {/* Reusable Package Details Modal */}
      <PackageDetailsModal
        selectedPackage={selectedPackage}
        onClose={handleClosePackage}
      />
    </div>
  );
};

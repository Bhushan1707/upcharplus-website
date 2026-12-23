import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../config/siteContent';
import {
  FOOTER_CLINIC_BY_LANG,
  NAVIGATION_TRANSLATIONS,
  getNavLabel,
  type NavTranslationKey,
} from '../config/navigationConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  ABOUT_ROUTE_PATH,
  CONTACT_ROUTE_PATH,
  DIAGNOSTICS_ROUTE_PATH,
  FACILITIES_ROUTE_PATH,
  FAQS_ROUTE_PATH,
  LOCATION_ROUTE_PATH,
  HEALTH_AWARENESS_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
  SERVICES_ROUTE_PATH,
  TEAM_ROUTE_PATH,
} from '../utils/routing';
import { UpcharLogo } from './UpcharLogo';
import { StaggerContainer } from './motion/MotionPrimitives';

interface FooterProps {
  onNavigate: (href: string, id: string) => void;
  onOpenLegal: (kind: 'privacy' | 'terms' | 'disclaimer') => void;
}

interface FooterLinkItem {
  id: string;
  href: string;
  translationKey: NavTranslationKey;
  isEnabled: boolean;
}

const FOOTER_ABOUT_LINKS: FooterLinkItem[] = [
  { id: 'about-us', href: ABOUT_ROUTE_PATH, translationKey: 'navigation.aboutUs', isEnabled: true },
  { id: 'leadership', href: TEAM_ROUTE_PATH, translationKey: 'navigation.leadership', isEnabled: true },
  { id: 'facilities', href: FACILITIES_ROUTE_PATH, translationKey: 'navigation.facilities', isEnabled: true },
];

const FOOTER_SERVICES_LINKS: FooterLinkItem[] = [
  { id: 'medical-services', href: SERVICES_ROUTE_PATH, translationKey: 'navigation.medicalServices', isEnabled: true },
  { id: 'diagnostics', href: DIAGNOSTICS_ROUTE_PATH, translationKey: 'navigation.diagnostics', isEnabled: true },
  { id: 'health-packages', href: PACKAGES_ROUTE_PATH, translationKey: 'navigation.healthPackages', isEnabled: true },
];

const FOOTER_PATIENT_RESOURCES_LINKS: FooterLinkItem[] = [
  { id: 'patient-information', href: PATIENT_INFO_ROUTE_PATH, translationKey: 'navigation.patientInformation', isEnabled: true },
  { id: 'faqs', href: FAQS_ROUTE_PATH, translationKey: 'navigation.faqs', isEnabled: true },
  { id: 'health-awareness', href: HEALTH_AWARENESS_ROUTE_PATH, translationKey: 'navigation.healthAwareness', isEnabled: true },
  { id: 'gallery', href: '/gallery', translationKey: 'navigation.gallery', isEnabled: false },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  const { language } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];
  const clinicLocale = FOOTER_CLINIC_BY_LANG[language];

  const renderLinkList = (links: FooterLinkItem[]) => (
    <ul className="space-y-2.5 text-[13.5px] text-[#C2DCD8]">
      {links.map((link) => {
        const label = getNavLabel(link.translationKey, language);
        if (!link.isEnabled) {
          return (
            <li key={link.id} className="flex items-center gap-2 text-[#8AB4AE]">
              <span>{label}</span>
              <span className="text-[10.5px] font-medium text-[#6C9D97]">
                ({locale.comingSoon})
              </span>
            </li>
          );
        }

        return (
          <li key={link.id}>
            <a
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href, link.id);
              }}
              className="hover:text-[#5BE69F] transition-colors"
            >
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <footer id="contact" className="relative bg-[#043B40] text-white overflow-hidden">
      {/* Organic Top Wave Transition from Mint Section Above */}
      <div className="w-full overflow-hidden leading-none bg-[#E9F6F0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-[42px] sm:h-[58px]"
        >
          <path
            d="M0 32 C260 6, 520 56, 860 40 C1140 26, 1320 4, 1440 16 L1440 72 L0 72 Z"
            fill="#043B40"
          />
          <path
            d="M0 24 C320 0, 620 48, 960 32 C1200 20, 1340 4, 1440 10 L1440 20 C1310 10, 1140 30, 860 44 C520 60, 260 12, 0 36 Z"
            fill="#1D9762"
            opacity="0.32"
          />
        </svg>
      </div>

      {/* Subtle Dark-Green Organic Corner Curves */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 w-72 sm:w-96 h-auto opacity-35"
        aria-hidden="true"
      >
        <path d="M420 260 L420 20 C310 60, 220 140, 140 260 Z" fill="#006D48" />
        <path d="M420 260 L420 100 C350 135, 290 190, 240 260 Z" fill="#009747" opacity="0.5" />
      </svg>

      <div className="upchar-container relative z-10 pt-10 pb-8">
        <StaggerContainer
          stagger={0.07}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-9"
        >
          {/* Brand Column */}
          <div data-stagger-item className="sm:col-span-2 lg:col-span-3 lg:pr-4">
            <UpcharLogo variant="footer" />
            <p className="mt-4 text-[13.5px] leading-[1.65] text-[#C2DCD8] max-w-[300px]">
              {clinicLocale.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate(CONTACT_ROUTE_PATH, 'contact')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 text-[#E5F5F2] px-3.5 py-2 text-[12px] font-semibold transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#4CE295]" aria-hidden="true" />
                <span>{getNavLabel('navigation.contact', language)}</span>
              </button>
            </div>
          </div>

          {/* Group 1: About */}
          <div data-stagger-item className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-5">
            <h3 className="text-[14.5px] font-bold text-white mb-3.5">
              {locale.footerGroups.about}
            </h3>
            {renderLinkList(FOOTER_ABOUT_LINKS)}
          </div>

          {/* Group 2: Services */}
          <div data-stagger-item className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-5">
            <h3 className="text-[14.5px] font-bold text-white mb-3.5">
              {locale.footerGroups.services}
            </h3>
            {renderLinkList(FOOTER_SERVICES_LINKS)}
          </div>

          {/* Group 3: Patient Resources */}
          <div data-stagger-item className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-5">
            <h3 className="text-[14.5px] font-bold text-white mb-3.5">
              {locale.footerGroups.patientResources}
            </h3>
            {renderLinkList(FOOTER_PATIENT_RESOURCES_LINKS)}
          </div>

          {/* Group 4: Contact */}
          <div data-stagger-item className="sm:col-span-2 lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-5">
            <h3 className="text-[14.5px] font-bold text-white mb-3.5">
              {locale.footerGroups.contact}
            </h3>
            <ul className="space-y-3 text-[13.5px] text-[#C2DCD8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4CE295] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={LOCATION_ROUTE_PATH}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(LOCATION_ROUTE_PATH, '');
                  }}
                  className="hover:text-[#5BE69F] transition-colors"
                >
                  {clinicLocale.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4CE295] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#5BE69F] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#4CE295] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{clinicLocale.timings}</span>
              </li>
            </ul>
          </div>
        </StaggerContainer>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-5 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#A4C7C2]">
          <p>{clinicLocale.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {locale.legal.privacy}
            </button>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {locale.legal.terms}
            </button>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {locale.legal.medicalDisclaimer}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

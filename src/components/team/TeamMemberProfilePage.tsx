import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Eye,
  FlaskConical,
  Globe,
  Home,
} from 'lucide-react';
import {
  LEADERSHIP_MOTION,
  TEAM_CONTENT_BY_LANG,
  getRelatedTeamMembers,
  getTeamMemberBySlug,
  type TeamLanguage,
} from '../../config/teamData';
import { TEAM_PROFILE_UI_EXTRAS_BY_LANG, getLocalizedTeamMember } from '../../config/teamTranslations';
import { useLanguage } from '../../context/LanguageContext';
import {
  ABOUT_ROUTE_PATH,
  HOME_ROUTE_PATH,
  TEAM_ROUTE_PATH,
  getTeamMemberPath,
} from '../../utils/routing';
import { resolveProfileViewModel } from '../../utils/profileUtils';
import { MemberPortrait } from './MemberPortrait';
import { TeamMemberProfileHero } from './profile/TeamMemberProfileHero';
import { ProfessionalIntroduction } from './profile/ProfessionalIntroduction';
import { QualificationsSection } from './profile/QualificationsSection';
import { AppointmentsSection } from './profile/AppointmentsSection';
import { ExperienceSection } from './profile/ExperienceSection';
import { ExpertiseSection } from './profile/ExpertiseSection';
import { ClinicalApproachSection } from './profile/ClinicalApproachSection';
import { ProfessionalPhilosophySection } from './profile/ProfessionalPhilosophySection';
import { VisionSection } from './profile/VisionSection';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface TeamMemberProfilePageProps {
  slug: string;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onNavigateTeam: () => void;
  onSelectMember: (slug: string) => void;
}

const LANGUAGES: { code: TeamLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

export const TeamMemberProfilePage: React.FC<TeamMemberProfilePageProps> = ({
  slug,
  onNavigateHome,
  onNavigateAbout,
  onNavigateTeam,
  onSelectMember,
}) => {
  const { language, setLanguage } = useLanguage();
  const [draftPreviewMode, setDraftPreviewMode] = useState<'sample' | 'public'>('sample');
  const pageRef = useRef<HTMLDivElement | null>(null);

  const isDevEnvironment = import.meta.env.DEV;
  const member = useMemo(() => {
    const directoryMember = getTeamMemberBySlug(slug);
    return directoryMember ? getLocalizedTeamMember(directoryMember, language) : null;
  }, [slug, language]);
  const copy = TEAM_CONTENT_BY_LANG[language];
  const uiExtras = TEAM_PROFILE_UI_EXTRAS_BY_LANG[language];

  // Reset preview mode back to sample when switching between draft members in dev
  useEffect(() => {
    setDraftPreviewMode('sample');
  }, [slug]);

  const viewModel = member
    ? resolveProfileViewModel(member, {
        allowDraftSamplePreview: isDevEnvironment && draftPreviewMode === 'sample',
      })
    : null;

  // Smooth profile entrance & scroll-triggered reveal animations
  useEffect(() => {
    const el = pageRef.current;
    if (!el || !member || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const breadcrumb = el.querySelector('[data-prof-breadcrumb]');
      const portraitWrap = el.querySelector('[data-prof-portrait-wrap]');
      const portraitInner = el.querySelector('[data-portrait-inner]');
      const heroCopy = el.querySelector('[data-prof-hero-copy]');
      const heroBadges = el.querySelector('[data-prof-hero-badges]');
      const heroActions = el.querySelector('[data-prof-hero-actions]');

      const tl = gsap.timeline({ defaults: { ease: LEADERSHIP_MOTION.ease.standard } });

      if (breadcrumb) {
        tl.fromTo(
          breadcrumb,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity' },
          0
        );
      }

      if (portraitWrap) {
        tl.fromTo(
          portraitWrap,
          { opacity: 0, y: 18, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            clearProps: 'transform,opacity',
          },
          0.06
        );
      }

      if (portraitInner) {
        tl.fromTo(
          portraitInner,
          { scale: 1.05 },
          {
            scale: 1,
            duration: 0.85,
            ease: LEADERSHIP_MOTION.ease.image,
            clearProps: 'transform',
          },
          0.06
        );
      }

      if (heroCopy) {
        tl.fromTo(
          heroCopy,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
          0.12
        );
      }

      if (heroBadges) {
        tl.fromTo(
          heroBadges,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.24
        );
      }

      if (heroActions) {
        tl.fromTo(
          heroActions,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.32
        );
      }

      // Scroll-triggered soft fade-up for each profile section
      const revealSections = el.querySelectorAll('[data-prof-section], [data-profile-reveal]');
      revealSections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [member, draftPreviewMode]);

  // Graceful fallback if an unknown slug is visited
  if (!member || !viewModel) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FBF7] to-white py-24">
        <div className="upchar-container max-w-2xl text-center">
          <div className="profile-glass-panel rounded-[26px] p-10">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50]">
              {uiExtras.notFoundTitle}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E637A]">
              {uiExtras.notFoundBody}
            </p>
            <button
              type="button"
              onClick={onNavigateTeam}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#079B50] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(7,155,80,0.22)] transition-colors hover:bg-[#087A48] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.profile.backToTeam}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const relatedMembers = getRelatedTeamMembers(member.slug).map((related) => getLocalizedTeamMember(related, language));
  const detail = viewModel.content;

  return (
    <div
      ref={pageRef}
      className="relative overflow-x-clip bg-gradient-to-b from-[#F4FBF7] via-[#F8FCFA] to-[#F2FAF6] pb-16 sm:pb-20"
    >
      {/* Subtle organic radial ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(211, 243, 226, 0.72) 0%, rgba(234, 248, 241, 0.25) 48%, rgba(255, 255, 255, 0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[540px] -left-32 h-[440px] w-[440px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 244, 232, 0.65) 0%, rgba(255, 255, 255, 0) 70%)',
        }}
      />

      <div className="upchar-container relative z-10 max-w-[1180px] mx-auto">
        {/* Top Breadcrumb + Language Bar */}
        <div
          data-prof-breadcrumb
          className="flex flex-wrap items-center justify-between gap-3 pt-5 pb-2"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#4E637A]"
          >
            <a
              href={HOME_ROUTE_PATH}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#079B50]"
            >
              <Home className="h-3.5 w-3.5 text-[#079B50]" aria-hidden="true" />
              <span>{copy.banner.breadcrumbHome}</span>
            </a>

            <ChevronRight className="h-3.5 w-3.5 text-[#8BA3B5]" aria-hidden="true" />

            <a
              href={ABOUT_ROUTE_PATH}
              onClick={(e) => {
                e.preventDefault();
                onNavigateAbout();
              }}
              className="font-medium transition-colors hover:text-[#079B50]"
            >
              {copy.banner.breadcrumbAbout}
            </a>

            <ChevronRight className="h-3.5 w-3.5 text-[#8BA3B5]" aria-hidden="true" />

            <a
              href={TEAM_ROUTE_PATH}
              onClick={(e) => {
                e.preventDefault();
                onNavigateTeam();
              }}
              className="font-medium transition-colors hover:text-[#079B50]"
            >
              {copy.banner.breadcrumbCurrent}
            </a>

            <ChevronRight className="h-3.5 w-3.5 text-[#8BA3B5]" aria-hidden="true" />

            <span className="font-semibold text-[#102B50]" aria-current="page">
              {member.displayName}
            </span>
          </nav>

          {/* Compact language toggle consistent with Leadership page */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-[#079B50]/14 bg-white/80 px-1.5 py-1 shadow-[0_4px_12px_rgba(16,43,80,0.04)] backdrop-blur-md"
            role="group"
            aria-label="Profile page language"
          >
            <Globe className="ml-1.5 h-3.5 w-3.5 text-[#079B50]" aria-hidden="true" />
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#079B50] text-white'
                      : 'text-[#4E637A] hover:text-[#102B50]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Development-Only Draft Preview Notice for Unpublished Profiles */}
        {isDevEnvironment && !member.isPublished && (
          <div
            role="status"
            data-draft-preview-banner
            className="mt-4 flex flex-col gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between shadow-[0_8px_22px_rgba(180,120,20,0.06)] backdrop-blur-sm"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-bold text-amber-950">
                  {draftPreviewMode === 'sample'
                    ? copy.profile.draftBannerTitle
                    : uiExtras.draftPublicTitle}
                </p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-amber-900/90">
                  {draftPreviewMode === 'sample'
                    ? copy.profile.draftBannerBody
                    : uiExtras.draftPublicBody}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-toggle-draft-preview
              onClick={() =>
                setDraftPreviewMode((prev) => (prev === 'sample' ? 'public' : 'sample'))
              }
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-amber-400/70 bg-white px-4 py-2 text-[12.5px] font-semibold text-amber-950 transition-colors hover:bg-amber-100/70 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {draftPreviewMode === 'sample'
                  ? copy.profile.togglePublicLabel
                  : copy.profile.toggleSampleLabel}
              </span>
            </button>
          </div>
        )}

        {/* Section A — Hero Header */}
        <TeamMemberProfileHero
          member={member}
          organizationName={copy.organizationName}
          departmentLabel={uiExtras.departmentPrefix}
          portraitPendingLabel={uiExtras.portraitPending}
          shortIntroduction={detail?.shortIntroduction ?? null}
          heroBadges={detail?.heroBadges ?? []}
          backLabel={copy.profile.backToTeam}
          onNavigateTeam={onNavigateTeam}
        />

        {/* Public Pending Notice when profile is unpublished & public mode active */}
        {viewModel.showPublicPendingNotice ? (
          <section
            aria-labelledby="profile-pending-heading"
            data-profile-pending-notice
            className="pt-8"
          >
            <div className="profile-glass-panel rounded-[24px] p-7 sm:p-10 text-center max-w-3xl mx-auto">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF8F1] text-[#079B50]">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2
                id="profile-pending-heading"
                className="text-[20px] sm:text-[22px] font-bold text-[#102B50]"
              >
                {copy.profile.pendingProfileHeading}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-[#4E637A]">
                {copy.profile.pendingProfileNotice}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onNavigateTeam}
                  className="inline-flex items-center gap-2 rounded-full border border-[#102B50]/15 bg-white px-6 py-3 text-[14px] font-semibold text-[#102B50] transition-colors hover:border-[#079B50]/40 hover:text-[#079B50] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.profile.backToTeam}</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          detail && (
            <div className="space-y-0">
              {/* Section B — Professional Introduction & Quote */}
              <div className="pt-4 sm:pt-6">
                <ProfessionalIntroduction
                  headingLine1={copy.profile.introHeadingLine1}
                  headingLine2={copy.profile.introHeadingLine2}
                  paragraphs={detail.fullIntroduction}
                  roleOverview={detail.roleOverview}
                  roleOverviewLabel={copy.profile.roleOverviewLabel}
                  quote={detail.quote}
                />
              </div>

              {/* Section C — Academic Qualifications */}
              {detail.qualifications.length > 0 && (
                <div className="pt-10 sm:pt-12">
                  <QualificationsSection
                    headingPrefix={copy.profile.qualificationsHeadingPrefix}
                    headingHighlight={copy.profile.qualificationsHeadingHighlight}
                    completedLabel={copy.profile.completedLabel}
                    qualifications={detail.qualifications}
                  />
                </div>
              )}

              {/* Section D — Current Professional Appointments */}
              {detail.professionalAppointments.length > 0 && (
                <div className="pt-10 sm:pt-12">
                  <AppointmentsSection
                    headingPrefix={copy.profile.appointmentsHeadingPrefix}
                    headingHighlight={copy.profile.appointmentsHeadingHighlight}
                    appointments={detail.professionalAppointments}
                    footnote={detail.appointmentsFootnote}
                  />
                </div>
              )}

              {/* Section E — Professional Experience / Leadership Responsibilities */}
              <ExperienceSection
                headingPrefix={detail.experienceHeadingPrefix}
                headingHighlight={detail.experienceHeadingHighlight}
                intro={detail.experienceIntro}
                items={detail.professionalExperience}
                areasOfContribution={detail.areasOfContribution}
                areasOfContributionLabel={copy.profile.areasOfContributionLabel}
              />

              {/* Section F — Areas of Clinical Expertise (Interactive Accordions) */}
              <ExpertiseSection
                headingPrefix={copy.profile.expertiseHeadingPrefix}
                headingHighlight={copy.profile.expertiseHeadingHighlight}
                subtitle={copy.profile.expertiseSubtitle}
                categories={detail.expertiseCategories}
                resetKey={member.slug}
              />

              {/* Section G — Clinical / Leadership Approach Timeline */}
              <ClinicalApproachSection approach={detail.clinicalApproach} />

              {/* Section H — Professional Philosophy Checklist */}
              <ProfessionalPhilosophySection
                headingPrefix={detail.philosophyHeadingPrefix}
                headingHighlight={detail.philosophyHeadingHighlight}
                items={detail.professionalPhilosophy}
              />

              {/* Section I — Founder's Vision / Institutional Vision */}
              <VisionSection vision={detail.vision} />

            </div>
          )
        )}

        {/* Related Leadership Members Navigation Strip */}
        {relatedMembers.length > 0 && (
          <section
            aria-labelledby="related-leadership-heading"
            data-profile-reveal
            className="mt-14 border-t border-[#102B50]/10 pt-10"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-6 w-[3.5px] rounded-full bg-gradient-to-b from-[#079B50] to-[#0C9488]"
                />
                <h2
                  id="related-leadership-heading"
                  className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#102B50]"
                >
                  <span>{copy.profile.relatedHeadingPrefix}</span>
                  <span className="text-[#079B50]">{copy.profile.relatedHeadingHighlight}</span>
                </h2>
              </div>

              <a
                href={TEAM_ROUTE_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTeam();
                }}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#079B50] transition-colors hover:text-[#087A48]"
              >
                <span>{uiExtras.viewAllLeadership}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedMembers.map((rel) => (
                <a
                  key={rel.id}
                  href={getTeamMemberPath(rel.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectMember(rel.slug);
                  }}
                  className="profile-glass-card group flex items-center gap-4 rounded-[20px] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#079B50]/35"
                >
                  <div className="w-[74px] shrink-0 overflow-hidden rounded-[14px] border border-white/95 shadow-[0_6px_16px_rgba(16,43,80,0.06)]">
                    <MemberPortrait
                      member={rel}
                      aspectClass="aspect-[4/4.4]"
                      pendingLabel={uiExtras.portraitPending}
                      compact
                      showMonogram
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15.5px] font-bold text-[#102B50] transition-colors group-hover:text-[#079B50]">
                      {rel.displayName}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[12.5px] font-semibold leading-snug text-[#087A48]">
                      {rel.designation}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#4E637A] transition-colors group-hover:text-[#079B50]">
                      <span>{copy.viewProfileLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

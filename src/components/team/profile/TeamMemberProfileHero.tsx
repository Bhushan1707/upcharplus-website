import React from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Building2,
  Cpu,
  Heart,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import type {
  ProfileBadgeIcon,
  ProfileHeroBadge,
  TeamMember,
} from '../../../config/teamData';
import { TEAM_ROUTE_PATH } from '../../../utils/routing';
import { MemberPortrait } from '../MemberPortrait';

interface TeamMemberProfileHeroProps {
  member: TeamMember;
  organizationName: string;
  departmentLabel: string;
  portraitPendingLabel: string;
  shortIntroduction: string | null;
  heroBadges: ProfileHeroBadge[];
  backLabel: string;
  onNavigateTeam: () => void;
}

function renderBadgeIcon(icon: ProfileBadgeIcon) {
  const cls = 'w-[18px] h-[18px] text-[#079B50] stroke-[1.9]';
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
  }
}

export const TeamMemberProfileHero: React.FC<TeamMemberProfileHeroProps> = ({
  member,
  organizationName,
  departmentLabel,
  portraitPendingLabel,
  shortIntroduction,
  heroBadges,
  backLabel,
  onNavigateTeam,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center pt-4 pb-10 lg:pt-6 lg:pb-12">
      {/* Left Organic Portrait Frame (~4 cols) */}
      <div className="lg:col-span-4 xl:col-span-4 max-w-[360px] lg:max-w-[390px] w-full mx-auto lg:mx-0 relative">
        {/* Soft green ambient radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 rounded-[44px] bg-[radial-gradient(circle_at_45%_45%,rgba(7,155,80,0.16)_0%,rgba(12,148,136,0.08)_48%,transparent_76%)] blur-xl"
        />

        {/* Translucent organic mint double-curve backing shape echoing reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-3 right-5 bottom-4 rounded-[38px] rounded-tl-[72px] rounded-br-[64px] bg-gradient-to-br from-[#D6F4E5]/85 via-[#E5F8EE]/80 to-[#CBEEDB]/65 border border-white/80 shadow-[0_14px_34px_rgba(7,155,80,0.08)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 -bottom-2.5 w-32 h-32 rounded-full bg-gradient-to-tr from-[#079B50]/18 to-[#0C9488]/10 blur-md"
        />

        {/* Large Rounded Portrait Container */}
        <div
          data-prof-portrait-wrap
          className="relative z-10 rounded-[32px] rounded-tl-[56px] rounded-br-[44px] overflow-hidden border-[3px] border-white/95 shadow-[0_22px_50px_rgba(16,43,80,0.11),0_6px_18px_rgba(7,155,80,0.08)] bg-white"
        >
          <MemberPortrait
            member={member}
            aspectClass="aspect-[4/4.6]"
            pendingLabel={portraitPendingLabel}
            eager
            showMonogram
          />
        </div>
      </div>

      {/* Right Member Identity & Actions (~8 cols) */}
      <div className="lg:col-span-8 xl:col-span-8">
        {/* Eyebrow Designation Tag */}
        <div data-prof-eyebrow className="inline-flex items-center gap-2 mb-3">
          <span className="inline-block rounded-lg bg-[#EAF8F1] border border-[#CCEAD9] px-3 py-1 text-[11.5px] sm:text-[12px] font-bold tracking-[0.12em] uppercase text-[#087A48]">
            {member.eyebrowLabel}
          </span>
        </div>

        {/* Full Formal Name */}
        <h1
          id="member-profile-heading"
          className="font-heading text-[clamp(1.95rem,3.3vw,3rem)] font-bold leading-[1.13] tracking-[-0.028em] text-[#102B50] text-balance"
        >
          <span className="heading-mask">
            <span data-prof-name-line className="heading-line">
              {member.fullName}
            </span>
          </span>
        </h1>

        {/* Qualifications (Green) OR Official Designation when no qualifications exist */}
        {member.qualificationSummary ? (
          <p
            data-prof-qual
            className="mt-2 font-heading text-[18px] sm:text-[21px] font-bold leading-[1.3] text-[#079B50]"
          >
            {member.qualificationSummary}
          </p>
        ) : (
          <p
            data-prof-qual
            className="mt-2 font-heading text-[18px] sm:text-[20px] font-bold leading-[1.3] text-[#079B50]"
          >
            {member.designation}
          </p>
        )}

        {/* Professional Title + Location / Department Metadata Row */}
        <div
          data-prof-meta
          className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[15px] sm:text-[16px] text-[#324D5F]"
        >
          {member.professionalTitle ? (
            <span className="font-semibold text-[#102B50]">{member.professionalTitle}</span>
          ) : (
            <span className="font-semibold text-[#102B50]">{organizationName}</span>
          )}
          <span aria-hidden="true" className="text-[#B8D8C9]">
            ·
          </span>
          <span className="text-[14.5px] font-medium text-[#4A6473]">
            {departmentLabel}: {member.department}
          </span>
          {member.location && (
            <>
              <span aria-hidden="true" className="hidden sm:inline text-[#B8D8C9]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#4A6473]">
                <MapPin className="w-4 h-4 text-[#079B50] shrink-0" aria-hidden="true" />
                <span>{member.location}</span>
              </span>
            </>
          )}
        </div>

        {/* Short Introduction */}
        {shortIntroduction && (
          <p
            data-prof-summary
            className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#3C5564] max-w-[700px]"
          >
            {shortIntroduction}
          </p>
        )}

        {/* Compact Glass Role Highlight Badges (max 3) */}
        {heroBadges.length > 0 && (
          <div
            data-prof-badges
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            {heroBadges.slice(0, 3).map((badge) => (
              <div
                key={badge.label}
                data-prof-badge-item
                className="profile-glass-badge inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5"
              >
                <span className="w-9 h-9 rounded-xl bg-[#EAF8F1] border border-[#CFECE0] flex items-center justify-center shrink-0">
                  {renderBadgeIcon(badge.icon)}
                </span>
                <span className="text-[13.5px] font-semibold text-[#102B50] leading-snug whitespace-nowrap">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Primary & Secondary Action Buttons */}
        <div
          data-prof-actions
          className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
        >
          <a
            href={TEAM_ROUTE_PATH}
            onClick={(e) => {
              e.preventDefault();
              onNavigateTeam();
            }}
            className="btn-secondary-outline inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-semibold whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#079B50] stroke-[2.2]" aria-hidden="true" />
            <span>{backLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

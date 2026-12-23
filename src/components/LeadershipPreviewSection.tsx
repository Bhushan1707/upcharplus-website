import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  HOMEPAGE_LEADERSHIP_COPY_BY_LANG,
  getHomepageLeadershipMembers,
  type LeadershipSpecialtyIcon,
} from '../config/teamData';
import { getLocalizedTeamMember } from '../config/teamTranslations';
import { useLanguage } from '../context/LanguageContext';
import { keepConnectors } from '../utils/profileUtils';
import { TEAM_ROUTE_PATH, getTeamMemberPath } from '../utils/routing';
import { prefersReducedMotion } from './motion/MotionPrimitives';
import { MemberPortrait } from './team/MemberPortrait';

gsap.registerPlugin(ScrollTrigger);

interface LeadershipPreviewSectionProps {
  onNavigateToTeam: () => void;
  onNavigateToMember: (slug: string) => void;
}

const SpecialtyIconSvg: React.FC<{ icon?: LeadershipSpecialtyIcon | null }> = ({ icon }) => {
  if (icon === 'imaging-monitor') {
    // Diagnostic ultrasound imaging monitor icon
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="w-[27px] h-[27px] xl:w-[30px] xl:h-[30px] text-[#079B50]"
        aria-hidden="true"
      >
        <rect
          x="3.5"
          y="4.5"
          width="21"
          height="14.5"
          rx="2.6"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        {/* Screen inner diagnostic wave arcs */}
        <path
          d="M8.4 9.1C10.1 10.6 12.0 11.35 14 11.35C16.0 11.35 17.9 10.6 19.6 9.1"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M10.4 12.1C11.5 13.05 12.7 13.5 14 13.5C15.3 13.5 16.5 13.05 17.6 12.1"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="14" cy="15.7" r="1.15" fill="currentColor" />
        {/* Monitor stand & base */}
        <path
          d="M11.6 19V22.5M16.4 19V22.5M9.2 22.8H18.8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === 'ayurveda-mortar') {
    // Ayurvedic mortar, pestle & botanical herbal leaf icon
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="w-[27px] h-[27px] xl:w-[30px] xl:h-[30px] text-[#079B50]"
        aria-hidden="true"
      >
        {/* Pestle angled into mortar */}
        <path
          d="M19.8 6.4L15.4 13.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Botanical leaves */}
        <path
          d="M12.6 13.5C11.9 9.5 14.3 6.8 17.3 6.2C17.2 9.4 15.6 12.2 12.6 13.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12.1 13.5C9.2 12.8 7.6 10.4 7.7 7.6C10.5 7.9 12.1 10.2 12.1 13.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Mortar rim & bowl */}
        <path
          d="M5.2 13.8H22.8C22.4 18.4 19.3 21.3 14 21.3C8.7 21.3 5.6 18.4 5.2 13.8Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Base foot */}
        <path
          d="M10.4 21.3L9.7 23.2H18.3L17.6 21.3"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Default: Stethoscope icon (General Medicine)
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className="w-[27px] h-[27px] xl:w-[30px] xl:h-[30px] text-[#079B50]"
      aria-hidden="true"
    >
      <path
        d="M8.5 5.2H7.2C6.4 5.2 5.8 5.8 5.8 6.6V10.8C5.8 13.9 8.3 16.4 11.4 16.4C14.5 16.4 17 13.9 17 10.8V6.6C17 5.8 16.4 5.2 15.6 5.2H14.3"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M11.4 16.4V18.8C11.4 21.3 13.4 23.2 15.9 23.2C18.4 23.2 20.4 21.2 20.4 18.8V15.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="20.4" cy="13.2" r="2.2" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
};

export const LeadershipPreviewSection: React.FC<LeadershipPreviewSectionProps> = ({
  onNavigateToTeam,
  onNavigateToMember,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { language } = useLanguage();
  const copy = HOMEPAGE_LEADERSHIP_COPY_BY_LANG[language] || HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en;
  const founders = getHomepageLeadershipMembers().map((m) => getLocalizedTeamMember(m, language));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector('[data-hl-eyebrow]');
      const headingLines = gsap.utils.toArray<HTMLElement>(
        el.querySelectorAll('[data-hl-heading-line]')
      );
      const subtitle = el.querySelector('[data-hl-subtitle]');
      const cta = el.querySelector('[data-hl-cta]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-hl-card]'));
      const avatars = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-hl-avatar]'));
      const badges = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-hl-badge]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.1,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }

      if (cta) {
        tl.fromTo(
          cta,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.34
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 35, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.82,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (avatars.length) {
        tl.fromTo(
          avatars,
          { scale: 0.93, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }

      if (badges.length) {
        tl.fromTo(
          badges,
          { opacity: 0, scale: 0.82 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.46
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="leadership"
      aria-labelledby="home-leadership-heading"
      className="leadership-showcase-section relative py-14 sm:py-16 lg:py-[72px] overflow-hidden border-y border-[#E4F3EC]"
    >
      {/* Subtle organic mint decorative corner curves matching approved reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      >
        {/* Top-right sweeping mint curve */}
        <path
          d="M1080 -20C1150 68 1280 96 1460 112V-20H1080Z"
          fill="#CBEEDF"
          fillOpacity="0.48"
        />
        {/* Bottom-left sweeping mint wave */}
        <path
          d="M-20 495C118 505 245 568 380 650H-20V495Z"
          fill="#CFEFE1"
          fillOpacity="0.46"
        />
        {/* Bottom-right subtle mint hill */}
        <path
          d="M1215 650C1295 572 1375 546 1460 548V650H1215Z"
          fill="#C9ECDC"
          fillOpacity="0.5"
        />
      </svg>

      <div className="upchar-container max-w-[1520px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,29%)_minmax(0,71%)] gap-9 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column (~29–31%): Editorial Introduction */}
          <div className="flex flex-col justify-center max-w-[540px] lg:max-w-none">
            <div data-hl-eyebrow className="inline-flex items-center gap-2.5 mb-3.5">
              <span
                className="h-[2px] w-7 rounded-full bg-[#079B50] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.13em] uppercase text-[#079B50]">
                {copy.eyebrow}
              </span>
            </div>

            <h2
              id="home-leadership-heading"
              className="font-heading text-[clamp(2.1rem,3vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.026em] text-[#102B50]"
            >
              <span className="heading-mask">
                <span data-hl-heading-line className="heading-line">
                  {copy.headingLine1}
                </span>
              </span>{' '}
              <span className="heading-mask">
                <span data-hl-heading-line className="heading-line">
                  <span>{copy.headingLine2Prefix}</span>
                  <span className="text-[#079B50]">{copy.headingHighlight}</span>
                </span>
              </span>
            </h2>

            <p
              data-hl-subtitle
              className="mt-4 text-[15px] sm:text-[15.5px] xl:text-[16px] leading-[1.66] text-[#405765] max-w-[36ch]"
            >
              {copy.subtitle}
            </p>

            <div data-hl-cta className="mt-7">
              <a
                href={TEAM_ROUTE_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToTeam();
                }}
                className="leadership-pill-btn group/explore inline-flex items-center gap-2.5 px-7 py-3.5 text-[14.5px] font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079B50]"
              >
                <span>{copy.ctaLabel}</span>
                <ArrowRight
                  className="leadership-btn-arrow w-4 h-4 stroke-[2.2] shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column (~69–71%): Three Equal-Height Founding Leadership Glass Cards */}
          <div className="grid grid-cols-1 auto-rows-fr md:grid-cols-3 gap-5 xl:gap-5 2xl:gap-6 items-stretch">
            {founders.map((member) => {
              const memberPath = getTeamMemberPath(member.slug);
              const qualificationLabel = member.qualification || member.qualificationSummary;
              const { title, responsibility } = member.cardDesignation ?? { title: member.designation };

              return (
                <article
                  key={member.id}
                  data-hl-card
                  className="group leadership-showcase-card px-4 py-6 xl:px-5 xl:py-7 flex flex-col items-center text-center h-full min-h-[420px] xl:min-h-[448px] max-w-[380px] md:max-w-none mx-auto w-full"
                >
                  {/* Barely-visible concentric mint decorative arcs in upper-right corner */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 140"
                    fill="none"
                    className="pointer-events-none absolute top-0 right-0 w-[132px] h-[132px] opacity-45"
                  >
                    <circle cx="122" cy="18" r="78" fill="#D4F2E3" fillOpacity="0.45" />
                    <circle
                      cx="122"
                      cy="18"
                      r="98"
                      stroke="#BCE7D2"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="122"
                      cy="18"
                      r="116"
                      stroke="#CBEEDB"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Portrait with overlapping specialty icon */}
                  <div className="relative z-10 mx-auto mb-[18px] w-[164px] md:w-[144px] lg:w-[156px] xl:w-[176px] 2xl:w-[188px] shrink-0">
                    <div
                      data-hl-avatar
                      className="leadership-avatar-ring w-full rounded-[26px] overflow-hidden empty:aspect-[4/5]"
                    >
                      {member.profileImage ? (
                        <MemberPortrait member={member} />
                      ) : null}
                    </div>

                    {/* Overlapping circular frosted-glass medical specialty icon */}
                    <div
                      data-hl-badge
                      className="leadership-specialty-badge absolute bottom-1 right-1 w-[50px] h-[50px] xl:w-[54px] xl:h-[54px] rounded-full flex items-center justify-center"
                    >
                      <SpecialtyIconSvg icon={member.specialtyIcon} />
                    </div>
                  </div>

                  {/* 3. Member Name */}
                  <h3 className="relative z-10 w-full font-heading text-[19px] md:text-[17.5px] xl:text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#102B50] text-balance">
                    {member.displayName}
                  </h3>

                  {/* 4. Medical Qualification */}
                  {qualificationLabel && (
                    <span className="relative z-10 mt-2.5 inline-flex items-center justify-center rounded-[20px] bg-[#E8F7F0]/85 px-3.5 xl:px-4 py-1 text-[13px] xl:text-[14px] font-medium leading-[1.4] text-[#068245] whitespace-nowrap">
                      {qualificationLabel}
                    </span>
                  )}

                  {/* 5. Thin Horizontal Divider */}
                  <div
                    aria-hidden="true"
                    className="relative z-10 w-[86%] h-px bg-gradient-to-r from-transparent via-[#D2E9DE] to-transparent mt-3.5 mb-3"
                  />

                  {/* 6. Title and responsibility. Fills the free height so the buttons line up across
                      the cards; a title on its own sits centred in that space. */}
                  <div
                    className={`relative z-10 flex flex-1 flex-col items-center gap-1 self-stretch text-balance md:-mx-1.5 ${
                      responsibility ? 'justify-start' : 'justify-center'
                    }`}
                  >
                    <p className="font-heading text-[16px] md:text-[15px] xl:text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#102B50]">
                      {keepConnectors(title)}
                    </p>
                    {responsibility && (
                      <p className="text-[13.5px] md:text-[13px] leading-[1.4] tracking-[-0.01em] text-[#3B546B]">
                        {keepConnectors(responsibility)}
                      </p>
                    )}
                  </div>

                  {/* 7. View Profile Pill Button */}
                  <div className="relative z-10 mt-[18px]">
                    <a
                      href={memberPath}
                      aria-label={`${copy.viewProfileLabel} – ${member.displayName}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToMember(member.slug);
                      }}
                      className="leadership-pill-btn inline-flex items-center justify-center gap-2 px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079B50]"
                    >
                      <span>{copy.viewProfileLabel}</span>
                      <ArrowRight
                        className="leadership-btn-arrow w-4 h-4 stroke-[2.2] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

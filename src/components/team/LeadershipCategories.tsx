import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  LEADERSHIP_MOTION,
  getLeadershipDirectoryMembers,
  type TeamLocaleContent,
} from '../../config/teamData';
import { getLocalizedTeamMember } from '../../config/teamTranslations';
import { useLanguage } from '../../context/LanguageContext';
import { getTeamMemberPath } from '../../utils/routing';
import { MemberPortrait } from './MemberPortrait';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface LeadershipCategoriesProps {
  categories: TeamLocaleContent['categories'];
  viewProfileLabel: string;
  portraitPendingLabel: string;
  onSelectMember: (slug: string) => void;
}

export const LeadershipCategories: React.FC<LeadershipCategoriesProps> = ({
  categories,
  viewProfileLabel,
  portraitPendingLabel,
  onSelectMember,
}) => {
  const { language } = useLanguage();
  const doctorsRef = useRef<HTMLElement | null>(null);
  const executivesRef = useRef<HTMLElement | null>(null);

  const doctors = getLeadershipDirectoryMembers('our-doctors').map((member) =>
    getLocalizedTeamMember(member, language)
  );
  const executives = getLeadershipDirectoryMembers('executive-administration').map((member) =>
    getLocalizedTeamMember(member, language)
  );

  // Section 04: Our Doctors distinctive scroll straightening reveal
  useEffect(() => {
    const el = doctorsRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-cat-heading-line]');
      const subtitle = el.querySelector('[data-cat-subtitle]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-doctor-card]'));
      const portraits = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-portrait-inner]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: LEADERSHIP_MOTION.triggerStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (headingLine) {
        tl.fromTo(
          headingLine,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: LEADERSHIP_MOTION.duration.heading,
            ease: LEADERSHIP_MOTION.ease.heading,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: LEADERSHIP_MOTION.duration.text,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      const isDesktop = window.innerWidth >= 1024;
      const startRotations = [-2, -0.7, 0.7, 2];

      cards.forEach((card, idx) => {
        const offset = 0.2 + idx * 0.09;
        tl.fromTo(
          card,
          {
            opacity: 0,
            y: 28,
            scale: 0.96,
            rotation: isDesktop ? (startRotations[idx % startRotations.length] ?? 0) : 0,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: LEADERSHIP_MOTION.duration.founderCard,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          offset
        );
      });

      if (portraits.length) {
        tl.fromTo(
          portraits,
          { scale: 1.05 },
          {
            scale: 1,
            duration: LEADERSHIP_MOTION.duration.portrait,
            stagger: 0.09,
            ease: LEADERSHIP_MOTION.ease.image,
            clearProps: 'transform',
          },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  // Section 05: Executive & Medical Administration progressive reveal
  useEffect(() => {
    const el = executivesRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-cat-heading-line]');
      const subtitle = el.querySelector('[data-cat-subtitle]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-exec-card]'));
      const portraits = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-portrait-inner]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: LEADERSHIP_MOTION.triggerStart,
          once: true,
          fastScrollEnd: true,
        },
      });

      if (headingLine) {
        tl.fromTo(
          headingLine,
          { yPercent: 105, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: LEADERSHIP_MOTION.duration.heading,
            ease: LEADERSHIP_MOTION.ease.heading,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: LEADERSHIP_MOTION.duration.text,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: LEADERSHIP_MOTION.duration.executiveCard,
            stagger: 0.08,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (portraits.length) {
        tl.fromTo(
          portraits,
          { scale: 1.05 },
          {
            scale: 1,
            duration: LEADERSHIP_MOTION.duration.portrait,
            stagger: 0.08,
            ease: LEADERSHIP_MOTION.ease.image,
            clearProps: 'transform',
          },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const doctorsCopy = categories['our-doctors'];
  const executivesCopy = categories['executive-administration'];

  return (
    <>
      {/* Our Doctors */}
      <section
        ref={doctorsRef}
        id="our-doctors"
        aria-labelledby="our-doctors-heading"
        className="relative py-12 lg:py-16 bg-gradient-to-b from-[#F2FAF6] via-[#EDF8F3] to-[#F7FCFA] overflow-x-clip scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -left-24 w-96 h-96 rounded-full bg-[#D3EFE2]/50 blur-3xl z-0"
        />

        <div className="upchar-container relative z-10">
          {/* Category 01 Header */}
          <div className="text-center max-w-[740px] mx-auto mb-9 lg:mb-11">
            <div className="inline-flex items-center justify-center gap-2.5 mb-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#009747]" aria-hidden="true" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#008477]">
                {doctorsCopy.eyebrow}
              </span>
              <span className="h-[2px] w-7 rounded-full bg-[#009747]" aria-hidden="true" />
            </div>

            <h2
              id="our-doctors-heading"
              className="font-heading text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#09254A] text-balance"
            >
              <span className="heading-mask">
                <span data-cat-heading-line className="heading-line">
                  <span>{doctorsCopy.headingPrefix}</span>
                  <span className="text-[#009747]">{doctorsCopy.headingHighlight}</span>
                </span>
              </span>
            </h2>

            <p
              data-cat-subtitle
              className="mt-3 text-[15px] lg:text-[16px] leading-[1.6] text-[#405765] text-balance"
            >
              {doctorsCopy.subtitle}
            </p>
          </div>

          {/* 4 Cards Per Row (Single Row), Full-Container Width, Equal Card Sizes */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
            {doctors.map((member) => (
              <a
                key={member.id}
                href={getTeamMemberPath(member.slug)}
                data-doctor-card
                onClick={(e) => {
                  e.preventDefault();
                  onSelectMember(member.slug);
                }}
                className="group leadership-card p-3.5 xl:p-4 flex flex-col h-full lg:min-h-[410px] xl:min-h-[430px] 2xl:min-h-[485px] focus-visible:outline-2 focus-visible:outline-[#008477]"
              >
                <div className="rounded-[14px] overflow-hidden border border-white/90 shadow-[0_5px_14px_rgba(9,37,74,0.05)]">
                  <MemberPortrait
                    member={member}
                    aspectClass="aspect-[4/3.1]"
                    pendingLabel={portraitPendingLabel}
                    compact
                  />
                </div>

                <div className="pt-4 pb-0.5 px-1 flex flex-col flex-1">
                  <h3 className="font-heading text-[17px] xl:text-[18.5px] font-bold leading-[1.26] text-[#09254A] group-hover:text-[#008477] transition-colors">
                    {member.displayName}
                  </h3>

                  <p className="mt-1 text-[13px] xl:text-[13.5px] font-semibold leading-[1.4] text-[#009747]">
                    {member.designation}
                  </p>

                  {member.isPublished && member.shortBio && (
                    <p className="mt-2 text-[13px] xl:text-[13.5px] leading-[1.52] text-[#405765] line-clamp-2">
                      {member.shortBio}
                    </p>
                  )}

                  <div className="mt-auto pt-3.5 flex items-center justify-between border-t border-[#D8EFE4]/80">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#09254A] group-hover:text-[#009747] transition-colors">
                      <span>{viewProfileLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 stroke-[2.2] text-[#009747] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — EXECUTIVE & MEDICAL ADMINISTRATION (4 in 1st Row, 2 Centered in 2nd Row) */}
      <section
        ref={executivesRef}
        id="executive-administration"
        aria-labelledby="executive-admin-heading"
        className="relative py-12 lg:py-16 bg-white overflow-x-clip scroll-mt-24"
      >
        <div className="upchar-container relative z-10">
          {/* Category 02 Header */}
          <div className="text-center max-w-[940px] mx-auto mb-9 lg:mb-11">
            <div className="flex items-center justify-center gap-4">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[2px] w-14 shrink-0 rounded-full bg-gradient-to-l from-[#89D5B0] to-transparent"
              />
              <h2
                id="executive-admin-heading"
                className="font-heading text-[clamp(1.65rem,2.7vw,2.35rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A]"
              >
                <span className="heading-mask">
                  <span data-cat-heading-line className="heading-line">
                    <span>{executivesCopy.headingPrefix}</span>
                    <span className="text-[#009747]">{executivesCopy.headingHighlight}</span>
                  </span>
                </span>
              </h2>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[2px] w-14 shrink-0 rounded-full bg-gradient-to-r from-[#89D5B0] to-transparent"
              />
            </div>

            <p
              data-cat-subtitle
              className="mt-3 text-[15px] lg:text-[15.5px] leading-[1.6] text-[#405765] text-balance"
            >
              {executivesCopy.subtitle}
            </p>
          </div>

          {/* 4 Cards Per Row (4 in Row 1, 2 Centered in Row 2), Full-Container Width, Equal Size to Our Doctors Cards */}
          <div className="w-full flex flex-wrap justify-center gap-5 xl:gap-6">
            {executives.map((member) => (
              <a
                key={member.id}
                href={getTeamMemberPath(member.slug)}
                data-exec-card
                onClick={(e) => {
                  e.preventDefault();
                  onSelectMember(member.slug);
                }}
                className="group leadership-card w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)] xl:w-[calc((100%-4.5rem)/4)] p-3.5 xl:p-4 flex flex-col lg:min-h-[410px] xl:min-h-[430px] 2xl:min-h-[485px] focus-visible:outline-2 focus-visible:outline-[#008477]"
              >
                <div className="rounded-[14px] overflow-hidden border border-white/90 shadow-[0_5px_14px_rgba(9,37,74,0.05)]">
                  <MemberPortrait
                    member={member}
                    aspectClass="aspect-[4/3.1]"
                    pendingLabel={portraitPendingLabel}
                    compact
                  />
                </div>

                <div className="pt-4 pb-0.5 px-1 flex flex-col flex-1">
                  <h3 className="font-heading text-[17px] xl:text-[18.5px] font-bold leading-[1.26] text-[#09254A] group-hover:text-[#008477] transition-colors">
                    {member.displayName}
                  </h3>

                  <p className="mt-1 text-[13px] xl:text-[13.5px] font-semibold leading-[1.4] text-[#009747]">
                    {member.designation}
                  </p>

                  {member.isPublished && member.shortBio && (
                    <p className="mt-2 text-[13px] xl:text-[13.5px] leading-[1.52] text-[#405765] line-clamp-2">
                      {member.shortBio}
                    </p>
                  )}

                  <div className="mt-auto pt-3.5 flex items-center justify-between border-t border-[#D8EFE4]/80">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#09254A] group-hover:text-[#009747] transition-colors">
                      <span>{viewProfileLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 stroke-[2.2] text-[#009747] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

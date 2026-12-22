import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_LEADERSHIP_COPY,
  getAboutLeadershipMembers,
  type TeamLanguage,
} from '../../config/teamData';
import { getLocalizedTeamMember } from '../../config/teamTranslations';
import { TEAM_ROUTE_PATH, getTeamMemberPath } from '../../utils/routing';
import { MemberPortrait } from '../team/MemberPortrait';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface AboutLeadershipSectionProps {
  language: TeamLanguage;
  onNavigateToTeam: () => void;
  onNavigateToMember: (slug: string) => void;
}

export const AboutLeadershipSection: React.FC<AboutLeadershipSectionProps> = ({
  language,
  onNavigateToTeam,
  onNavigateToMember,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const founders = getAboutLeadershipMembers().map((m) => getLocalizedTeamMember(m, language));
  const copy = ABOUT_LEADERSHIP_COPY[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-al-heading-line]');
      const paragraphs = el.querySelectorAll('[data-al-para]');
      const cta = el.querySelector('[data-al-cta]');
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-al-card]'));
      const portraits = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-portrait-inner]'));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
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
            duration: 0.85,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (paragraphs.length) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      if (portraits.length) {
        tl.fromTo(
          portraits,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.22
        );
      }

      if (cta) {
        tl.fromTo(
          cta,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.44
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-leadership-heading"
      className="relative py-14 lg:py-18 bg-white overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
          {/* Left Editorial Introduction (5 cols) */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-7 rounded-full bg-[#009747]" aria-hidden="true" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#008477]">
                {copy.eyebrow}
              </span>
            </div>

            <h2
              id="about-leadership-heading"
              className="font-heading text-[clamp(1.85rem,2.9vw,2.55rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#09254A] text-balance"
            >
              <span className="heading-mask">
                <span data-al-heading-line className="heading-line">
                  <span>{copy.headingPrefix}</span>
                  <span className="text-[#009747]">{copy.headingHighlight}</span>
                </span>
              </span>
            </h2>

            <p
              data-al-para
              className="mt-4 text-[15px] lg:text-[15.5px] leading-[1.68] text-[#405765]"
            >
              {copy.paragraph1}
            </p>

            <p
              data-al-para
              className="mt-3 text-[15px] lg:text-[15.5px] leading-[1.68] text-[#405765]"
            >
              {copy.paragraph2}
            </p>

            <div data-al-cta className="mt-7">
              <a
                href={TEAM_ROUTE_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToTeam();
                }}
                className="btn-primary-green inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold"
              >
                <span>{copy.ctaLabel}</span>
                <ArrowRight className="btn-arrow w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial 3-Portrait Arrangement on Organic Soft-Mint Surface (7 cols) */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-[32px] rounded-tl-[64px] rounded-br-[64px] p-5 sm:px-7 sm:pt-8 sm:pb-7 bg-gradient-to-br from-[#F0FAF6] via-[#E5F5EE]/90 to-[#F6FCF9] border border-[#D4EDE1] shadow-[0_14px_36px_rgba(0,103,74,0.06)]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4.5 items-stretch">
                {founders.map((member, idx) => (
                  <a
                    key={member.id}
                    href={getTeamMemberPath(member.slug)}
                    data-al-card
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateToMember(member.slug);
                    }}
                    className={`group rounded-[20px] bg-white/95 border border-white p-2.5 shadow-[0_10px_24px_rgba(9,37,74,0.06)] hover:border-[#9AD9BA] hover:shadow-[0_16px_32px_rgba(0,103,74,0.11)] transition-[border-color,box-shadow] duration-300 flex flex-col ${
                      idx === 1 ? 'sm:-translate-y-2.5' : ''
                    }`}
                  >
                    <div className="rounded-[14px] overflow-hidden">
                      <MemberPortrait member={member} aspectClass="aspect-[4/4.6]" compact />
                    </div>

                    <div className="pt-3 pb-1 px-1 flex flex-col flex-1">
                      <h3 className="font-heading text-[14.5px] font-bold leading-[1.28] text-[#09254A] group-hover:text-[#008477] transition-colors">
                        {member.displayName}
                      </h3>
                      <p className="mt-1 text-[12px] font-semibold leading-[1.38] text-[#009747]">
                        {member.designation}
                      </p>
                      <span className="mt-auto pt-2.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#4D6878] group-hover:text-[#009747] transition-colors">
                        <span>{copy.viewProfileLabel}</span>
                        <ArrowUpRight className="w-3 h-3 stroke-[2.3]" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

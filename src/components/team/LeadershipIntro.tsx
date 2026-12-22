import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Stethoscope } from 'lucide-react';
import {
  LEADERSHIP_CATEGORIES,
  LEADERSHIP_MOTION,
  type LeadershipDirectoryCategory,
  type TeamLocaleContent,
} from '../../config/teamData';
import { scrollToSection } from '../../utils/smoothScroll';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface LeadershipIntroProps {
  intro: TeamLocaleContent['intro'];
  categories: TeamLocaleContent['categories'];
}

const CategoryIcon: React.FC<{ category: LeadershipDirectoryCategory }> = ({ category }) => {
  if (category === 'our-doctors') {
    return (
      <Stethoscope className="w-4 h-4 text-[#009747] stroke-[2] shrink-0" aria-hidden="true" />
    );
  }
  return <Briefcase className="w-4 h-4 text-[#009747] stroke-[2] shrink-0" aria-hidden="true" />;
};

export const LeadershipIntro: React.FC<LeadershipIntroProps> = ({ intro, categories }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-li-heading-line]');
      const paragraphs = el.querySelectorAll('[data-li-para]');
      const shortcuts = el.querySelectorAll('[data-li-shortcut]');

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

      if (paragraphs.length) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (shortcuts.length) {
        tl.fromTo(
          shortcuts,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.09,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.28
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="leadership-intro-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-white via-[#F7FCFA] to-[#F2FAF6] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="max-w-[780px] mx-auto text-center">
          <h2
            id="leadership-intro-heading"
            className="font-heading text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A] text-balance"
          >
            <span className="heading-mask">
              <span data-li-heading-line className="heading-line">
                <span>{intro.headingPrefix}</span>
                <span className="text-[#009747]">{intro.headingHighlight}</span>
              </span>
            </span>
          </h2>

          <p
            data-li-para
            className="mt-4 text-[15px] lg:text-[16px] leading-[1.68] text-[#405765]"
          >
            {intro.paragraph1}
          </p>

          <p
            data-li-para
            className="mt-3 text-[15px] lg:text-[16px] leading-[1.68] text-[#405765]"
          >
            {intro.paragraph2}
          </p>
        </div>

        {/* Category Navigation Shortcuts */}
        <nav
          aria-label="Leadership category shortcuts"
          className="mt-8 lg:mt-10 flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-3 overflow-x-auto pb-1.5 -mx-1 px-1"
        >
          {LEADERSHIP_CATEGORIES.map((category) => {
            const label = categories[category].label;
            return (
              <button
                key={category}
                type="button"
                data-li-shortcut
                onClick={() => scrollToSection(`#${category}`)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white/92 hover:bg-[#EAF8F1] backdrop-blur-md border border-[#D4ECE1] hover:border-[#8FD8B4] px-4.5 py-2.5 text-[13.5px] font-semibold text-[#09254A] hover:text-[#008643] shadow-[0_6px_18px_rgba(0,103,74,0.055)] transition-all duration-250 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-[#EDF9F3] border border-[#CBEAD9] flex items-center justify-center group-hover:bg-white transition-colors">
                  <CategoryIcon category={category} />
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

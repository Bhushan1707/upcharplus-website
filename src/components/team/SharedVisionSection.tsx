import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Cpu, HeartHandshake, Stethoscope } from 'lucide-react';
import { LEADERSHIP_MOTION, type TeamLocaleContent } from '../../config/teamData';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface SharedVisionSectionProps {
  content: TeamLocaleContent['sharedVision'];
}

const VisionValueIcon: React.FC<{ icon: 'medical' | 'strategy' | 'patient' | 'tech' }> = ({
  icon,
}) => {
  const cls = 'w-5 h-5 text-[#009747] stroke-[1.9]';
  switch (icon) {
    case 'medical':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'strategy':
      return <Compass className={cls} aria-hidden="true" />;
    case 'patient':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'tech':
      return <Cpu className={cls} aria-hidden="true" />;
  }
};

export const SharedVisionSection: React.FC<SharedVisionSectionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headingLine = el.querySelector('[data-sv-heading-line]');
      const subtitle = el.querySelector('[data-sv-subtitle]');
      const strip = el.querySelector('[data-sv-strip]');
      const items = el.querySelectorAll('[data-sv-item]');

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
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (strip) {
        tl.fromTo(
          strip,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: LEADERSHIP_MOTION.stagger.values,
            ease: LEADERSHIP_MOTION.ease.standard,
            clearProps: 'transform,opacity',
          },
          0.34
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="shared-vision-heading"
      className="relative py-12 lg:py-16 bg-white overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="text-center max-w-[760px] mx-auto mb-8 lg:mb-10">
          <h2
            id="shared-vision-heading"
            className="font-heading text-[clamp(1.7rem,2.8vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#09254A] text-balance"
          >
            <span className="heading-mask">
              <span data-sv-heading-line className="heading-line">
                <span>{content.headingPrefix}</span>
                <span className="text-[#009747]">{content.headingHighlight}</span>
              </span>
            </span>
          </h2>

          <p
            data-sv-subtitle
            className="mt-3 text-[15px] lg:text-[15.5px] leading-[1.64] text-[#405765] text-balance"
          >
            {content.subtitle}
          </p>
        </div>

        {/* Single Horizontal Frosted-Glass Strip with 4 Supporting Pillars */}
        <div
          data-sv-strip
          className="rounded-[24px] bg-gradient-to-r from-[#F4FBF8] via-[#EDF9F4] to-[#F4FBF8] border border-[#D4EDE2] shadow-[0_12px_30px_rgba(0,103,74,0.06)] px-5 sm:px-7 py-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#CFE8DC]">
            {content.values.map((item) => (
              <div
                key={item.id}
                data-sv-item
                className="flex items-center gap-3.5 lg:px-5 first:lg:pl-1 last:lg:pr-1"
              >
                <div className="w-11 h-11 rounded-[13px] bg-white border border-[#D4EFE2] shadow-[0_5px_14px_rgba(0,151,71,0.08)] flex items-center justify-center shrink-0">
                  <VisionValueIcon icon={item.icon} />
                </div>
                <p className="font-heading text-[14.5px] font-bold leading-[1.35] text-[#09254A]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Eye, Target } from 'lucide-react';
import { ABOUT_MOTION_CONFIG, type AboutLocaleContent } from '../../config/aboutContent';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface VisionMissionProps {
  content: AboutLocaleContent['visionMission'];
}

export const VisionMission: React.FC<VisionMissionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const visionCard = el.querySelector('[data-vision-card]');
      const missionCard = el.querySelector('[data-mission-card]');
      const missionItems = el.querySelectorAll('[data-mission-item]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: ABOUT_MOTION_CONFIG.scrollTrigger.start,
          once: true,
        },
      });

      if (visionCard) {
        tl.fromTo(
          visionCard,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: ABOUT_MOTION_CONFIG.cardDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (missionCard) {
        tl.fromTo(
          missionCard,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: ABOUT_MOTION_CONFIG.cardDuration,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }

      if (missionItems.length) {
        tl.fromTo(
          missionItems,
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: ABOUT_MOTION_CONFIG.standardEase,
            clearProps: 'transform,opacity',
          },
          0.32
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Vision and Mission"
      className="relative py-10 lg:py-14 bg-gradient-to-b from-[#FFFFFF] via-[#F5FBF8] to-[#FFFFFF] overflow-x-clip"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Panel: Our Vision (~43% -> 5 cols) */}
          <article
            data-vision-card
            className="lg:col-span-5 about-glass-card relative rounded-[24px] p-7 sm:p-8 lg:p-9 overflow-hidden flex flex-col justify-between"
          >
            {/* Subtle organic mint wave accent in lower-right corner */}
            <svg
              viewBox="0 0 260 150"
              fill="none"
              className="pointer-events-none absolute right-0 bottom-0 w-56 h-32 opacity-75"
              aria-hidden="true"
            >
              <path
                d="M260 150 V28 C205 56, 150 96, 85 150 Z"
                fill="#D5F1E3"
                fillOpacity="0.65"
              />
              <path
                d="M260 150 V72 C222 92, 184 118, 148 150 Z"
                fill="#B8E7D0"
                fillOpacity="0.5"
              />
            </svg>

            <div className="relative z-10">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] bg-white/90 border border-[#D4EFE2] shadow-[0_8px_20px_rgba(0,151,71,0.09)] flex items-center justify-center shrink-0">
                  <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-[#009747] stroke-[1.75]" aria-hidden="true" />
                </div>

                <div className="pt-0.5">
                  <h2 className="font-heading text-[24px] sm:text-[26px] lg:text-[28px] font-bold text-[#09254A] leading-[1.2]">
                    {content.visionTitle}
                  </h2>
                  <p className="mt-3.5 text-[15.5px] lg:text-[16px] leading-[1.72] text-[#3E5665]">
                    {content.visionText}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Right Panel: Our Mission (~57% -> 7 cols) */}
          <article
            data-mission-card
            className="lg:col-span-7 about-mission-card relative rounded-[24px] p-7 sm:p-8 lg:p-9 overflow-hidden"
          >
            {/* Subtle cool mint-teal corner curve */}
            <svg
              viewBox="0 0 260 140"
              fill="none"
              className="pointer-events-none absolute right-0 top-0 w-52 h-28 opacity-65"
              aria-hidden="true"
            >
              <path
                d="M260 0 H110 C158 34, 208 62, 260 112 Z"
                fill="#DDF2F1"
                fillOpacity="0.65"
              />
            </svg>

            <div className="relative z-10 flex items-start gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] bg-white/92 border border-[#CCE8E6] shadow-[0_8px_20px_rgba(0,132,119,0.09)] flex items-center justify-center shrink-0">
                <Target className="w-7 h-7 sm:w-8 sm:h-8 text-[#008477] stroke-[1.75]" aria-hidden="true" />
              </div>

              <div className="flex-1 pt-0.5">
                <h2 className="font-heading text-[24px] sm:text-[26px] lg:text-[28px] font-bold text-[#09254A] leading-[1.2]">
                  {content.missionTitle}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {content.missionPoints.map((point, idx) => (
                    <li
                      key={idx}
                      data-mission-item
                      className="flex items-start gap-2.5 text-[15px] lg:text-[15.5px] leading-[1.58] text-[#395262]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 w-[18px] h-[18px] rounded-full bg-[#009747] text-white flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(0,151,71,0.22)]"
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG } from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { WhyChooseIcon } from './PackagesIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const WhyChoosePackagesSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { whyChooseSection } = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-wcp-item]');
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-choose-upchar-packages"
      ref={sectionRef}
      aria-labelledby="why-choose-packages-heading"
      className="relative py-20 lg:py-24 bg-gradient-to-b from-[#ECF8F3] to-[#F2FAF6] overflow-hidden"
    >
      <div className="upchar-container relative z-10">
        {/* Centered Title with Flanking Thin Mint Lines matching reference */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-14 lg:mb-16">
          <span
            aria-hidden="true"
            className="hidden sm:block w-14 lg:w-24 h-[1.5px] rounded-full bg-gradient-to-r from-transparent to-[#93D8B6]"
          />
          <h2
            id="why-choose-packages-heading"
            className="font-heading text-center text-[clamp(1.85rem,2.9vw,2.55rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102C50]"
          >
            <span>{whyChooseSection.headingPrefix}</span>
            <span className="text-[#079B50]">{whyChooseSection.headingHighlight}</span>
          </h2>
          <span
            aria-hidden="true"
            className="hidden sm:block w-14 lg:w-24 h-[1.5px] rounded-full bg-gradient-to-l from-transparent to-[#93D8B6]"
          />
        </div>

        {/* Four Evenly Distributed Benefits with Large Green Line Icons & Thin Separators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {whyChooseSection.benefits.map((benefit, index) => (
            <div
              key={benefit.id}
              data-wcp-item
              className={`flex flex-col items-center text-center px-5 lg:px-8 ${
                index > 0 ? 'lg:border-l lg:border-[#CFE6DC]' : ''
              }`}
            >
              <span className="w-16 h-16 rounded-2xl bg-white/85 border border-[#D4ECE1] shadow-[0_8px_22px_rgba(16,44,80,0.05)] flex items-center justify-center">
                <WhyChooseIcon
                  icon={benefit.icon}
                  className="w-8 h-8 text-[#079B50] stroke-[1.65]"
                />
              </span>

              <h3 className="mt-5 font-heading text-[18px] font-semibold leading-[1.3] text-[#102C50]">
                {benefit.title}
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#4A6170] max-w-[260px]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

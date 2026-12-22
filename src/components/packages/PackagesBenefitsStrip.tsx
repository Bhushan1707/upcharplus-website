import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG,
  HEALTH_PACKAGES_UI_LABELS_BY_LANG,
} from '../../config/healthPackagesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { BenefitStripIcon } from './PackagesIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

export const PackagesBenefitsStrip: React.FC = () => {
  const { language } = useLanguage();
  const stripRef = useRef<HTMLDivElement | null>(null);
  const benefits = HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language].benefitsStrip;
  const uiLabels = HEALTH_PACKAGES_UI_LABELS_BY_LANG[language];

  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          delay: 0.4,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative z-20 -mt-9 lg:-mt-11 pb-8 lg:pb-12">
      <div className="upchar-container">
        <div
          ref={stripRef}
          aria-label={uiLabels.benefitsStripAriaLabel}
          className="packages-glass-strip px-2 py-2.5 sm:px-3 sm:py-3.5"
        >
          <div className="flex lg:grid lg:grid-cols-6 items-stretch overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.id}
                className={`snap-start shrink-0 min-w-[168px] lg:min-w-0 flex items-center justify-center gap-3 px-4 py-2.5 lg:px-3.5 lg:py-2 ${
                  index > 0 ? 'border-l border-[#D6EAE0]' : ''
                }`}
              >
                <span className="w-10 h-10 rounded-xl bg-[#E9F8F2] border border-[#CFECE0] flex items-center justify-center shrink-0">
                  <BenefitStripIcon icon={benefit.icon} className="w-5 h-5 text-[#079B50] stroke-[1.85]" />
                </span>
                <span className="font-heading text-[13.5px] xl:text-[14px] font-semibold leading-[1.3] text-[#102C50]">
                  {benefit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

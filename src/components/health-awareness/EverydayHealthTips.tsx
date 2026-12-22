import React from 'react';
import type { SiteLanguage } from '../../context/LanguageContext';
import {
  EVERYDAY_HEALTH_TIPS,
  type HealthAwarenessLocaleCopy,
} from '../../config/healthAwarenessData';
import { getHealthArticlePath } from '../../utils/routing';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { EverydayTipIcon } from './HealthAwarenessIcons';

interface EverydayHealthTipsProps {
  language: SiteLanguage;
  copy: HealthAwarenessLocaleCopy['tips'];
  onSelectArticle: (slug: string) => void;
}

export const EverydayHealthTips: React.FC<EverydayHealthTipsProps> = ({
  language,
  copy,
  onSelectArticle,
}) => {
  return (
    <section
      aria-labelledby="everyday-health-tips-heading"
      className="relative py-10 sm:py-12 lg:py-14"
    >
      <div className="upchar-container max-w-[1440px]">
        <RevealOnScroll y={18}>
          <div className="mb-7 sm:mb-9">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[3px] rounded-full bg-[#00984F]" aria-hidden="true" />
              <h2
                id="everyday-health-tips-heading"
                className="text-[26px] sm:text-[31px] font-extrabold text-[#102B50] leading-tight"
              >
                {copy.heading}
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#536477] max-w-[640px]">
              {copy.subtitle}
            </p>
          </div>

          {/* Lightweight Horizontal Strip with Circular Mint Icons & Thin Vertical Separators */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 lg:gap-y-0 lg:divide-x divide-[#D5EAE0] py-2">
            {EVERYDAY_HEALTH_TIPS.map((tip) => {
              const label = tip.labels[language] ?? tip.labels.en;
              return (
                <a
                  key={tip.id}
                  href={getHealthArticlePath(tip.targetArticleSlug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectArticle(tip.targetArticleSlug);
                  }}
                  className="group flex flex-col items-center text-center px-3 sm:px-4 py-2 rounded-2xl hover:bg-white/75 transition-colors focus-visible:outline-2 focus-visible:outline-[#00984F]"
                >
                  <span className="w-13 h-13 rounded-full bg-[#E6F8EF] border border-[#CFECE0] text-[#00984F] group-hover:bg-[#00984F] group-hover:text-white group-hover:border-[#00984F] flex items-center justify-center shadow-[0_6px_16px_rgba(0,152,79,0.08)] transition-colors">
                    <EverydayTipIcon icon={tip.icon} className="w-5.5 h-5.5" />
                  </span>
                  <span className="mt-3.5 text-[14px] font-bold text-[#102B50] group-hover:text-[#008647] leading-[1.35] transition-colors">
                    {label}
                  </span>
                </a>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

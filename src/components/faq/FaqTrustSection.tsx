import React from 'react';
import type { FaqLocaleContent } from '../../config/faqData';
import { RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { FaqTrustIcon } from './FaqIcons';

interface FaqTrustSectionProps {
  content: FaqLocaleContent['trustSection'];
}

export const FaqTrustSection: React.FC<FaqTrustSectionProps> = ({ content }) => {
  return (
    <section
      aria-labelledby="faq-trust-heading"
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#F4FBF8] to-[#EEF9F3]"
    >
      <div className="upchar-container">
        <RevealOnScroll className="text-center max-w-[960px] mx-auto mb-10 lg:mb-12">
          <h2
            id="faq-trust-heading"
            className="font-heading text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold leading-[1.2] tracking-[-0.024em] text-[#102B50]"
          >
            <span>{content.headingPrefix}</span>
            <span className="text-[#079B50]">{content.headingHighlight}</span>
          </h2>
          <p className="mt-2.5 text-[15px] lg:text-[15.5px] leading-[1.64] text-[#536477]">
            {content.description}
          </p>
        </RevealOnScroll>

        <StaggerContainer
          stagger={0.08}
          y={18}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D5ECE1]"
        >
          {content.items.map((item) => (
            <div
              key={item.id}
              data-stagger-item
              className="flex items-start gap-4 lg:px-6 first:lg:pl-2 last:lg:pr-2"
            >
              <span className="w-12 h-12 rounded-2xl bg-white/95 border border-[#CDE9DB] shadow-[0_8px_18px_rgba(16,43,80,0.045)] flex items-center justify-center shrink-0">
                <FaqTrustIcon icon={item.icon} className="w-5.5 h-5.5 text-[#079B50] stroke-[1.85]" />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-[16px] font-bold leading-[1.3] text-[#102B50]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13.75px] leading-[1.56] text-[#536477]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

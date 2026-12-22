import React from 'react';
import { ArrowRight, Headset, MessageCircle } from 'lucide-react';
import type { FaqLocaleContent } from '../../config/faqData';
import { RevealOnScroll } from '../motion/MotionPrimitives';

interface FaqSupportStripProps {
  content: FaqLocaleContent['supportStrip'];
  onContactUs: () => void;
}

export const FaqSupportStrip: React.FC<FaqSupportStripProps> = ({
  content,
  onContactUs,
}) => {
  return (
    <section
      aria-labelledby="faq-support-heading"
      className="relative py-6 lg:py-8 bg-[#F4FBF8]"
    >
      <div className="upchar-container">
        <RevealOnScroll className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#F9FDFB] via-white/95 to-[#EBF9F2] border border-[#D4ECE1] shadow-[0_18px_46px_rgba(16,43,80,0.06)] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
          {/* Subtle decorative mint curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -bottom-16 w-64 h-64 rounded-full bg-[#079B50]/8 blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
            {/* Left Support Icon + Copy */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
              <span className="w-16 h-16 lg:w-[74px] lg:h-[74px] rounded-[20px] bg-[#EAF8F1] border border-[#CBEAD9] shadow-[0_8px_20px_rgba(7,155,80,0.08)] flex items-center justify-center shrink-0">
                <Headset
                  className="w-8 h-8 lg:w-9 lg:h-9 text-[#079B50] stroke-[1.75]"
                  aria-hidden="true"
                />
              </span>

              <div className="min-w-0 max-w-[470px]">
                <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#079B50]">
                  {content.eyebrow}
                </p>
                <h2
                  id="faq-support-heading"
                  className="mt-1 font-heading text-[24px] sm:text-[28px] font-bold leading-[1.18] tracking-[-0.022em] text-[#102B50]"
                >
                  <span>{content.headingPrefix}</span>
                  <span className="text-[#079B50]">{content.headingHighlight}</span>
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#536477]">
                  {content.description}
                </p>
              </div>
            </div>

            {/* Subtle Desktop Vertical Hairline Divider */}
            <div
              aria-hidden="true"
              className="hidden lg:block w-px h-16 bg-[#D5ECE1] shrink-0"
            />

            {/* Right Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={onContactUs}
                className="btn-primary-green inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14.5px] font-semibold cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                <span>{content.primaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
              </button>

            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

import React from 'react';

interface ProfessionalIntroductionProps {
  headingLine1: string;
  headingLine2: string;
  paragraphs: string[];
  roleOverview?: string | null;
  roleOverviewLabel?: string;
  quote: string | null;
}

export const ProfessionalIntroduction: React.FC<ProfessionalIntroductionProps> = ({
  headingLine1,
  headingLine2,
  paragraphs,
  roleOverview,
  roleOverviewLabel = 'Role Overview',
  quote,
}) => {
  if (paragraphs.length === 0 && !roleOverview && !quote) return null;

  return (
    <section
      data-prof-section
      aria-labelledby="profile-intro-heading"
      className="profile-glass-panel rounded-[26px] p-6 sm:p-8 lg:p-9"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        {/* Left: Section Title + Professional Narrative (~7 cols if quote exists, else full) */}
        <div className={quote ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-12'}>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Compact Title Block matching reference left column */}
            <div className="sm:col-span-4 xl:col-span-3 flex items-start gap-3">
              <span
                aria-hidden="true"
                className="w-[3.5px] h-12 rounded-full bg-gradient-to-b from-[#079B50] to-[#0C9488] shrink-0 mt-0.5"
              />
              <h2
                id="profile-intro-heading"
                className="font-heading text-[21px] sm:text-[23px] font-bold leading-[1.2] tracking-[-0.02em] text-[#102B50]"
              >
                <span className="block">{headingLine1}</span>
                <span className="block text-[#079B50]">{headingLine2}</span>
              </h2>
            </div>

            {/* Body Paragraphs */}
            <div className="sm:col-span-8 xl:col-span-9 space-y-3.5 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#3B5464]">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              {roleOverview && (
                <div className="pt-3 border-t border-[#DCF0E6]">
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#087A48] mb-1">
                    {roleOverviewLabel}
                  </p>
                  <p className="text-[14.5px] leading-[1.68] text-[#455F6E]">{roleOverview}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Separate Translucent Mint Quotation Area matching reference */}
        {quote && (
          <div className="lg:col-span-5 xl:col-span-4 lg:self-start lg:border-l lg:border-[#102B50]/10 lg:pl-7">
            <blockquote className="relative rounded-[22px] bg-gradient-to-br from-[#E7F7EF]/92 via-[#EFFAF4]/86 to-white/88 border border-[#CBEAD9]/90 px-6 py-5 sm:px-7 sm:py-6 shadow-[0_8px_24px_rgba(7,155,80,0.06),inset_0_1px_0_rgba(255,255,255,0.92)]">
              <span
                aria-hidden="true"
                className="block font-editorial text-[42px] leading-none text-[#079B50]/85 -mb-3 select-none"
              >
                “
              </span>
              <p className="text-[15px] sm:text-[15.5px] italic font-medium leading-[1.66] text-[#102B50]">
                {quote}
              </p>
              <span
                aria-hidden="true"
                className="block text-right font-editorial text-[42px] leading-none text-[#079B50]/85 -mt-2 -mb-4 select-none"
              >
                ”
              </span>
            </blockquote>
          </div>
        )}
      </div>
    </section>
  );
};

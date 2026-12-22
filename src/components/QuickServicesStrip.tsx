import React from 'react';
import { FlaskConical, HeartPulse, Stethoscope } from 'lucide-react';
import type { QuickServiceItem } from '../config/siteContent';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';

interface QuickServicesStripProps {
  onSelectService: (serviceValue: string) => void;
}

function renderQuickIcon(icon: QuickServiceItem['icon']) {
  const cls =
    'w-[22px] h-[22px] text-[#009747] stroke-[1.8] shrink-0 transition-transform duration-250 group-hover:-translate-y-0.5';

  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={cls} />;
    case 'scan':
      // Diagnostic ultrasound monitor icon matching reference
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 20h7M12 16.5V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M7.5 13.5c1.2-1 2.7-1.4 4.5-1.4s3.3.4 4.5 1.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'flask':
      return <FlaskConical className={cls} />;
    case 'xray':
      // X-ray ribcage frame icon matching reference
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7.5v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8.2 9.5c1.1-.4 2.4-.5 3.8-.5s2.7.1 3.8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.8 12.2c1.2-.4 2.6-.5 4.2-.5s3 .1 4.2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8.6 15c1-.3 2.2-.4 3.4-.4s2.4.1 3.4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'heartPulse':
      return <HeartPulse className={cls} />;
    case 'wind':
      // Pulmonary / lungs icon matching reference
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.5v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M12 9.5c-1.5 0-2.4-.9-3.6-1.4C6.6 7.4 5 8.8 4.4 11.4c-.6 2.6-.9 5.5-.2 7 .5 1.1 2 1.2 3.5.7 1.3-.4 2.5-1.1 2.7-2.6.2-1.8.2-4.6.2-6.2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5c1.5 0 2.4-.9 3.6-1.4 1.8-.7 3.4.7 4 3.3.6 2.6.9 5.5.2 7-.5 1.1-2 1.2-3.5.7-1.3-.4-2.5-1.1-2.7-2.6-.2-1.8-.2-4.6-.2-6.2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export const QuickServicesStrip: React.FC<QuickServicesStripProps> = ({ onSelectService }) => {
  const { language } = useLanguage();
  const { quickServices, quickServiceLines } = HOME_CONTENT_BY_LANG[language];

  return (
    <div
      data-hero-strip
      className="relative z-30 -mt-8 sm:-mt-10 lg:-mt-[54px] pb-3"
    >
      <div className="upchar-container">
        {/* Continuous translucent glassmorphism surface matching reference */}
        <div className="relative rounded-[24px] bg-white/75 backdrop-blur-xl border border-white/85 ring-1 ring-[#BEE7D5]/65 shadow-[0_20px_50px_rgba(9,37,74,0.09),0_4px_14px_rgba(0,151,71,0.05),inset_0_1px_1px_rgba(255,255,255,0.95)]">
          {/* Horizontally scrollable on mobile/tablet; 6 equal columns on desktop */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar snap-x snap-mandatory lg:grid lg:grid-cols-6 lg:overflow-visible px-2 py-2.5 sm:px-3 sm:py-3 lg:px-4 lg:py-3.5">
            {quickServices.map((item, index) => {
              const lines = quickServiceLines[item.id];
              return (
                <div
                  key={item.id}
                  className="relative flex items-center shrink-0 snap-start lg:shrink"
                >
                  {/* Thin vertical separator between items (never individual cards) */}
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-[#CBE4DA] to-transparent"
                    />
                  )}
                  <button
                    type="button"
                    data-hero-strip-item
                    onClick={() => onSelectService(item.serviceValue)}
                    className="group w-full flex items-center justify-start lg:justify-center gap-3 px-4 sm:px-5 lg:px-3 xl:px-4 py-2.5 text-left rounded-[16px] hover:bg-[#EAF8F1]/60 transition-colors duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009747]/50"
                  >
                    <span className="w-11 h-11 rounded-[13px] bg-gradient-to-br from-[#ECFBF3] to-[#DAF3E7] border border-[#CBEAD9]/80 shadow-[0_2px_6px_rgba(0,151,71,0.07),inset_0_1px_0_rgba(255,255,255,0.85)] flex items-center justify-center shrink-0 transition-all duration-250 group-hover:border-[#9ADAC0] group-hover:shadow-[0_6px_14px_rgba(0,151,71,0.14)]">
                      {renderQuickIcon(item.icon)}
                    </span>
                    <span className="text-[13.5px] xl:text-[14.5px] 2xl:text-[15.5px] font-bold text-[#09254A] leading-[1.28] tracking-[-0.01em] whitespace-nowrap transition-colors duration-250 group-hover:text-[#008C4B]">
                      {lines ? (
                        <>
                          <span className="block">{lines[0]}</span>
                          <span className="block">{lines[1]}</span>
                        </>
                      ) : (
                        item.label
                      )}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

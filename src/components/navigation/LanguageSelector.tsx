import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, type SiteLanguage } from '../../context/LanguageContext';
import { NAVIGATION_TRANSLATIONS } from '../../config/navigationConfig';

interface LanguageSelectorProps {
  variant?: 'desktop' | 'mobile';
}

const LANGUAGE_OPTIONS: Array<{ code: SiteLanguage; shortLabel: string; nativeLabel: string }> = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'mr', shortLabel: 'MR', nativeLabel: 'मराठी' },
  { code: 'hi', shortLabel: 'HI', nativeLabel: 'हिन्दी' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'desktop' }) => {
  const { language, setLanguage } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];

  if (variant === 'mobile') {
    return (
      <div className="flex items-center justify-between gap-3 py-1">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#102B50]">
          <Globe className="w-4 h-4 text-[#079B50]" aria-hidden="true" />
          <span>{locale.languageLabel}</span>
        </span>
        <div
          role="group"
          aria-label="Select website language"
          className="inline-flex items-center gap-1 rounded-full bg-[#EFF9F4] border border-[#CDE7DA] p-1"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-pressed={active}
                aria-label={`Switch language to ${opt.nativeLabel}`}
                onClick={() => setLanguage(opt.code)}
                className={`min-w-[44px] h-8 rounded-full px-3 text-[12px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#079B50] ${
                  active
                    ? 'bg-[#079B50] text-white shadow-[0_4px_12px_rgba(7,155,80,0.24)]'
                    : 'text-[#39546A] hover:text-[#102B50] hover:bg-white/75'
                }`}
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Select website language"
      className="inline-flex items-center rounded-full bg-[#F3FAF6] border border-[#D4ECDF] p-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] shrink-0"
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            aria-pressed={active}
            aria-label={`Switch language to ${opt.nativeLabel}`}
            onClick={() => setLanguage(opt.code)}
            className={`h-[30px] min-w-[34px] rounded-full px-2.5 text-[12px] font-semibold tracking-[0.02em] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#079B50] ${
              active
                ? 'bg-[#079B50] text-white shadow-[0_3px_10px_rgba(7,155,80,0.25)]'
                : 'text-[#486277] hover:text-[#102B50] hover:bg-white/70'
            }`}
          >
            {opt.shortLabel}
          </button>
        );
      })}
    </div>
  );
};

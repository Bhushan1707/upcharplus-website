import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage, type SiteLanguage } from '../../context/LanguageContext';
import { NAVIGATION_TRANSLATIONS } from '../../config/navigationConfig';

const LANGUAGE_OPTIONS: Array<{ code: SiteLanguage; shortLabel: string; nativeLabel: string }> = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'mr', shortLabel: 'MR', nativeLabel: 'मराठी' },
  { code: 'hi', shortLabel: 'HI', nativeLabel: 'हिन्दी' },
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const locale = NAVIGATION_TRANSLATIONS[language];

  return (
    <>
      <div className="relative flex h-10 shrink-0 items-center gap-1 rounded-full border border-[#D4ECDF] bg-[#F3FAF6] px-2.5 text-xs font-semibold text-[#102B50] focus-within:outline-2 focus-within:outline-[#079B50] min-[1200px]:hidden">
        <span aria-hidden="true">{language.toUpperCase()}</span>
        <ChevronDown className="h-3 w-3 text-[#079B50]" aria-hidden="true" />
        <select
          aria-label={locale.languageLabel}
          value={language}
          onChange={(event) => setLanguage(event.currentTarget.value as SiteLanguage)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          {LANGUAGE_OPTIONS.map((option) => (
            <option key={option.code} value={option.code} lang={option.code}>{option.nativeLabel}</option>
          ))}
        </select>
      </div>

      <div
        role="group"
        aria-label={locale.languageLabel}
        className="hidden shrink-0 items-center rounded-full border border-[#D4ECDF] bg-[#F3FAF6] p-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] min-[1200px]:inline-flex"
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
              className={`h-[30px] min-w-[34px] shrink-0 cursor-pointer rounded-full px-2.5 text-[12px] font-semibold tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#079B50] ${
                active
                  ? 'bg-[#079B50] text-white shadow-[0_3px_10px_rgba(7,155,80,0.25)]'
                  : 'text-[#486277] hover:bg-white/70 hover:text-[#102B50]'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    </>
  );
};

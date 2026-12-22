import React, { useState } from 'react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';

export const AnimatedMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const { language } = useLanguage();
  const marqueeItems = HOME_CONTENT_BY_LANG[language].marquee;

  const renderGroup = (groupKey: string, ariaHidden: boolean) => (
    <div key={groupKey} className="marquee-group" aria-hidden={ariaHidden}>
      {marqueeItems.map((text, idx) => (
        <span key={`${groupKey}-${idx}`} className="inline-flex items-center">
          <span className="text-[11.5px] sm:text-[12.5px] font-extrabold tracking-[0.14em] text-[#09254A] uppercase whitespace-nowrap px-5 sm:px-7">
            {text}
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#009747] shrink-0"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-outer select-none"
      data-paused={paused ? 'true' : 'false'}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="Upchar PLUS core care highlights"
    >
      <div className="marquee-strip">
        <div className="marquee-track">
          {/* Two identical doubled groups guarantee seamless -50% loop on wide screens */}
          {renderGroup('g1', false)}
          {renderGroup('g2', true)}
          {renderGroup('g3', true)}
          {renderGroup('g4', true)}
        </div>
      </div>
    </div>
  );
};

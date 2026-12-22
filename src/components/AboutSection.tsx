import React from 'react';
import { Building2, HeartHandshake, UsersRound } from 'lucide-react';
import { SITE_IMAGES } from '../config/siteContent';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import {
  AnimatedHeading,
  RevealImage,
  RevealOnScroll,
  StaggerContainer,
} from './motion/MotionPrimitives';
import { ClinicImage } from './MedicalVisuals';

function renderAboutIcon(icon: 'doctors' | 'facilities' | 'patient') {
  const cls = 'w-5 h-5 text-[#008C53] stroke-[1.9]';
  switch (icon) {
    case 'doctors':
      return <UsersRound className={cls} />;
    case 'facilities':
      return <Building2 className={cls} />;
    case 'patient':
      return <HeartHandshake className={cls} />;
  }
}

export const AboutSection: React.FC = () => {
  const { language } = useLanguage();
  const about = HOME_CONTENT_BY_LANG[language].about;
  return (
    <section
      id="about"
      className="relative py-16 lg:py-20 lg:min-h-[min(calc(100svh-74px),860px)] lg:flex lg:items-center bg-gradient-to-b from-[#F7FBFA] via-[#F3FAF7] to-[#EEF8F4] overflow-x-clip"
    >
      {/* Subtle decorative pale-mint medical cross on the right side matching reference */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden lg:block absolute right-6 bottom-8 w-24 h-24 text-[#CFECE0] opacity-70"
        aria-hidden="true"
      >
        <rect x="44" y="8" width="32" height="104" rx="6" fill="currentColor" />
        <rect x="8" y="44" width="104" height="32" rx="6" fill="currentColor" />
      </svg>

      <div className="upchar-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Organic Photograph (~40%) */}
          <div className="lg:col-span-5 relative">
            {/* Soft pale mint & green backing curves */}
            <div
              className="pointer-events-none absolute -left-4 -top-4 w-[82%] h-[82%] rounded-tl-[180px] rounded-tr-[32px] rounded-br-[90px] rounded-bl-[32px] bg-[#D9F3E7]/85 z-0"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-2 -bottom-3 w-32 h-24 rounded-br-[88px] rounded-tl-[40px] bg-gradient-to-br from-[#009747]/15 to-[#009747]/35 z-0"
              aria-hidden="true"
            />

            <RevealImage
              parallax
              className="relative z-10 h-[280px] sm:h-[360px] lg:h-[435px] xl:h-[470px] 2xl:h-[520px] w-full"
              maskClassName="about-organic-mask shadow-[0_14px_38px_rgba(9,37,74,0.09)]"
            >
              <ClinicImage
                src={SITE_IMAGES.ultrasoundRoom}
                alt="Upchar PLUS ultrasound and diagnostic examination room"
                className="w-full h-full object-cover"
                objectPosition="center center"
              />
            </RevealImage>
          </div>

          {/* Right Content (~60%) */}
          <div className="lg:col-span-7">
            <RevealOnScroll y={18}>
              <div className="inline-flex items-center gap-2.5 mb-3.5">
                <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#09254A] uppercase">
                  {about.eyebrow}
                </span>
              </div>
            </RevealOnScroll>

            <AnimatedHeading
              as="h2"
              className="text-[32px] sm:text-[38px] lg:text-[44px] xl:text-[48px] font-extrabold leading-[1.12] text-[#09254A]"
              lines={[
                { text: about.headingLine1, className: 'text-[#09254A]' },
                { text: about.headingLine2, className: 'text-[#009747]', suffixDot: true },
              ]}
            />

            <RevealOnScroll y={24} delay={0.1}>
              <p className="mt-4 text-[15px] md:text-[16px] leading-[1.65] text-[#405463] max-w-[600px] 2xl:max-w-[680px]">
                {about.description}
              </p>
            </RevealOnScroll>

            {/* Three Horizontal Features */}
            <StaggerContainer
              stagger={0.09}
              y={24}
              className="mt-7 pt-6 border-t border-[#DDECE6] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x divide-[#DDECE6]"
            >
              {about.features.map((feat, idx) => (
                <div
                  key={feat.id}
                  data-stagger-item
                  className={`flex items-start gap-3 ${idx > 0 ? 'sm:pl-5' : ''} ${idx < 2 ? 'sm:pr-4' : ''}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E4F6EE] flex items-center justify-center shrink-0 mt-0.5">
                    {renderAboutIcon(feat.icon)}
                  </div>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#09254A] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#5B707D]">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

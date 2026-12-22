import React from 'react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { SITE_IMAGES } from '../config/siteContent';
import { useLanguage } from '../context/LanguageContext';
import {
  AnimatedHeading,
  RevealImage,
  RevealOnScroll,
  ScrollTransform,
  StaggerContainer,
} from './motion/MotionPrimitives';
import { ClinicImage } from './MedicalVisuals';
import { FeatureItem } from './FeatureItem';

interface WhyChooseUsProps {
  onLearnMore: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  onLearnMore,
}) => {
  const { language } = useLanguage();
  const whyChoose = HOME_CONTENT_BY_LANG[language].whyChoose;

  return (
    <section
      id="why-us"
      className="relative py-16 lg:py-20 lg:min-h-[min(calc(100svh-74px),860px)] lg:flex lg:items-center bg-gradient-to-b from-[#F4FBF8] via-[#FFFFFF] to-[#F3FAF7] overflow-x-clip"
    >
      <div className="upchar-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-9 items-center">
          {/* Left Text Area */}
          <div className="lg:col-span-4">
            <RevealOnScroll y={18}>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#09254A] uppercase">
                  {whyChoose.eyebrow}
                </span>
              </div>
            </RevealOnScroll>

            <AnimatedHeading
              as="h2"
              className="text-[31px] sm:text-[36px] xl:text-[39px] font-extrabold leading-[1.12] text-[#09254A]"
              lines={[
                { text: whyChoose.headingLine1, className: 'text-[#09254A]' },
                { text: whyChoose.headingLine2, className: 'text-[#09254A]' },
                { text: whyChoose.headingLine3, className: 'text-[#009747]', suffixDot: true },
              ]}
            />

            <RevealOnScroll y={22} delay={0.1}>
              <p className="mt-4 text-[14.5px] md:text-[15.5px] leading-[1.6] text-[#4A606E]">
                {whyChoose.description}
              </p>
            </RevealOnScroll>

            <RevealOnScroll y={18} delay={0.18} className="mt-6 flex flex-wrap items-center gap-3">

              <button
                type="button"
                onClick={onLearnMore}
                className="btn-secondary-outline inline-flex items-center px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
              >
                {whyChoose.secondaryCta}
              </button>
            </RevealOnScroll>
          </div>

          {/* Center Organic Photo with Scroll-Linked Scale & Rotation */}
          <div className="lg:col-span-3 flex justify-center">
            <ScrollTransform
              fromScale={0.92}
              fromRotate={-5}
              fromY={28}
              className="relative w-full max-w-[320px] lg:max-w-none"
            >
              <div
                className="pointer-events-none absolute -inset-2.5 rounded-tl-[135px] rounded-tr-[28px] rounded-br-[100px] rounded-bl-[28px] bg-[#E2F6EC] z-0"
                aria-hidden="true"
              />
              <RevealImage
                parallax
                className="relative z-10 h-[265px] sm:h-[310px] lg:h-[365px] xl:h-[395px] w-full"
                maskClassName="why-organic-mask shadow-[0_12px_32px_rgba(9,37,74,0.08)]"
              >
                <ClinicImage
                  src={SITE_IMAGES.ultrasoundRoom}
                  alt="Modern diagnostic ultrasound workstation at Upchar PLUS"
                  className="w-full h-full object-cover"
                  objectPosition="24% center"
                />
              </RevealImage>
            </ScrollTransform>
          </div>

          {/* Right 3x2 Feature Grid */}
          <div className="lg:col-span-5">
            <StaggerContainer
              stagger={0.08}
              y={26}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3.5"
            >
              {whyChoose.features.map((feat) => (
                <FeatureItem key={feat.id} item={feat} />
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

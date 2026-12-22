import React, { useState } from 'react';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import {
  AnimatedHeading,
  RevealOnScroll,
  StaggerContainer,
} from './motion/MotionPrimitives';
import { FAQItem } from './FAQItem';

export const FAQSection: React.FC = () => {
  const { language } = useLanguage();
  const faqContent = HOME_CONTENT_BY_LANG[language].faqs;
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="relative scroll-mt-20 py-12 md:py-14 lg:py-16 bg-gradient-to-b from-[#FFFFFF] via-[#F7FCFA] to-[#EFF9F4] overflow-x-clip"
    >
      <div className="upchar-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Heading Column */}
          <div className="lg:col-span-4">
            <RevealOnScroll y={16}>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#09254A] uppercase">
                  {faqContent.eyebrow}
                </span>
              </div>
            </RevealOnScroll>

            <AnimatedHeading
              as="h2"
              className="text-[36px] sm:text-[42px] font-extrabold leading-[1.08] text-[#09254A]"
              lines={[
                { text: faqContent.headingLine1, className: 'text-[#09254A]' },
                { text: faqContent.headingLine2, className: 'text-[#09254A]' },
                { text: faqContent.headingLine3, className: 'text-[#009747]' },
              ]}
            />

            <RevealOnScroll y={18} delay={0.1}>
              <p className="mt-4 text-[14.5px] leading-[1.6] text-[#4C6270] max-w-[330px]">
                {faqContent.description}
              </p>
            </RevealOnScroll>
          </div>

          {/* Right White Rounded Accordion Container */}
          <div className="lg:col-span-8">
            <StaggerContainer
              stagger={0.07}
              y={22}
              className="rounded-[18px] overflow-hidden bg-white border border-[#DCEEE7] shadow-[0_12px_34px_rgba(9,37,74,0.055)]"
            >
              {faqContent.items.map((item) => (
                <FAQItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

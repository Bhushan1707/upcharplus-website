import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getFaqCategoryById,
  getFaqContentByLang,
  toggleAccordionItem,
  type FaqCategoryId,
} from '../../config/faqData';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToSection } from '../../utils/smoothScroll';
import { FaqHero } from './FaqHero';
import { FaqTopicShortcuts } from './FaqTopicShortcuts';
import { FaqMainAccordion } from './FaqMainAccordion';
import { FaqSupportStrip } from './FaqSupportStrip';
import { FaqTrustSection } from './FaqTrustSection';

interface FaqPageProps {
  onNavigateHome: () => void;
  onContactUs: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onNavigateHome,
  onContactUs,
}) => {
  const { language, setLanguage } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState<FaqCategoryId>('general-information');
  const [openQuestionId, setOpenQuestionId] = useState<string | null>('gen-what-is-upchar');

  const content = getFaqContentByLang(language);
  const activeCategory = getFaqCategoryById(language, activeCategoryId);

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [language, activeCategoryId]);

  const handleSelectCategory = useCallback(
    (categoryId: FaqCategoryId) => {
      setActiveCategoryId(categoryId);
      const nextCat = getFaqCategoryById(language, categoryId);
      setOpenQuestionId(nextCat.questions[0]?.id ?? null);
      scrollToSection('#faq-main-section');
    },
    [language]
  );

  const handleToggleQuestion = useCallback((questionId: string) => {
    setOpenQuestionId((prev) => toggleAccordionItem(prev, questionId));
  }, []);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      data-faq-page
      data-faq-lang={language}
      className={
        isDevanagari
          ? "bg-[#F4FBF8] font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"
          : 'bg-[#F4FBF8]'
      }
    >
      {/* Hero Section with Breadcrumb & Language Selector */}
      <FaqHero
        content={content}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigateHome={onNavigateHome}
        onContactUs={onContactUs}
      />

      {/* Six Interactive FAQ Topic Category Cards */}
      <FaqTopicShortcuts
        topicSection={content.topicSection}
        categories={content.categories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main 30/70 Glassmorphism FAQ Accordion Section */}
      <FaqMainAccordion
        sectionCopy={content.mainFaqSection}
        activeCategory={activeCategory}
        openQuestionId={openQuestionId}
        onToggleQuestion={handleToggleQuestion}
      />

      {/* Support / Help CTA Strip */}
      <FaqSupportStrip
        content={content.supportStrip}
        onContactUs={onContactUs}
      />

      {/* Compact 4-Item Healthcare Information / Trust Section */}
      <FaqTrustSection content={content.trustSection} />

    </div>
  );
};

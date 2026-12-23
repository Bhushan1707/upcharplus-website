import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import type { SiteLanguage } from '../../context/LanguageContext';
import type {
  HealthArticle,
  HealthAwarenessLocaleCopy,
} from '../../config/healthAwarenessData';
import {
  getArticleTranslation,
  getCategoryLabel,
} from '../../utils/healthAwarenessUtils';
import { getHealthArticlePath } from '../../utils/routing';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface FeaturedArticlesSectionProps {
  featuredArticles: HealthArticle[];
  recommendedArticles: HealthArticle[];
  language: SiteLanguage;
  featuredCopy: HealthAwarenessLocaleCopy['featured'];
  sidebarCopy: HealthAwarenessLocaleCopy['sidebar'];
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  onClearSearch: () => void;
  onSelectArticle: (slug: string) => void;
}

export const FeaturedArticlesSection: React.FC<FeaturedArticlesSectionProps> = ({
  featuredArticles,
  recommendedArticles,
  language,
  featuredCopy,
  sidebarCopy,
  searchInput,
  onSearchInputChange,
  onClearSearch,
  onSelectArticle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const safeLength = featuredArticles.length;
  const boundedIndex = safeLength > 0 ? activeIndex % safeLength : 0;
  const currentArticle = featuredArticles[boundedIndex] ?? featuredArticles[0];

  const handlePrev = useCallback(() => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev - 1 + safeLength) % safeLength);
  }, [safeLength]);

  const handleNext = useCallback(() => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev + 1) % safeLength);
  }, [safeLength]);

  useEffect(() => {
    if (activeIndex >= safeLength && safeLength > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, safeLength]);

  if (!currentArticle) return null;

  const localized = getArticleTranslation(currentArticle, language);
  const categoryLabel = getCategoryLabel(currentArticle.categoryId, language, true);

  return (
    <section
      aria-label={featuredCopy.sectionLabel}
      className="relative pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8 lg:pb-10"
    >
      <div className="upchar-container max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Section 05: Featured Health Article Carousel (~72% -> 8.5 / 12 -> 8 cols on lg, 9 cols on xl) */}
          <RevealOnScroll y={22} className="lg:col-span-8 xl:col-span-8 flex">
            <div
              data-testid="featured-article-carousel"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  handlePrev();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  handleNext();
                }
              }}
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null) return;
                const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(delta) > 45) {
                  if (delta < 0) handleNext();
                  else handlePrev();
                }
              }}
              className="health-glass-panel w-full p-4 sm:p-6 lg:p-7 flex flex-col justify-center focus-visible:outline-2 focus-visible:outline-[#00984F]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7 items-center h-full">
                {/* Left Article Photograph (~47% -> 6 cols) */}
                <a
                  href={getHealthArticlePath(currentArticle.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectArticle(currentArticle.slug);
                  }}
                  className="md:col-span-6 group block relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#E4F6EE] to-[#D4EFE3] aspect-[4/3] md:aspect-auto md:h-full md:min-h-[300px] shadow-[0_12px_30px_rgba(16,43,80,0.08)]"
                >
                  <img
                    {...getResponsiveImageProps(currentArticle.featuredImage)}
                    src={currentArticle.featuredImage}
                    alt={localized.imageAlt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: currentArticle.imagePosition ?? 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                </a>

                {/* Right Article Details (~53% -> 6 cols) */}
                <div className="md:col-span-6 flex flex-col justify-between h-full py-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold">
                      <span className="text-[#00984F] tracking-[0.02em]">{categoryLabel}</span>
                      <span aria-hidden="true" className="text-[#9AB5AE]">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#536477] font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
                        <span>
                          {currentArticle.readingTimeMinutes} {featuredCopy.minReadSuffix}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-3 text-[24px] sm:text-[28px] xl:text-[31px] font-extrabold leading-[1.18] text-[#102B50] [text-wrap:balance]">
                      <a
                        href={getHealthArticlePath(currentArticle.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(currentArticle.slug);
                        }}
                        className="hover:text-[#008647] transition-colors"
                      >
                        {localized.title}
                      </a>
                    </h2>

                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[#536477]">
                      {localized.summary}
                    </p>
                  </div>

                  {/* Bottom CTA + Carousel Controls Row */}
                  <div className="mt-6 pt-4 border-t border-[#E1F0E8] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={getHealthArticlePath(currentArticle.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(currentArticle.slug);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#00984F] bg-white/85 hover:bg-[#00984F] text-[#00984F] hover:text-white px-5 py-2.5 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{featuredCopy.readArticle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    {safeLength > 1 && (
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5" role="tablist" aria-label={featuredCopy.sectionLabel}>
                          {featuredArticles.map((item, idx) => {
                            const isCurrent = idx === boundedIndex;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isCurrent}
                                aria-label={`${featuredCopy.goToSlide} ${idx + 1}`}
                                onClick={() => setActiveIndex(idx)}
                                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                                  isCurrent
                                    ? 'w-5 bg-[#00984F]'
                                    : 'w-2 bg-[#C2DED1] hover:bg-[#82C9A4]'
                                }`}
                              />
                            );
                          })}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label={featuredCopy.prevSlide}
                            className="w-9 h-9 rounded-full bg-white/95 border border-[#C6E5D6] text-[#00984F] hover:bg-[#00984F] hover:text-white hover:border-[#00984F] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label={featuredCopy.nextSlide}
                            className="w-9 h-9 rounded-full bg-white/95 border border-[#C6E5D6] text-[#00984F] hover:bg-[#00984F] hover:text-white hover:border-[#00984F] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Section 06: Right Sidebar (~28% -> 4 cols) — Search Articles + Recommended Articles */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col gap-5">
            {/* Panel A: Search Articles */}
            <RevealOnScroll y={20} delay={0.05}>
              <div className="health-glass-panel p-5">
                <label
                  htmlFor="health-awareness-search"
                  className="block text-[17px] font-bold text-[#102B50] mb-3"
                >
                  {sidebarCopy.searchHeading}
                </label>

                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#00984F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="health-awareness-search"
                    type="search"
                    value={searchInput}
                    onChange={(e) => onSearchInputChange(e.target.value)}
                    placeholder={sidebarCopy.searchPlaceholder}
                    aria-label={sidebarCopy.searchLabel}
                    className="w-full rounded-full bg-white/95 border border-[#CBE4D8] pl-10 pr-10 py-2.5 text-[14px] text-[#102B50] placeholder:text-[#7A8E9B] focus:outline-none focus:border-[#00984F] focus:ring-2 focus:ring-[#00984F]/15 transition-all"
                  />
                  {searchInput.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={onClearSearch}
                      aria-label={sidebarCopy.clearSearch}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[#536477] hover:text-[#102B50] hover:bg-[#EAF6F0] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </RevealOnScroll>

            {/* Panel B: Recommended Articles (Honest curated list — zero fabricated view counts or dates) */}
            <RevealOnScroll y={20} delay={0.1} className="flex-1 flex">
              <div className="health-glass-panel p-5 w-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <BookmarkCheck className="w-4.5 h-4.5 text-[#00984F] shrink-0" aria-hidden="true" />
                  <h3 className="text-[17px] font-bold text-[#102B50]">
                    {sidebarCopy.recommendedHeading}
                  </h3>
                </div>

                <ul className="space-y-3.5 flex-1">
                  {recommendedArticles.map((article) => {
                    const itemCopy = getArticleTranslation(article, language);
                    const itemCategory = getCategoryLabel(article.categoryId, language, true);
                    return (
                      <li key={article.id}>
                        <a
                          href={getHealthArticlePath(article.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(article.slug);
                          }}
                          className="group flex items-center gap-3.5 p-1.5 -mx-1.5 rounded-2xl hover:bg-white/70 transition-colors"
                        >
                          <div className="w-[74px] h-[56px] rounded-[12px] overflow-hidden bg-[#E5F6EE] shrink-0">
                            <img
                              {...getResponsiveImageProps(article.featuredImage)}
                              src={article.featuredImage}
                              alt={itemCopy.imageAlt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-bold leading-[1.32] text-[#102B50] group-hover:text-[#008647] transition-colors line-clamp-2">
                              {itemCopy.title}
                            </p>
                            <p className="mt-1 text-[12px] text-[#5F7382] flex items-center gap-1.5 truncate">
                              <span className="text-[#00984F] font-medium truncate">
                                {itemCategory}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="shrink-0">
                                {article.readingTimeMinutes} {featuredCopy.minReadSuffix}
                              </span>
                            </p>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

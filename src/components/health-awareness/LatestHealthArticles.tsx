import React from 'react';
import { ArrowRight, Clock, RotateCcw, SearchX } from 'lucide-react';
import type { SiteLanguage } from '../../context/LanguageContext';
import type {
  HealthArticle,
  HealthAwarenessLocaleCopy,
  HealthSortOption,
} from '../../config/healthAwarenessData';
import {
  getArticleTranslation,
  getCategoryLabel,
} from '../../utils/healthAwarenessUtils';
import { getHealthArticlePath } from '../../utils/routing';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface LatestHealthArticlesProps {
  articles: HealthArticle[];
  totalFilteredCount: number;
  hasMore: boolean;
  sortOption: HealthSortOption;
  hasActiveFilter: boolean;
  activeFilterLabel: string | null;
  language: SiteLanguage;
  copy: HealthAwarenessLocaleCopy['latest'];
  minReadSuffix: string;
  onSortChange: (option: HealthSortOption) => void;
  onLoadMore: () => void;
  onResetFilters: () => void;
  onSelectArticle: (slug: string) => void;
}

export const LatestHealthArticles: React.FC<LatestHealthArticlesProps> = ({
  articles,
  totalFilteredCount,
  hasMore,
  sortOption,
  hasActiveFilter,
  activeFilterLabel,
  language,
  copy,
  minReadSuffix,
  onSortChange,
  onLoadMore,
  onResetFilters,
  onSelectArticle,
}) => {
  const summaryText = copy.showingSummary
    .replace('{shown}', String(articles.length))
    .replace('{total}', String(totalFilteredCount));

  return (
    <section
      id="latest-health-articles"
      aria-labelledby="latest-articles-heading"
      className="relative py-10 sm:py-12 lg:py-14"
    >
      <div className="upchar-container max-w-[1440px]">
        {/* Section Heading + Sort Control Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-[3px] rounded-full bg-[#00984F]" aria-hidden="true" />
              <h2
                id="latest-articles-heading"
                className="text-[26px] sm:text-[31px] font-extrabold text-[#102B50] leading-tight"
              >
                {copy.heading}
              </h2>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-[13.5px] text-[#536477]">
              <span className="tabular-nums">{summaryText}</span>
              {activeFilterLabel && (
                <>
                  <span aria-hidden="true" className="text-[#A0BCB4]">
                    ·
                  </span>
                  <span className="font-semibold text-[#008647]">{activeFilterLabel}</span>
                </>
              )}
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#00984F] hover:text-[#00733B] underline underline-offset-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.resetFilters}</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <label
              htmlFor="health-articles-sort"
              className="text-[13.5px] font-medium text-[#536477] whitespace-nowrap"
            >
              {copy.sortLabel}
            </label>
            <select
              id="health-articles-sort"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as HealthSortOption)}
              className="rounded-full bg-white/95 border border-[#CBE4D8] px-4 py-2 pr-9 text-[13.5px] font-semibold text-[#102B50] shadow-[0_4px_14px_rgba(16,43,80,0.04)] focus:outline-none focus:border-[#00984F] focus:ring-2 focus:ring-[#00984F]/15 cursor-pointer"
            >
              <option value="latest">{copy.sortOptions.latest}</option>
              <option value="oldest">{copy.sortOptions.oldest}</option>
              <option value="title-asc">{copy.sortOptions['title-asc']}</option>
            </select>
          </div>
        </div>

        {/* Empty State or 3-Column Glass Article Grid */}
        {articles.length === 0 ? (
          <div
            data-testid="articles-empty-state"
            className="health-glass-panel p-10 sm:p-12 text-center max-w-[640px] mx-auto"
          >
            <span className="w-14 h-14 rounded-2xl bg-[#EBF9F2] text-[#00984F] flex items-center justify-center mx-auto">
              <SearchX className="w-7 h-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-[20px] font-bold text-[#102B50]">{copy.emptyTitle}</h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#536477]">
              {copy.emptyDescription}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 btn-primary-green px-6 py-2.5 text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{copy.resetFilters}</span>
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="latest-articles-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {articles.map((article, index) => {
                const localized = getArticleTranslation(article, language);
                const categoryLabel = getCategoryLabel(article.categoryId, language, true);
                return (
                  <RevealOnScroll
                    key={article.id}
                    y={20}
                    delay={Math.min(index % 3, 2) * 0.06}
                    className="flex"
                  >
                    <article className="health-glass-card group flex flex-col w-full overflow-hidden">
                      <a
                        href={getHealthArticlePath(article.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(article.slug);
                        }}
                        className="block aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#E6F6EF] to-[#D4EFE3]"
                      >
                        <img
                          {...getResponsiveImageProps(article.featuredImage)}
                          loading="lazy"
                          src={article.featuredImage}
                          alt={localized.imageAlt}
                          referrerPolicy="no-referrer"
                          style={{ objectPosition: article.imagePosition ?? 'center center' }}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                        />
                      </a>

                      <div className="p-5 sm:p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 text-[12.5px]">
                          <span className="font-semibold text-[#00984F] truncate">
                            {categoryLabel}
                          </span>
                          <span aria-hidden="true" className="text-[#9AB5AE]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#5F7382] shrink-0">
                            <Clock className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
                            <span>
                              {article.readingTimeMinutes} {minReadSuffix}
                            </span>
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-[19px] sm:text-[20px] font-extrabold text-[#102B50] leading-[1.3] group-hover:text-[#008647] transition-colors">
                          <a
                            href={getHealthArticlePath(article.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectArticle(article.slug);
                            }}
                          >
                            {localized.title}
                          </a>
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#536477] line-clamp-2 flex-1">
                          {localized.summary}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#E4F2EB]">
                          <a
                            href={getHealthArticlePath(article.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectArticle(article.slug);
                            }}
                            aria-label={`${copy.readArticleLabel}: ${localized.title}`}
                            className="w-full flex items-center justify-between gap-3 text-[13.5px] font-semibold text-[#008C4B] group-hover:text-[#00733B] transition-colors"
                          >
                            <span>{copy.readArticleLabel}</span>
                            <span className="w-9 h-9 rounded-full border border-[#9ADBB8] bg-white/85 text-[#00984F] group-hover:bg-[#00984F] group-hover:border-[#00984F] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            {hasMore && (
              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={onLoadMore}
                  className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#00984F] bg-white/90 hover:bg-[#00984F] text-[#00984F] hover:text-white px-7 py-3 text-[14.5px] font-semibold shadow-[0_6px_20px_rgba(0,152,79,0.08)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{copy.loadMore}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

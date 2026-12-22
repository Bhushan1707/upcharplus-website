import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HEALTH_ARTICLES,
  HEALTH_AWARENESS_COPY_BY_LANG,
  HEALTH_TOPIC_CARDS,
  type HealthCategoryId,
  type HealthSortOption,
  type HealthTopicGroupId,
} from '../../config/healthAwarenessData';
import { useLanguage } from '../../context/LanguageContext';
import {
  filterArticles,
  getCategoryLabel,
  getFeaturedArticles,
  getRecommendedArticles,
  paginateArticles,
  resolveCategoryFromSearch,
  sortArticles,
} from '../../utils/healthAwarenessUtils';
import {
  HEALTH_AWARENESS_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
} from '../../utils/routing';
import { scrollToSection } from '../../utils/smoothScroll';
import { HealthAwarenessHero } from './HealthAwarenessHero';
import { FeaturedArticlesSection } from './FeaturedArticlesSection';
import { LatestHealthArticles } from './LatestHealthArticles';
import { HealthAwarenessTopics } from './HealthAwarenessTopics';
import { PreventiveHealthScreening } from './PreventiveHealthScreening';
import { EverydayHealthTips } from './EverydayHealthTips';
import { HealthUpdatesCTA } from './HealthUpdatesCTA';

interface HealthAwarenessPageProps {
  onNavigateHome: () => void;
  onSelectArticle: (slug: string) => void;
  onNavigate: (href: string, id: string) => void;
}

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

export const HealthAwarenessPage: React.FC<HealthAwarenessPageProps> = ({
  onNavigateHome,
  onSelectArticle,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const copy = HEALTH_AWARENESS_COPY_BY_LANG[language] ?? HEALTH_AWARENESS_COPY_BY_LANG.en;

  const [activeCategory, setActiveCategory] = useState<HealthCategoryId>(() =>
    typeof window !== 'undefined' ? resolveCategoryFromSearch(window.location.search) : 'all'
  );
  const [activeTopicGroup, setActiveTopicGroup] = useState<
    Exclude<HealthTopicGroupId, 'patient-education'> | null
  >(null);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [sortOption, setSortOption] = useState<HealthSortOption>('latest');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  // Sync URL ?category= changes on browser back/forward
  useEffect(() => {
    const syncFromUrl = () => {
      setActiveCategory(resolveCategoryFromSearch(window.location.search));
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Debounced search query (~220ms) for smooth client-side filtering
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 220);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  // Reset pagination whenever filters or sort change
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [activeCategory, activeTopicGroup, debouncedQuery, sortOption]);

  const handleSelectTopicGroup = useCallback(
    (topicId: HealthTopicGroupId) => {
      if (topicId === 'patient-education') {
        onNavigate(PATIENT_INFO_ROUTE_PATH, 'patient-information');
        return;
      }

      setActiveCategory('all');
      setActiveTopicGroup(topicId);

      if (typeof window !== 'undefined' && window.location.search) {
        window.history.replaceState(window.history.state, '', HEALTH_AWARENESS_ROUTE_PATH);
      }

      scrollToSection('#latest-health-articles');
    },
    [onNavigate]
  );

  const handleResetFilters = useCallback(() => {
    setActiveCategory('all');
    setActiveTopicGroup(null);
    setSearchInput('');
    setDebouncedQuery('');
    setSortOption('latest');
    setVisibleCount(INITIAL_VISIBLE_COUNT);

    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(window.history.state, '', HEALTH_AWARENESS_ROUTE_PATH);
    }
  }, []);

  const handleExploreMoreArticles = useCallback(() => {
    handleResetFilters();
    setVisibleCount(HEALTH_ARTICLES.length);
    scrollToSection('#latest-health-articles');
  }, [handleResetFilters]);

  const featuredArticles = useMemo(() => getFeaturedArticles(HEALTH_ARTICLES), []);
  const recommendedArticles = useMemo(() => getRecommendedArticles(HEALTH_ARTICLES, 3), []);

  const filteredAndSortedArticles = useMemo(() => {
    const filtered = filterArticles(HEALTH_ARTICLES, {
      categoryId: activeCategory,
      topicGroupId: activeTopicGroup,
      query: debouncedQuery,
      language,
    });
    return sortArticles(filtered, sortOption, language);
  }, [activeCategory, activeTopicGroup, debouncedQuery, sortOption, language]);

  const pagination = useMemo(
    () => paginateArticles(filteredAndSortedArticles, visibleCount),
    [filteredAndSortedArticles, visibleCount]
  );

  const activeFilterLabel = useMemo(() => {
    const parts: string[] = [];
    if (activeCategory !== 'all') {
      parts.push(getCategoryLabel(activeCategory, language));
    }
    if (activeTopicGroup) {
      const topicCard = HEALTH_TOPIC_CARDS.find((card) => card.id === activeTopicGroup);
      if (topicCard) {
        parts.push(topicCard.titles[language] ?? topicCard.titles.en);
      }
    }
    if (debouncedQuery) {
      parts.push(`“${debouncedQuery}”`);
    }
    return parts.length > 0 ? parts.join(' · ') : null;
  }, [activeCategory, activeTopicGroup, debouncedQuery, language]);

  const hasActiveFilter =
    activeCategory !== 'all' || activeTopicGroup !== null || debouncedQuery.length > 0;

  return (
    <div className="relative bg-gradient-to-b from-[#FFFFFF] via-[#F4FBF8] to-[#E9F6F0]">
      {/* Sections 02 & 03: Breadcrumb & Health Awareness Hero */}
      <HealthAwarenessHero
        breadcrumb={copy.breadcrumb}
        content={copy.hero}
        onNavigateHome={onNavigateHome}
      />

      {/* Sections 05 & 06: Featured Article Carousel (72%) + Search & Recommended Sidebar (28%) */}
      <FeaturedArticlesSection
        featuredArticles={featuredArticles}
        recommendedArticles={recommendedArticles}
        language={language}
        featuredCopy={copy.featured}
        sidebarCopy={copy.sidebar}
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        onClearSearch={() => {
          setSearchInput('');
          setDebouncedQuery('');
        }}
        onSelectArticle={onSelectArticle}
      />

      {/* Section 07: Latest Health Articles Grid + Sort + Load More */}
      <LatestHealthArticles
        articles={pagination.items}
        totalFilteredCount={filteredAndSortedArticles.length}
        hasMore={pagination.hasMore}
        sortOption={sortOption}
        hasActiveFilter={hasActiveFilter}
        activeFilterLabel={activeFilterLabel}
        language={language}
        copy={copy.latest}
        minReadSuffix={copy.featured.minReadSuffix}
        onSortChange={setSortOption}
        onLoadMore={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
        onResetFilters={handleResetFilters}
        onSelectArticle={onSelectArticle}
      />

      {/* Section 08: Explore Health Awareness Topics (4 Glass Cards) */}
      <HealthAwarenessTopics
        activeTopicGroup={activeTopicGroup}
        language={language}
        copy={copy.topics}
        onSelectTopicGroup={handleSelectTopicGroup}
        onViewAllTopics={() => {
          handleResetFilters();
          scrollToSection('#latest-health-articles');
        }}
      />

      {/* Section 09: Preventive Health & Screening Banner */}
      <PreventiveHealthScreening
        language={language}
        copy={copy.preventive}
        onExplorePackages={() => onNavigate(PACKAGES_ROUTE_PATH, 'health-packages')}
      />

      {/* Section 10: Everyday Health Tips Strip */}
      <EverydayHealthTips
        language={language}
        copy={copy.tips}
        onSelectArticle={onSelectArticle}
      />

      {/* Section 11: Get Health Updates CTA Banner */}
      <HealthUpdatesCTA
        copy={copy.updatesCta}
        onExploreArticles={handleExploreMoreArticles}
      />
    </div>
  );
};

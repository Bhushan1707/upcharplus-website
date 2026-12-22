import type { SiteLanguage } from '../context/LanguageContext';
import {
  HEALTH_ARTICLES,
  HEALTH_CATEGORIES,
  type ArticleTranslation,
  type HealthArticle,
  type HealthCategory,
  type HealthCategoryId,
  type HealthSortOption,
  type HealthTopicGroupId,
} from '../config/healthAwarenessData';

export interface ArticleFilterOptions {
  categoryId?: HealthCategoryId;
  topicGroupId?: Exclude<HealthTopicGroupId, 'patient-education'> | null;
  query?: string;
  language?: SiteLanguage;
}

export function getArticleTranslation(
  article: HealthArticle,
  language: SiteLanguage = 'en'
): ArticleTranslation {
  return article.translations[language] ?? article.translations.en;
}

export function getCategoryLabel(
  categoryId: HealthCategoryId,
  language: SiteLanguage = 'en',
  useShortLabel = false
): string {
  const category = HEALTH_CATEGORIES.find((cat) => cat.id === categoryId);
  if (!category) return '';
  if (useShortLabel) {
    return category.shortLabels[language] ?? category.shortLabels.en;
  }
  return category.labels[language] ?? category.labels.en;
}

export function getArticleBySlug(
  slug: string,
  articles: HealthArticle[] = HEALTH_ARTICLES
): HealthArticle | null {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  return articles.find((article) => article.slug.toLowerCase() === normalized) ?? null;
}

export function filterArticles(
  articles: HealthArticle[],
  options: ArticleFilterOptions
): HealthArticle[] {
  const { categoryId = 'all', topicGroupId = null, query = '', language = 'en' } = options;
  const trimmedQuery = query.trim().toLowerCase();

  return articles.filter((article) => {
    if (categoryId !== 'all' && article.categoryId !== categoryId) {
      return false;
    }

    if (topicGroupId && !article.topicGroupIds.includes(topicGroupId)) {
      return false;
    }

    if (!trimmedQuery) {
      return true;
    }

    const localized = getArticleTranslation(article, language);
    const english = article.translations.en;
    const categoryLabelEn = getCategoryLabel(article.categoryId, 'en').toLowerCase();
    const categoryLabelLang = getCategoryLabel(article.categoryId, language).toLowerCase();

    const searchableFields = [
      localized.title,
      localized.summary,
      english.title,
      english.summary,
      categoryLabelEn,
      categoryLabelLang,
      ...article.tags,
      ...localized.keyTakeaways,
      ...localized.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.bulletPoints ?? []),
      ]),
    ];

    return searchableFields.some((field) => field.toLowerCase().includes(trimmedQuery));
  });
}

export function sortArticles(
  articles: HealthArticle[],
  sortOption: HealthSortOption,
  language: SiteLanguage = 'en'
): HealthArticle[] {
  const copy = [...articles];

  if (sortOption === 'title-asc') {
    return copy.sort((a, b) =>
      getArticleTranslation(a, language).title.localeCompare(
        getArticleTranslation(b, language).title,
        language === 'en' ? 'en' : undefined,
        { sensitivity: 'base' }
      )
    );
  }

  if (sortOption === 'oldest') {
    return copy.sort((a, b) => {
      if (a.publishedAt && b.publishedAt) {
        return a.publishedAt.localeCompare(b.publishedAt);
      }
      return b.displayOrder - a.displayOrder;
    });
  }

  // 'latest' (default): published dates descending when verified, otherwise curated displayOrder ascending
  return copy.sort((a, b) => {
    if (a.publishedAt && b.publishedAt) {
      return b.publishedAt.localeCompare(a.publishedAt);
    }
    return a.displayOrder - b.displayOrder;
  });
}

export function paginateArticles(
  articles: HealthArticle[],
  visibleCount: number
): {
  items: HealthArticle[];
  hasMore: boolean;
  remainingCount: number;
} {
  const safeCount = Math.max(0, visibleCount);
  const items = articles.slice(0, safeCount);
  const remainingCount = Math.max(0, articles.length - items.length);
  return {
    items,
    hasMore: remainingCount > 0,
    remainingCount,
  };
}

export function getFeaturedArticles(articles: HealthArticle[] = HEALTH_ARTICLES): HealthArticle[] {
  return [...articles]
    .filter((article) => article.isFeatured)
    .sort((a, b) => (a.featuredOrder ?? a.displayOrder) - (b.featuredOrder ?? b.displayOrder));
}

export function getRecommendedArticles(
  articles: HealthArticle[] = HEALTH_ARTICLES,
  limit = 3
): HealthArticle[] {
  return [...articles]
    .filter((article) => article.isRecommended)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, Math.max(1, limit));
}

export function getRelatedArticles(
  currentArticle: HealthArticle,
  articles: HealthArticle[] = HEALTH_ARTICLES,
  limit = 3
): HealthArticle[] {
  const candidates = articles.filter((item) => item.slug !== currentArticle.slug);

  const scored = candidates.map((candidate) => {
    let score = 0;
    if (candidate.categoryId === currentArticle.categoryId) score += 5;
    const sharedGroups = candidate.topicGroupIds.filter((g) =>
      currentArticle.topicGroupIds.includes(g)
    ).length;
    score += sharedGroups * 2;
    const sharedTags = candidate.tags.filter((t) => currentArticle.tags.includes(t)).length;
    score += sharedTags;
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.candidate.displayOrder - b.candidate.displayOrder)
    .slice(0, Math.max(1, limit))
    .map((entry) => entry.candidate);
}

export function estimateReadingTimeMinutes(textBlocks: string[]): number {
  const totalWords = textBlocks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(totalWords / 180));
}

export function resolveCategoryFromSearch(
  search: string,
  categories: HealthCategory[] = HEALTH_CATEGORIES
): HealthCategoryId {
  if (!search) return 'all';
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const raw = params.get('category')?.trim().toLowerCase();
  if (!raw) return 'all';
  const matched = categories.find(
    (category) => category.id.toLowerCase() === raw || category.slug.toLowerCase() === raw
  );
  return matched ? matched.id : 'all';
}

export function isArticleIndexable(article: HealthArticle): boolean {
  return article.status === 'published' && article.medicallyReviewed && !article.isSamplePreview;
}

export function buildHealthAwarenessBreadcrumbJsonLd(
  origin: string,
  article?: HealthArticle | null
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '') || 'https://upcharplus.com';
  const itemListElement: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${cleanOrigin}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Health Awareness',
      item: `${cleanOrigin}/health-awareness`,
    },
  ];

  if (article) {
    itemListElement.push({
      '@type': 'ListItem',
      position: 3,
      name: article.translations.en.title,
      item: `${cleanOrigin}/health-awareness/${article.slug}`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

/**
 * Emits Schema.org Article structured data ONLY for published, clinically reviewed articles.
 * Never fabricates publication dates, authors, or medical reviewers.
 */
export function buildArticleJsonLd(
  article: HealthArticle,
  origin: string
): Record<string, unknown> | null {
  if (!isArticleIndexable(article)) {
    return null;
  }

  const cleanOrigin = origin.replace(/\/+$/, '') || 'https://upcharplus.com';
  const payload: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.translations.en.title,
    description: article.translations.en.summary,
    mainEntityOfPage: `${cleanOrigin}/health-awareness/${article.slug}`,
    publisher: {
      '@type': 'MedicalClinic',
      name: 'Upchar PLUS Polyclinic & Diagnostic Centre',
    },
  };

  if (article.publishedAt) {
    payload.datePublished = article.publishedAt;
  }
  if (article.updatedAt) {
    payload.dateModified = article.updatedAt;
  }
  if (article.authorName) {
    payload.author = { '@type': 'Person', name: article.authorName };
  }
  if (article.reviewerName) {
    payload.reviewedBy = { '@type': 'Person', name: article.reviewerName };
  }

  return payload;
}

const HOMEPAGE_ARTICLE_TO_SLUG: Record<string, string> = {
  'blood-pressure': 'understanding-blood-pressure-and-heart-health',
  'healthy-eating': 'a-balanced-diet-for-better-health',
  'regular-checkups': 'why-regular-health-checkups-matter',
  'daily-glucose-habits': 'understanding-diabetes-and-everyday-care',
  'respiratory-wellness': 'take-care-of-your-lungs',
};

export function mapHomepageArticleToAwarenessSlug(homepageArticleId: string): string {
  return (
    HOMEPAGE_ARTICLE_TO_SLUG[homepageArticleId] ?? 'a-balanced-diet-for-better-health'
  );
}

export function isValidNewsletterEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

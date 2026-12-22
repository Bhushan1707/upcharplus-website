import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EVERYDAY_HEALTH_TIPS,
  HEALTH_ARTICLES,
  HEALTH_AWARENESS_COPY_BY_LANG,
  HEALTH_CATEGORIES,
  HEALTH_TOPIC_CARDS,
  PREVENTIVE_SCREENING_AREAS,
  type HealthArticle,
} from '../config/healthAwarenessData';
import {
  buildArticleJsonLd,
  buildHealthAwarenessBreadcrumbJsonLd,
  estimateReadingTimeMinutes,
  filterArticles,
  getArticleBySlug,
  getFeaturedArticles,
  getRecommendedArticles,
  getRelatedArticles,
  isArticleIndexable,
  isValidNewsletterEmail,
  mapHomepageArticleToAwarenessSlug,
  paginateArticles,
  resolveCategoryFromSearch,
  sortArticles,
} from './healthAwarenessUtils';

test('defines all 12 required category items (All Articles + 11 official topics)', () => {
  assert.equal(HEALTH_CATEGORIES.length, 12);
  assert.equal(HEALTH_CATEGORIES[0].id, 'all');
  assert.equal(HEALTH_CATEGORIES[0].labels.en, 'All Articles');

  const expectedTopicLabels = [
    'Diabetes Prevention & Management',
    'Hypertension Awareness',
    'Heart Health',
    'Healthy Nutrition',
    'Weight Management',
    'Thyroid Health',
    'Kidney Health',
    'Liver Health',
    'Respiratory Health',
    'Regular Health Check-ups',
    'Healthy Lifestyle & Physical Activity',
  ];

  const actualTopicLabels = HEALTH_CATEGORIES.slice(1).map((c) => c.labels.en);
  assert.deepEqual(actualTopicLabels, expectedTopicLabels);
});

test('covers every single official topic with at least one CMS-ready educational article', () => {
  const topicIds = HEALTH_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id);
  for (const topicId of topicIds) {
    const matches = filterArticles(HEALTH_ARTICLES, { categoryId: topicId });
    assert.ok(matches.length >= 1, `Expected at least one article for category "${topicId}"`);
  }
});

test('enforces medical governance: sample articles remain draft, unreviewed, and never fabricate dates or doctors', () => {
  for (const article of HEALTH_ARTICLES) {
    assert.equal(article.status, 'draft');
    assert.equal(article.medicallyReviewed, false);
    assert.equal(article.isSamplePreview, true);
    assert.equal(article.publishedAt, undefined);
    assert.equal(article.updatedAt, undefined);
    assert.equal(article.authorName, undefined);
    assert.equal(article.reviewerName, undefined);
    assert.equal(isArticleIndexable(article), false);
    assert.equal(buildArticleJsonLd(article, 'https://upcharplus.com'), null);
  }
});

test('emits Article JSON-LD strictly for published, medically reviewed articles without fabricating missing fields', () => {
  const publishedSample: HealthArticle = {
    ...HEALTH_ARTICLES[0],
    status: 'published',
    medicallyReviewed: true,
    isSamplePreview: false,
    publishedAt: '2026-12-01',
    authorName: 'Upchar PLUS Medical Team',
  };

  assert.equal(isArticleIndexable(publishedSample), true);
  const jsonLd = buildArticleJsonLd(publishedSample, 'https://upcharplus.com');
  assert.ok(jsonLd);
  assert.equal(jsonLd['@type'], 'Article');
  assert.equal(jsonLd.datePublished, '2026-12-01');
  assert.equal(jsonLd.reviewedBy, undefined);
});

test('filters articles by category, topic group, and multilingual search query', () => {
  const heartOnly = filterArticles(HEALTH_ARTICLES, { categoryId: 'heart-health' });
  assert.equal(heartOnly.length, 1);
  assert.equal(heartOnly[0].slug, 'keep-your-heart-healthy');

  const thyroidSearch = filterArticles(HEALTH_ARTICLES, { query: 'butterfly-shaped', language: 'en' });
  assert.equal(thyroidSearch.length, 1);
  assert.equal(thyroidSearch[0].categoryId, 'thyroid-health');

  const broaderThyroidSearch = filterArticles(HEALTH_ARTICLES, { query: 'thyroid', language: 'en' });
  assert.ok(broaderThyroidSearch.some((a) => a.categoryId === 'thyroid-health'));

  const marathiSearch = filterArticles(HEALTH_ARTICLES, { query: 'फुफ्फुस', language: 'mr' });
  assert.ok(marathiSearch.some((a) => a.categoryId === 'respiratory-health'));

  const preventiveGroup = filterArticles(HEALTH_ARTICLES, { topicGroupId: 'preventive-care' });
  assert.ok(preventiveGroup.length >= 6);

  const emptySearch = filterArticles(HEALTH_ARTICLES, { query: 'zzzznotfound' });
  assert.equal(emptySearch.length, 0);
});

test('sorts articles deterministically by latest, oldest, and Title A–Z', () => {
  const latest = sortArticles(HEALTH_ARTICLES, 'latest', 'en');
  const oldest = sortArticles(HEALTH_ARTICLES, 'oldest', 'en');
  assert.equal(latest[0].id, oldest[oldest.length - 1].id);
  assert.equal(latest[latest.length - 1].id, oldest[0].id);

  const alphabetical = sortArticles(HEALTH_ARTICLES, 'title-asc', 'en');
  for (let i = 1; i < alphabetical.length; i += 1) {
    assert.ok(
      alphabetical[i - 1].translations.en.title.localeCompare(
        alphabetical[i].translations.en.title,
        'en',
        { sensitivity: 'base' }
      ) <= 0
    );
  }
});

test('paginates initial 6 articles and exposes remaining count for Load More', () => {
  const page1 = paginateArticles(HEALTH_ARTICLES, 6);
  assert.equal(page1.items.length, 6);
  assert.equal(page1.hasMore, true);
  assert.equal(page1.remainingCount, HEALTH_ARTICLES.length - 6);

  const all = paginateArticles(HEALTH_ARTICLES, 20);
  assert.equal(all.items.length, HEALTH_ARTICLES.length);
  assert.equal(all.hasMore, false);
  assert.equal(all.remainingCount, 0);
});

test('provides featured carousel articles with Balanced Diet first and distinct Latest Row 1 articles', () => {
  const featured = getFeaturedArticles();
  assert.ok(featured.length >= 3);
  assert.equal(featured[0].slug, 'a-balanced-diet-for-better-health');

  const latestTopThree = sortArticles(HEALTH_ARTICLES, 'latest', 'en')
    .slice(0, 3)
    .map((a) => a.slug);
  assert.deepEqual(latestTopThree, [
    'keep-your-heart-healthy',
    'understanding-diabetes-and-everyday-care',
    'take-care-of-your-lungs',
  ]);

  const recommended = getRecommendedArticles(HEALTH_ARTICLES, 3);
  assert.equal(recommended.length, 3);
});

test('resolves related articles excluding the current article and resolves deep-link category params', () => {
  const current = getArticleBySlug('a-balanced-diet-for-better-health');
  assert.ok(current);

  const related = getRelatedArticles(current, HEALTH_ARTICLES, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((item) => item.slug !== current.slug));

  assert.equal(resolveCategoryFromSearch('?category=diabetes'), 'diabetes');
  assert.equal(resolveCategoryFromSearch('?category=heart-health'), 'heart-health');
  assert.equal(resolveCategoryFromSearch('?category=unknown-slug'), 'all');
  assert.equal(resolveCategoryFromSearch(''), 'all');
});

test('builds BreadcrumbList JSON-LD and maps every homepage article to a valid Health Awareness slug', () => {
  const listCrumb = buildHealthAwarenessBreadcrumbJsonLd('https://upcharplus.com');
  assert.equal(listCrumb['@type'], 'BreadcrumbList');
  assert.equal((listCrumb.itemListElement as unknown[]).length, 2);

  const article = HEALTH_ARTICLES[0];
  const detailCrumb = buildHealthAwarenessBreadcrumbJsonLd('https://upcharplus.com', article);
  assert.equal((detailCrumb.itemListElement as unknown[]).length, 3);

  for (const homeId of [
    'blood-pressure',
    'healthy-eating',
    'regular-checkups',
    'daily-glucose-habits',
    'respiratory-wellness',
  ]) {
    const mappedSlug = mapHomepageArticleToAwarenessSlug(homeId);
    assert.ok(getArticleBySlug(mappedSlug), `Missing Health Awareness article for homepage ID ${homeId}`);
  }
});

test('provides complete EN, MR, HI translations, 4 topic cards, 5 screening areas, and 6 everyday tips', () => {
  assert.equal(HEALTH_TOPIC_CARDS.length, 4);
  assert.equal(PREVENTIVE_SCREENING_AREAS.length, 5);
  assert.equal(EVERYDAY_HEALTH_TIPS.length, 6);

  for (const tip of EVERYDAY_HEALTH_TIPS) {
    assert.ok(getArticleBySlug(tip.targetArticleSlug), `Tip ${tip.id} links to missing article`);
  }

  for (const lang of ['en', 'mr', 'hi'] as const) {
    const copy = HEALTH_AWARENESS_COPY_BY_LANG[lang];
    assert.ok(copy.hero.headingNavy.length > 0);
    assert.ok(copy.detail.disclaimerText.length > 20);
    // Tips heading must never claim "Expert Health Tips"
    assert.ok(!/expert/i.test(copy.tips.heading));
    for (const article of HEALTH_ARTICLES) {
      assert.ok(article.translations[lang].title.length > 0);
      assert.ok(article.translations[lang].summary.length > 0);
      assert.ok(article.translations[lang].sections.length >= 1);
    }
  }

  assert.equal(estimateReadingTimeMinutes(['word '.repeat(350)]), 2);
  assert.equal(isValidNewsletterEmail('patient@example.com'), true);
  assert.equal(isValidNewsletterEmail('invalid-email'), false);
});

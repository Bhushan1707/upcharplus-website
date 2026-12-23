import React, { useMemo } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  Info,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import {
  HEALTH_ARTICLES,
  HEALTH_AWARENESS_COPY_BY_LANG,
} from '../../config/healthAwarenessData';
import { useLanguage } from '../../context/LanguageContext';
import {
  getArticleBySlug,
  getArticleTranslation,
  getCategoryLabel,
  getRelatedArticles,
} from '../../utils/healthAwarenessUtils';
import {
  HEALTH_AWARENESS_ROUTE_PATH,
  HOME_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  getHealthArticlePath,
} from '../../utils/routing';
import { ServiceLinks } from '../seo/ServiceLinks';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface HealthArticleDetailPageProps {
  slug: string;
  onNavigateHome: () => void;
  onBackToAwareness: () => void;
  onSelectArticle: (slug: string) => void;
  onExplorePackages: () => void;
  onNavigate: (href: string, id: string) => void;
}

const RELATED_SERVICES_HEADING = {
  en: 'Related services',
  mr: 'संबंधित सेवा',
  hi: 'संबंधित सेवाएँ',
};

const RELATED_SERVICE_SLUGS: Record<string, string[]> = {
  diabetes: ['diabetes-care', 'pathology-lab'],
  hypertension: ['hypertension', 'ecg'],
  'heart-health': ['ecg', '2d-echocardiography', 'hypertension'],
  'respiratory-health': ['pulmonary-function-test', 'x-ray'],
  'thyroid-health': ['general-medicine', 'pathology-lab'],
  'kidney-health': ['pathology-lab', 'ultrasonography'],
  'liver-health': ['pathology-lab', 'ultrasonography'],
};

export const HealthArticleDetailPage: React.FC<HealthArticleDetailPageProps> = ({
  slug,
  onNavigateHome,
  onBackToAwareness,
  onSelectArticle,
  onExplorePackages,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const copy = HEALTH_AWARENESS_COPY_BY_LANG[language] ?? HEALTH_AWARENESS_COPY_BY_LANG.en;

  const article = useMemo(() => getArticleBySlug(slug, HEALTH_ARTICLES), [slug]);
  const relatedArticles = useMemo(
    () => (article ? getRelatedArticles(article, HEALTH_ARTICLES, 3) : []),
    [article]
  );

  if (!article) {
    return (
      <section className="py-20 bg-gradient-to-b from-[#FFFFFF] to-[#EDF8F3]">
        <div className="upchar-container max-w-[920px]">
          <div className="health-glass-panel p-10 text-center">
            <h1 className="text-[26px] font-extrabold text-[#102B50]">
              {copy.latest.emptyTitle}
            </h1>
            <button
              type="button"
              onClick={onBackToAwareness}
              className="mt-6 btn-primary-green px-6 py-3 text-[14.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{copy.detail.backToAwareness}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const localized = getArticleTranslation(article, language);
  const categoryLabel = getCategoryLabel(article.categoryId, language);

  return (
    <article className="relative bg-gradient-to-b from-[#FFFFFF] via-[#F4FBF8] to-[#E9F6F0] pb-16 sm:pb-20">
      {/* Top Breadcrumb & Article Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF8] to-[#E6F6EF] pt-5 pb-10 sm:pb-12 border-b border-[#DCEEE5]">
        <div className="upchar-container max-w-[1120px] relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#536477]"
          >
            <a
              href={HOME_ROUTE_PATH}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-1.5 text-[#536477] hover:text-[#00984F] transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
              <span>{copy.breadcrumb.home}</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#7B92A0]" aria-hidden="true" />
            <span className="text-[#536477]">{copy.breadcrumb.patientGuide}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#7B92A0]" aria-hidden="true" />
            <a
              href={HEALTH_AWARENESS_ROUTE_PATH}
              onClick={(e) => {
                e.preventDefault();
                onBackToAwareness();
              }}
              className="text-[#536477] hover:text-[#00984F] transition-colors"
            >
              {copy.breadcrumb.current}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-[#00984F] line-clamp-1">
              {localized.title}
            </span>
          </nav>

          {/* Back link */}
          <button
            type="button"
            onClick={onBackToAwareness}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#008C4B] hover:text-[#006F3B] transition-colors cursor-pointer mb-5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{copy.detail.backToAwareness}</span>
          </button>

          {/* Unboxed Metadata Line (Category · Reading time · Optional verified dates only) */}
          <div className="flex flex-wrap items-center gap-2.5 text-[13.5px]">
            <span className="font-bold text-[#00984F]">{categoryLabel}</span>
            <span aria-hidden="true" className="text-[#9AB5AE]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#536477] font-medium">
              <Clock className="w-3.5 h-3.5 text-[#00984F]" aria-hidden="true" />
              <span>
                {article.readingTimeMinutes} {copy.detail.readingTimeLabel}
              </span>
            </span>
            {article.publishedAt && (
              <>
                <span aria-hidden="true" className="text-[#9AB5AE]">
                  ·
                </span>
                <span className="text-[#536477]">
                  {copy.detail.publishedLabel}: {article.publishedAt}
                </span>
              </>
            )}
            {article.updatedAt && (
              <>
                <span aria-hidden="true" className="text-[#9AB5AE]">
                  ·
                </span>
                <span className="text-[#536477]">
                  {copy.detail.updatedLabel}: {article.updatedAt}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#102B50] [text-wrap:balance]">
            {localized.title}
          </h1>

          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.68] text-[#536477] max-w-[780px]">
            {localized.summary}
          </p>

          {/* Verified Author / Reviewer Slots — rendered strictly when verified & populated */}
          {(article.authorName || article.reviewerName) && (
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#536477]">
              {article.authorName && (
                <span>
                  <strong className="text-[#102B50] font-semibold">
                    {copy.detail.authorLabel}:
                  </strong>{' '}
                  {article.authorName}
                </span>
              )}
              {article.reviewerName && (
                <span>
                  <strong className="text-[#102B50] font-semibold">
                    {copy.detail.reviewerLabel}:
                  </strong>{' '}
                  {article.reviewerName}
                </span>
              )}
            </div>
          )}

          {/* Non-intrusive Governance Notice for Draft / Unreviewed Development Preview */}
          {(article.status !== 'published' || !article.medicallyReviewed) && (
            <div
              role="note"
              data-testid="article-preview-notice"
              className="mt-6 rounded-2xl bg-white/85 border border-[#CFE6DB] px-4 py-3 flex items-start gap-3 text-[13.5px] text-[#455B6A] max-w-[820px]"
            >
              <Info className="w-4.5 h-4.5 text-[#008C4B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-[1.55]">
                <strong className="font-semibold text-[#102B50]">
                  {copy.detail.previewBannerTitle}:
                </strong>{' '}
                {copy.detail.previewBannerBody}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Main Article Body + Sidebar */}
      <div className="upchar-container max-w-[1120px] pt-8 sm:pt-10">
        {/* Featured Cover Photo */}
        <RevealOnScroll y={18}>
          <div className="overflow-hidden rounded-[26px] border border-white/95 bg-[#E6F6EF] shadow-[0_18px_46px_rgba(16,43,80,0.08)] aspect-[16/9] max-h-[480px] w-full">
            <img
              {...getResponsiveImageProps(article.featuredImage)}
              src={article.featuredImage}
              alt={localized.imageAlt}
              referrerPolicy="no-referrer"
              style={{ objectPosition: article.imagePosition ?? 'center center' }}
              className="w-full h-full object-cover"
            />
          </div>
        </RevealOnScroll>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Takeaways Glass Panel */}
            <div className="health-glass-panel p-6 sm:p-7">
              <h2 className="text-[20px] font-extrabold text-[#102B50]">
                {copy.detail.keyTakeawaysHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {localized.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#3F5362]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#00984F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Body Sections */}
            <div className="health-glass-panel p-6 sm:p-8 lg:p-9 space-y-7">
              {localized.sections.map((section, idx) => (
                <section key={idx} className="space-y-3.5">
                  <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#102B50] leading-snug">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#3F5362]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="pt-1 space-y-2.5 pl-1">
                      {section.bulletPoints.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#425766]"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#00984F] shrink-0 mt-2.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* When to Consult a Doctor */}
              <div className="pt-6 border-t border-[#DCEEE5]">
                <div className="flex items-center gap-2.5">
                  <Stethoscope className="w-5 h-5 text-[#00984F]" aria-hidden="true" />
                  <h2 className="text-[20px] font-extrabold text-[#102B50]">
                    {copy.detail.whenToSeekCareHeading}
                  </h2>
                </div>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#425766]">
                  {localized.whenToSeekCare}
                </p>
              </div>
            </div>

            {/* Mandatory Medical Disclaimer */}
            <div
              role="note"
              data-testid="article-medical-disclaimer"
              className="rounded-[22px] bg-[#F3FAF6] border border-[#CFE6DB] p-6 sm:p-7 flex items-start gap-4"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-[#D4ECE0] text-[#008C4B] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[16px] font-bold text-[#102B50]">
                  {copy.detail.disclaimerTitle}
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-[#4C6170]">
                  {copy.detail.disclaimerText}
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Supportive Actions Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="health-glass-panel p-6">
              <div className="flex items-center gap-2.5 text-[#00984F]">
                <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-[12.5px] font-bold tracking-[0.08em] uppercase">
                  UPCHAR PLUS, Nashik
                </span>
              </div>
              <h2 className="mt-3 text-[20px] font-extrabold text-[#102B50] leading-snug">
                {copy.preventive.heading}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#536477]">
                {copy.preventive.description}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={PACKAGES_ROUTE_PATH}
                  onClick={(e) => {
                    e.preventDefault();
                    onExplorePackages();
                  }}
                  className="btn-secondary-outline w-full px-5 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span>{copy.detail.explorePackagesCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToAwareness}
              className="w-full rounded-2xl bg-white/85 border border-[#D4EADF] hover:border-[#00984F] px-5 py-3.5 text-[14px] font-semibold text-[#102B50] hover:text-[#008647] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#00984F]" aria-hidden="true" />
              <span>{copy.detail.backToAwareness}</span>
            </button>
          </aside>
        </div>

        <ServiceLinks
          heading={RELATED_SERVICES_HEADING[language]}
          slugs={RELATED_SERVICE_SLUGS[article.categoryId] ?? ['general-medicine', 'pathology-lab']}
          onNavigate={onNavigate}
          className="mt-14"
        />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-health-articles-heading"
            className="mt-14 sm:mt-16 pt-10 border-t border-[#D8ECE2]"
          >
            <div className="mb-7">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[3px] rounded-full bg-[#00984F]" aria-hidden="true" />
                <h2
                  id="related-health-articles-heading"
                  className="text-[24px] sm:text-[28px] font-extrabold text-[#102B50]"
                >
                  {copy.detail.relatedHeading}
                </h2>
              </div>
              <p className="mt-1.5 text-[14.5px] text-[#536477]">{copy.detail.relatedSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => {
                const relCopy = getArticleTranslation(related, language);
                const relCategory = getCategoryLabel(related.categoryId, language, true);
                return (
                  <article
                    key={related.id}
                    className="health-glass-card group flex flex-col overflow-hidden"
                  >
                    <a
                      href={getHealthArticlePath(related.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(related.slug);
                      }}
                      className="block aspect-[16/10] overflow-hidden bg-[#E6F6EF]"
                    >
                      <img
                        {...getResponsiveImageProps(related.featuredImage)}
                        src={related.featuredImage}
                        alt={relCopy.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </a>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-[12px]">
                        <span className="font-semibold text-[#00984F] truncate">{relCategory}</span>
                        <span aria-hidden="true" className="text-[#9AB5AE]">
                          ·
                        </span>
                        <span className="text-[#5F7382] shrink-0">
                          {related.readingTimeMinutes} {copy.detail.readingTimeLabel}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[17.5px] font-extrabold text-[#102B50] group-hover:text-[#008647] leading-snug transition-colors">
                        <a
                          href={getHealthArticlePath(related.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(related.slug);
                          }}
                        >
                          {relCopy.title}
                        </a>
                      </h3>
                      <p className="mt-2 text-[13.5px] text-[#536477] line-clamp-2 flex-1">
                        {relCopy.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

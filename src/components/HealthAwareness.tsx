import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { type HealthArticleItem } from '../config/siteContent';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import { HEALTH_AWARENESS_ROUTE_PATH } from '../utils/routing';
import {
  AnimatedHeading,
  RevealOnScroll,
  StaggerContainer,
} from './motion/MotionPrimitives';
import { ArticleCard } from './ArticleCard';
import { mapHomepageArticleToAwarenessSlug } from '../utils/healthAwarenessUtils';
import { getHealthArticlePath } from '../utils/routing';

interface HealthAwarenessProps {
  onReadArticle: (article: HealthArticleItem) => void;
  onExploreAll?: () => void;
}

export const HealthAwareness: React.FC<HealthAwarenessProps> = ({
  onReadArticle,
  onExploreAll,
}) => {
  const { language } = useLanguage();
  const content = HOME_CONTENT_BY_LANG[language].healthAwareness;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(3);

  return (
    <section
      id="health-awareness"
      className="relative py-16 lg:py-20 lg:min-h-[min(calc(100svh-74px),860px)] lg:flex lg:items-center bg-gradient-to-b from-[#EFF9F4] via-[#F7FCFA] to-[#E9F6F0] overflow-x-clip"
    >
      <div className="upchar-container relative z-10 w-full">
        {/* Heading Row with Thin Vertical Divider */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-9">
          <div className="shrink-0">
            <AnimatedHeading
              as="h2"
              className="text-[30px] sm:text-[36px] lg:text-[38px] font-extrabold leading-[1.15] text-[#09254A]"
              lines={[
                {
                  text: content.headingPrefix,
                  accent: content.headingHighlight,
                  accentClassName:
                    'text-[#009747] italic border-b-[3px] border-[#009747]/70 pb-0.5',
                },
              ]}
            />
          </div>

          <div
            className="hidden md:block w-[1.5px] h-11 bg-[#C8DFD6] shrink-0"
            aria-hidden="true"
          />

          <RevealOnScroll y={16} delay={0.08} className="flex-1">
            <p className="text-[14.5px] md:text-[15px] leading-[1.55] text-[#4B616F] max-w-[420px]">
              {content.subtitle}
            </p>
          </RevealOnScroll>

          {onExploreAll && (
            <div className="md:ml-auto shrink-0">
              <a
                href={HEALTH_AWARENESS_ROUTE_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  onExploreAll();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#BFE4D4] bg-white/90 hover:bg-[#009747] hover:border-[#009747] text-[#008C4B] hover:text-white px-5 py-2.5 text-[13.5px] font-semibold shadow-sm transition-colors whitespace-nowrap"
              >
                <span>{content.exploreAllLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Responsive Article Carousel (4 Full-screen, 3 Desktop, 2 Tablet, 1 Mobile) */}
        <div className={`relative ${snapCount > 1 ? 'lg:px-10' : ''}`}>
          {snapCount > 1 && (
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous health articles"
              className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-[#D4E8DF] text-[#008C53] shadow-sm items-center justify-center hover:bg-[#009747] hover:text-white hover:border-[#009747] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <StaggerContainer y={30} stagger={0.11}>
            <Swiper
              onSwiper={(instance) => {
                swiperRef.current = instance;
                setSnapCount(Math.max(instance.snapGrid.length, 1));
              }}
              onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
              onSnapGridLengthChange={(instance) =>
                setSnapCount(Math.max(instance.snapGrid.length, 1))
              }
              onResize={(instance) => setSnapCount(Math.max(instance.snapGrid.length, 1))}
              spaceBetween={22}
              speed={700}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
                1536: { slidesPerView: 4, spaceBetween: 24 },
              }}
              className="!pb-2 !pt-1"
            >
              {content.articles.map((article) => (
                <SwiperSlide key={article.id} className="!h-auto">
                  <ArticleCard
                    article={article}
                    href={getHealthArticlePath(mapHomepageArticleToAwarenessSlug(article.id))}
                    onReadMore={onReadArticle}
                    readMoreLabel={content.readMoreLabel}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </StaggerContainer>

          {snapCount > 1 && (
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next health articles"
              className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-[#D4E8DF] text-[#008C53] shadow-sm items-center justify-center hover:bg-[#009747] hover:text-white hover:border-[#009747] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Pagination Dots */}
        {snapCount > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous article slide"
              className="lg:hidden w-8 h-8 rounded-full bg-white border border-[#D4E8DF] text-[#008C53] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center" role="tablist" aria-label="Health article slides">
              {Array.from({ length: Math.min(3, snapCount) }).map((_, dotIdx) => {
                const targetIdx = Math.min(dotIdx, content.articles.length - 1);
                const isActive = activeIndex === targetIdx || (dotIdx === 0 && activeIndex === 0);
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View health articles group ${dotIdx + 1}`}
                    onClick={() => swiperRef.current?.slideTo(targetIdx)}
                    className="group/dot grid h-6 w-6 place-items-center cursor-pointer"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-250 ${
                        isActive ? 'bg-[#009747]' : 'bg-[#C4DBD2] group-hover/dot:bg-[#8CCAA9]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next article slide"
              className="lg:hidden w-8 h-8 rounded-full bg-white border border-[#D4E8DF] text-[#008C53] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

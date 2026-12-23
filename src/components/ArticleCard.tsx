import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { HealthArticleItem } from '../config/siteContent';
import { ArticleIllustration } from './MedicalVisuals';

interface ArticleCardProps {
  article: HealthArticleItem;
  href: string;
  onReadMore: (article: HealthArticleItem) => void;
  readMoreLabel?: string;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  href,
  onReadMore,
  readMoreLabel = 'Read More',
}) => {
  return (
    <article
      data-stagger-item
      className="upchar-card group rounded-[18px] overflow-hidden bg-white flex flex-col h-full"
    >
      <div className="h-[175px] sm:h-[188px] lg:h-[208px] overflow-hidden bg-[#EEF7F4]">
        <ArticleIllustration
          type={article.visualType}
          alt={article.title}
          className="upchar-card-img"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-[17px] font-extrabold text-[#09254A] leading-[1.3]">
          {article.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-[#536876] flex-1">
          {article.excerpt}
        </p>

        <div className="mt-4 pt-1">
          <a
            href={href}
            onClick={(event) => {
              event.preventDefault();
              onReadMore(article);
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#009747] hover:text-[#007336] transition-colors cursor-pointer"
          >
            <span>
              {readMoreLabel}
              <span className="sr-only">: {article.title}</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </article>
  );
};

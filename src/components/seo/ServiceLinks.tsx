import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getServicePage, getServicePagePath } from '../../seo/servicePages';

interface ServiceLinksProps {
  heading: string;
  slugs: string[];
  onNavigate: (href: string, id: string) => void;
  className?: string;
}

/** Links to service pages, named in the visitor's language. */
export const ServiceLinks: React.FC<ServiceLinksProps> = ({ heading, slugs, onNavigate, className = '' }) => {
  const { language } = useLanguage();

  return (
    <div className={className}>
      <h2 className="font-heading text-[22px] font-bold leading-tight text-[#09254A] sm:text-[25px]">
        {heading}
      </h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {slugs.map((slug) => {
          const page = getServicePage(slug);
          if (!page) return null;
          const href = getServicePagePath(slug);
          return (
            <li key={slug}>
              <a
                href={href}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(href, '');
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-[#B9E1CE] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#09254A] transition-colors hover:border-[#009747] hover:text-[#007A3D]"
              >
                <span>{page.names[language]}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#008543] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (href: string, id: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#526B7A]">
      {items.map((item, index) => (
        <li key={item.label} className="flex items-center gap-1.5">
          {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#8CA3B0]" aria-hidden="true" />}
          {item.href ? (
            <a
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.href!, '');
              }}
              className="transition-colors hover:text-[#008543]"
            >
              {item.label}
            </a>
          ) : (
            <span aria-current="page" className="font-semibold text-[#09254A]">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

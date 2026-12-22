import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItemData } from '../config/siteContent';

interface FAQItemProps {
  item: FaqItemData;
  isOpen: boolean;
  onToggle: () => void;
}

export const FAQItem: React.FC<FAQItemProps> = ({ item, isOpen, onToggle }) => {
  const panelId = `faq-panel-${item.id}`;
  const triggerId = `faq-trigger-${item.id}`;

  return (
    <div
      data-stagger-item
      className={`border-b border-[#E5F0EC] last:border-b-0 transition-colors duration-250 ${
        isOpen ? 'bg-[#EBF8F2]/80' : 'bg-white hover:bg-[#F7FCFA]'
      }`}
    >
      <h3 className="m-0">
        <button
          id={triggerId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full px-5 sm:px-6 py-4 lg:py-[18px] text-left flex items-center justify-between gap-4 cursor-pointer"
        >
          <span className="text-[14.5px] sm:text-[15px] font-bold text-[#09254A] leading-snug">
            {item.question}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#09254A] shrink-0 transition-transform duration-250 ${
              isOpen ? 'rotate-180 text-[#009747]' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        data-open={isOpen ? 'true' : 'false'}
        className="accordion-panel"
      >
        <div className="accordion-panel-inner">
          <div className="px-5 sm:px-6 pb-4 pt-0 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#49606D]">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
};

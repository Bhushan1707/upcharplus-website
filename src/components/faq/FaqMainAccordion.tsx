import React from 'react';
import { Check, ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import type { FaqCategory, FaqLocaleContent } from '../../config/faqData';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { FaqQuestionBubblesVisual } from './FaqIcons';

interface FaqMainAccordionProps {
  sectionCopy: FaqLocaleContent['mainFaqSection'];
  activeCategory: FaqCategory;
  openQuestionId: string | null;
  onToggleQuestion: (questionId: string) => void;
}

export const FaqMainAccordion: React.FC<FaqMainAccordionProps> = ({
  sectionCopy,
  activeCategory,
  openQuestionId,
  onToggleQuestion,
}) => {
  return (
    <section
      id="faq-main-section"
      aria-labelledby="faq-main-heading"
      className="relative py-8 lg:py-12 bg-[#F4FBF8]"
    >
      <div className="upchar-container">
        <RevealOnScroll className="rounded-[28px] bg-white/84 backdrop-blur-md border border-[#D8EFE5] shadow-[0_22px_56px_rgba(16,43,80,0.065)] p-6 sm:p-8 lg:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,30%)_minmax(0,70%)] gap-8 lg:gap-11 items-start">
            {/* LEFT COLUMN — 30% Desktop */}
            <div className="lg:sticky lg:top-28 flex flex-col">
              <span className="text-[13px] font-bold tracking-[0.06em] text-[#079B50]">
                {sectionCopy.eyebrow}
              </span>

              <h2
                id="faq-main-heading"
                className="mt-2 font-heading text-[clamp(1.9rem,2.8vw,2.55rem)] font-bold leading-[1.13] tracking-[-0.025em] text-[#102B50]"
              >
                <span className="block">{sectionCopy.headingLine1}</span>
                <span className="block">{sectionCopy.headingLine2}</span>
                <span className="block text-[#079B50]">{sectionCopy.headingHighlight}</span>
              </h2>

              <p className="mt-4 text-[14.5px] lg:text-[15px] leading-[1.65] text-[#536477] max-w-[290px]">
                {sectionCopy.description}
              </p>

              {/* Quiet unboxed active topic metadata */}
              <div
                data-testid="faq-active-topic-label"
                className="mt-5 pt-4 border-t border-[#E0F2EA] flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#102B50]"
              >
                <span className="text-[#079B50]">{activeCategory.title}</span>
                <span aria-hidden="true" className="text-[#9AB5C2]">
                  ·
                </span>
                <span className="text-[#536477] font-medium tabular-nums">
                  {activeCategory.questions.length} {sectionCopy.questionsCountSuffix}
                </span>
              </div>

              {/* Branded Speech Bubble Question-Mark Illustration */}
              <div className="mt-7 hidden sm:block">
                <FaqQuestionBubblesVisual className="w-[210px] lg:w-[232px] h-auto" />
              </div>
            </div>

            {/* RIGHT COLUMN — 70% Desktop Accordion List */}
            <div
              data-testid="faq-accordion-list"
              className="space-y-3.5"
              aria-live="polite"
            >
              {activeCategory.questions.map((item) => {
                const isOpen = openQuestionId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <article
                    key={item.id}
                    className={`rounded-[16px] border transition-[background-color,border-color,box-shadow] duration-250 overflow-hidden ${
                      isOpen
                        ? 'bg-[#ECF9F3] border-[#96D8BA] shadow-[0_10px_24px_rgba(7,155,80,0.08)]'
                        : 'bg-white/95 border-[#DCEFE6] shadow-[0_4px_14px_rgba(16,43,80,0.03)] hover:border-[#A9DFC6] hover:bg-white'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => onToggleQuestion(item.id)}
                        className="w-full px-5 sm:px-6 py-4.5 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#079B50]"
                      >
                        <span
                          className={`font-heading text-[15.5px] sm:text-[16.5px] font-bold leading-[1.38] transition-colors ${
                            isOpen ? 'text-[#006B52]' : 'text-[#102B50]'
                          }`}
                        >
                          {item.question}
                        </span>

                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-[background-color,transform] duration-250 ${
                            isOpen
                              ? 'bg-[#079B50] text-white rotate-180'
                              : 'bg-[#EFFAF4] text-[#079B50]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="w-4.5 h-4.5 stroke-[2.3]" />
                        </span>
                      </button>
                    </h3>

                    {/* Smooth Height Transition Wrapper */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#435869] border-t border-[#D2ECE0]/80">
                          <div className="pt-3.5 space-y-2.5">
                            {item.answerParagraphs.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}

                            {item.bulletItems && item.bulletItems.length > 0 && (
                              <ul className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {item.bulletItems.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2.5 text-[14.25px] text-[#2F495B]"
                                  >
                                    <span className="w-4.5 h-4.5 rounded-full bg-white border border-[#BFE6D4] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                                      <Check className="w-2.5 h-2.5 stroke-[2.7]" aria-hidden="true" />
                                    </span>
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {item.closingNote && (
                              <p className="pt-1 text-[14px] font-medium text-[#006B52]">
                                {item.closingNote}
                              </p>
                            )}

                            {item.mapLink && (
                              <div className="pt-2">
                                <a
                                  href={item.mapLink.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B7E2CE] hover:border-[#079B50] text-[#006B52] hover:text-[#079B50] px-4 py-2 text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(16,43,80,0.05)] transition-colors"
                                >
                                  <MapPin className="w-4 h-4 text-[#079B50]" aria-hidden="true" />
                                  <span>{item.mapLink.label}</span>
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

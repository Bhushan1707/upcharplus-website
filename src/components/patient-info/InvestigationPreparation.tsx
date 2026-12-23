import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Info, Printer } from 'lucide-react';
import {
  type InvestigationCategory,
  type PatientInfoLocaleContent,
} from '../../config/patientInformationData';
import {
  buildPrintableInvestigationSummary,
  getCategoryPreparationLines,
  getInvestigationById,
  getVisibleInvestigations,
} from '../../utils/patientInfoUtils';
import { RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { InvestigationIcon } from './PatientInfoIcons';
import { getResponsiveImageProps } from '../MedicalVisuals';

interface InvestigationPreparationProps {
  content: PatientInfoLocaleContent['investigationsSection'];
}

export const InvestigationPreparation: React.FC<InvestigationPreparationProps> = ({ content }) => {
  const investigations = useMemo(
    () => getVisibleInvestigations(content.items),
    [content.items]
  );

  const [activeId, setActiveId] = useState<string>(investigations[0]?.id ?? 'blood-tests');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [categoriesOpen, setCategoriesOpen] = useState<boolean>(false);
  const [panelTransitioning, setPanelTransitioning] = useState<boolean>(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const transitionTimerRef = useRef<number | null>(null);

  const activeInvestigation = useMemo(
    () => getInvestigationById(investigations, activeId) ?? investigations[0],
    [investigations, activeId]
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleSelectTab = (nextId: string) => {
    if (nextId === activeId) return;
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    setPanelTransitioning(true);
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveId(nextId);
      setSelectedCategoryId(null);
      setCategoriesOpen(false);
      setPanelTransitioning(false);
    }, 150);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % investigations.length;
      handleSelectTab(investigations[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + investigations.length) % investigations.length;
      handleSelectTab(investigations[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleSelectTab(investigations[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = investigations.length - 1;
      handleSelectTab(investigations[last].id);
      tabRefs.current[last]?.focus();
    }
  };

  if (!activeInvestigation) return null;

  const selectedCategory: InvestigationCategory | null =
    activeInvestigation.categories?.find((c) => c.id === selectedCategoryId) ?? null;

  const printableSummary = buildPrintableInvestigationSummary({
    clinicName: 'UPCHAR PLUS',
    clinicSubtitle: content.printClinicSubtitle,
    investigation: activeInvestigation,
    selectedCategory,
    unapprovedFallback: content.unapprovedCategoryFallback,
    footerNote: content.printPreparedForNote,
  });

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  return (
    <section
      id="investigation-preparation"
      className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24 bg-gradient-to-b from-transparent via-[#F0FAF5]/70 to-transparent"
    >
      <div className="upchar-container max-w-[1520px]">
        {/* Section Heading */}
        <RevealOnScroll y={20}>
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 w-[3.5px] h-7 rounded-full bg-[#00984F] shrink-0"
            />
            <div>
              <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.2] text-[#102B50]">
                {content.heading}
              </h2>
              <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#536477] max-w-[660px]">
                {content.subtitle}
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Six Horizontal Investigation Tabs (scrollable on tablet/mobile) */}
        <StaggerContainer stagger={0.06} y={16} className="mt-8 overflow-x-auto no-scrollbar pb-1">
          <div
            role="tablist"
            aria-label={content.heading}
            className="flex items-center gap-3 min-w-max lg:min-w-0 lg:grid lg:grid-cols-6"
          >
            {investigations.map((item, idx) => {
              const isSelected = item.id === activeInvestigation.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  data-stagger-item
                  type="button"
                  role="tab"
                  id={`investigation-tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`investigation-panel-${item.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectTab(item.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[54px] px-4 py-3 rounded-[16px] text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00984F] ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#009C51] to-[#008647] text-white border border-transparent shadow-[0_10px_24px_rgba(0,152,79,0.24)]'
                      : 'bg-white/85 text-[#102B50] border border-[#D8ECE2] hover:bg-[#F1FAF6] hover:border-[#A7DFC3] shadow-[0_4px_14px_rgba(16,43,80,0.035)]'
                  }`}
                >
                  <InvestigationIcon
                    name={item.icon}
                    className={`w-[19px] h-[19px] shrink-0 ${
                      isSelected ? 'text-white' : 'text-[#00984F]'
                    }`}
                  />
                  <span>{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </StaggerContainer>

        {/* Single Large Coherent Glass Content Panel */}
        <div
          role="tabpanel"
          id={`investigation-panel-${activeInvestigation.id}`}
          aria-labelledby={`investigation-tab-${activeInvestigation.id}`}
          className="mt-6 patient-glass-panel p-5 sm:p-7 lg:p-8 xl:p-9"
        >
          <div
            className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              panelTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}
          >
            {/* Three-column Desktop Split: 28% Photo | 30% Icon + Title + Desc | 42% Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
              {/* LEFT COLUMN (28% -> ~3.5 cols, use col-span-4 on lg / xl) */}
              <div className="lg:col-span-4 xl:col-span-3">
                <div className="overflow-hidden rounded-[20px] border border-white/90 bg-[#EAF7F1] shadow-[0_10px_26px_rgba(16,43,80,0.06)] aspect-[16/10] lg:aspect-[4/3]">
                  <img
                    {...getResponsiveImageProps(activeInvestigation.image)}
                    src={activeInvestigation.image}
                    alt={activeInvestigation.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* MIDDLE COLUMN (30% -> 4 cols) */}
              <div className="lg:col-span-4 xl:col-span-4 flex flex-col">
                <div className="flex items-start gap-3.5">
                  <span className="w-11 h-11 rounded-[14px] bg-[#E8F8F0] border border-[#CDECD9] text-[#00984F] flex items-center justify-center shrink-0">
                    <InvestigationIcon name={activeInvestigation.icon} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[20px] sm:text-[21px] font-bold leading-snug text-[#102B50]">
                      {activeInvestigation.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#536477]">
                      {activeInvestigation.description}
                    </p>
                  </div>
                </div>

                {/* Unobtrusive Print Instructions Action */}
                <div className="mt-5 pt-4 border-t border-[#E3F2EA] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#008647] hover:text-[#006837] px-3 py-1.5 rounded-lg hover:bg-[#EAF8F1] transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{content.printLabel}</span>
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN (42% -> 5 cols on xl, 4 cols on lg) */}
              <div className="lg:col-span-4 xl:col-span-5 lg:border-l lg:border-[#E2F1EA] lg:pl-7">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#008477] mb-3.5">
                  {content.checklistLabel}
                </p>
                <ul className="space-y-3">
                  {activeInvestigation.instructions.map((instruction, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#354B5E]"
                    >
                      <CheckCircle2
                        className="w-[18px] h-[18px] text-[#00984F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Expandable Investigation Categories Selector (for USG, Blood Tests, X-ray) */}
            {activeInvestigation.categories && activeInvestigation.categories.length > 0 && (
              <div className="mt-7 pt-5 border-t border-[#E1F1E9]">
                <button
                  type="button"
                  aria-expanded={categoriesOpen}
                  aria-controls={`investigation-categories-${activeInvestigation.id}`}
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-3 text-left py-1.5 px-2 rounded-xl hover:bg-[#EFFAF4] transition-colors cursor-pointer"
                >
                  <div>
                    <span className="text-[14.5px] font-semibold text-[#102B50]">
                      {activeInvestigation.categoriesHeading}
                    </span>
                    <span className="ml-2 text-[13px] text-[#647885] hidden sm:inline">
                      · {content.expandCategoryHint}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#00984F] shrink-0 transition-transform duration-200 ${
                      categoriesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  id={`investigation-categories-${activeInvestigation.id}`}
                  className="accordion-panel"
                  data-open={categoriesOpen ? 'true' : 'false'}
                >
                  <div className="accordion-panel-inner">
                    <div className="pt-3.5 flex flex-wrap gap-2">
                      {activeInvestigation.categories.map((cat) => {
                        const isCatSelected = selectedCategoryId === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              setSelectedCategoryId((prev) => (prev === cat.id ? null : cat.id))
                            }
                            aria-pressed={isCatSelected}
                            className={`px-3.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer border ${
                              isCatSelected
                                ? 'bg-[#00984F] text-white border-[#00984F]'
                                : 'bg-white/90 text-[#102B50] border-[#D5ECE1] hover:border-[#8FD7B4] hover:bg-[#F2FBF7]'
                            }`}
                          >
                            {cat.title}
                          </button>
                        );
                      })}
                    </div>

                    {selectedCategory && (
                      <div className="mt-4 rounded-xl bg-white/90 border border-[#D5ECE1] p-4">
                        <p className="text-[14px] font-semibold text-[#102B50]">
                          {selectedCategory.title}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {getCategoryPreparationLines(
                            selectedCategory,
                            content.unapprovedCategoryFallback
                          ).map((line, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[13.5px] leading-[1.6] text-[#455B69]"
                            >
                              <Info
                                className="w-4 h-4 text-[#008477] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Full-Width Light Mint Important Note Strip */}
            <div className="mt-7 rounded-[16px] bg-[#E8F8F0]/90 border border-[#CCEAD9] px-4 sm:px-5 py-3.5 flex items-start gap-3">
              <Info
                className="w-[18px] h-[18px] text-[#008647] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#284356]">
                <strong className="font-semibold text-[#102B50]">
                  {content.importantLabel}
                </strong>{' '}
                {activeInvestigation.importantNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Print-Only Isolated Sheet (prints strictly the selected investigation instructions) */}
      <div className="patient-print-sheet hidden" aria-hidden="true">
        <div className="border-b-2 border-[#00984F] pb-3 mb-4">
          <p className="text-[18px] font-bold text-[#102B50]">{printableSummary.clinicName}</p>
          <p className="text-[12px] text-[#536477]">{printableSummary.clinicSubtitle}</p>
        </div>
        <h2 className="text-[20px] font-bold text-[#102B50] mb-2">
          {printableSummary.investigationTitle}
        </h2>
        <p className="text-[13.5px] text-[#405463] mb-4">{printableSummary.description}</p>
        <h3 className="text-[14px] font-bold text-[#102B50] mb-2">{content.checklistLabel}</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] text-[#284356] mb-4">
          {printableSummary.instructions.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
        {printableSummary.selectedCategoryTitle && printableSummary.selectedCategoryGuidance && (
          <div className="border border-[#CBEAD9] rounded-lg p-3 mb-4">
            <p className="text-[13.5px] font-semibold text-[#102B50] mb-1">
              {printableSummary.selectedCategoryTitle}
            </p>
            {printableSummary.selectedCategoryGuidance.map((line, i) => (
              <p key={i} className="text-[13px] text-[#354B5E]">
                {line}
              </p>
            ))}
          </div>
        )}
        <div className="bg-[#F2FBF7] border border-[#CBEAD9] rounded-lg p-3 mb-4">
          <p className="text-[13px] text-[#102B50]">
            <strong>{content.importantLabel}</strong> {printableSummary.importantNote}
          </p>
        </div>
        <p className="text-[11.5px] text-[#677982]">{printableSummary.footerNote}</p>
      </div>
    </section>
  );
};

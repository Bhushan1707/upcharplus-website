import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ClipboardList,
  FlaskConical,
  Info,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import type { OfficialHealthPackage } from '../../config/healthPackagesData';
import {
  PACKAGE_DETAILS_MODAL_COPY_BY_LANG,
  getLocalizedPackageFieldValue,
  getLocalizedPackageInvestigationCountLabel,
  type PackageDetailTabId,
} from '../../config/healthPackagesByLang';
import { HEALTH_PACKAGES_IMAGES } from '../../config/healthPackagesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { FocusAreaCardIcon, PackageCardIcon } from './PackagesIcons';

export type { PackageDetailTabId };

const PACKAGE_TAB_IDS: PackageDetailTabId[] = [
  'overview',
  'focus-areas',
  'investigations',
  'preparation',
  'faqs',
];

interface PackageDetailsModalProps {
  selectedPackage: OfficialHealthPackage | null;
  onClose: () => void;
}

export const PackageDetailsModal: React.FC<PackageDetailsModalProps> = ({
  selectedPackage,
  onClose,
}) => {
  const { language } = useLanguage();
  const modalCopy = PACKAGE_DETAILS_MODAL_COPY_BY_LANG[language];
  const [activeTab, setActiveTab] = useState<PackageDetailTabId>('overview');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const contentPanelRef = useRef<HTMLDivElement | null>(null);
  const headingId = useId();
  const packageId = selectedPackage?.id;
  const initialFaqId = selectedPackage?.faqs[0]?.id ?? null;

  // Reset tab and default open FAQ whenever a different package opens
  useEffect(() => {
    if (!packageId) return;
    setActiveTab('overview');
    setOpenFaqId(initialFaqId);
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [packageId, initialFaqId]);

  // Reset scroll of tab panel when switching tabs
  useEffect(() => {
    if (contentPanelRef.current) {
      contentPanelRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!packageId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [packageId, onClose]);

  if (!selectedPackage) return null;

  const hasCategorizedInvestigations = selectedPackage.investigationCategories.length > 0;
  const hasFlatInvestigations = selectedPackage.includedInvestigations.length > 0;
  const hasFinalizedInvestigations = hasCategorizedInvestigations || hasFlatInvestigations;

  const infoRows: Array<{ label: string; value: string }> = [
    {
      label: modalCopy.infoLabels.price,
      value: getLocalizedPackageFieldValue(selectedPackage.price, language),
    },
    {
      label: modalCopy.infoLabels.investigations,
      value: getLocalizedPackageInvestigationCountLabel(selectedPackage, language),
    },
    {
      label: modalCopy.infoLabels.availability,
      value: getLocalizedPackageFieldValue(selectedPackage.availability, language),
    },
    { label: modalCopy.infoLabels.preparation, value: selectedPackage.preparationStatus },
    { label: modalCopy.infoLabels.appointment, value: selectedPackage.appointmentInfo },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      data-testid="package-details-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 lg:p-7 bg-[#09254A]/55 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[1160px] max-h-[92vh] rounded-[26px] bg-gradient-to-br from-white via-[#F8FDFA] to-[#EDF9F3] border border-white/95 shadow-[0_32px_90px_rgba(9,37,74,0.28)] overflow-hidden flex flex-col">
        {/* Top Floating Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={modalCopy.closeAriaLabel}
          className="absolute right-4 top-3.5 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E9F8F2] text-[#102C50] hover:text-[#079B50] border border-[#CFE6DC] shadow-[0_6px_18px_rgba(16,44,80,0.12)] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[2.1]" />
        </button>

        {/* Responsive 38% / 62% Desktop Split; Vertically Scrollable on Mobile/Tablet */}
        <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
          {/* LEFT COLUMN — 38% Desktop */}
          <aside className="lg:w-[38%] shrink-0 bg-gradient-to-b from-[#F2FAF6] via-[#ECF8F2] to-[#E6F5EE] border-b lg:border-b-0 lg:border-r border-[#D6ECE2] p-5 sm:p-6 lg:px-6 lg:py-5 lg:overflow-y-auto">
            {/* Package Photograph */}
            <div className="relative h-[185px] sm:h-[200px] lg:h-[170px] rounded-[18px] overflow-hidden border-2 border-white shadow-[0_12px_28px_rgba(16,44,80,0.09)] bg-[#DFF2E9]">
              <ClinicImage
                src={HEALTH_PACKAGES_IMAGES[selectedPackage.imageKey]}
                alt={selectedPackage.imageAlt}
                className="w-full h-full object-cover"
                objectPosition={selectedPackage.imagePosition}
                eager
              />
            </div>

            {/* Category + Title + Short Description */}
            <div className="mt-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-white/90 border border-[#CBEAD9] flex items-center justify-center shrink-0">
                  <PackageCardIcon
                    icon={selectedPackage.icon}
                    className="w-4 h-4 text-[#079B50] stroke-[1.9]"
                  />
                </span>
                <p
                  data-testid="modal-package-category"
                  className="text-[12.5px] font-semibold tracking-[0.04em] text-[#159B91]"
                >
                  {selectedPackage.category}
                </p>
              </div>

              <h2
                id={headingId}
                data-testid="modal-package-title"
                className="mt-2 font-heading text-[22px] sm:text-[24px] font-bold leading-[1.2] tracking-[-0.024em] text-[#102C50]"
              >
                {selectedPackage.title}
              </h2>

              <p className="mt-1.5 text-[13.75px] leading-[1.58] text-[#425B69]">
                {selectedPackage.shortDescription}
              </p>
            </div>

            {/* Package Highlights */}
            <div className="mt-4 pt-3.5 border-t border-[#D3E9DF]">
              <h3 className="text-[11.5px] font-semibold tracking-[0.11em] uppercase text-[#079B50]">
                {modalCopy.packageHighlightsHeading}
              </h3>
              <ul className="mt-2.5 space-y-2">
                {selectedPackage.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[13px] text-[#2F4A5C]">
                    <span className="w-4.5 h-4.5 rounded-full bg-white border border-[#C6E8D7] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[2.6]" aria-hidden="true" />
                    </span>
                    <span className="leading-[1.46]">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Price & Package Information */}
            <div className="mt-4 rounded-[18px] bg-white/88 backdrop-blur-md border border-[#CFE8DC] p-3.5 shadow-[0_6px_18px_rgba(16,44,80,0.04)]">
              <h3 className="text-[11.5px] font-semibold tracking-[0.11em] uppercase text-[#102C50] mb-2.5">
                {modalCopy.packageInfoHeading}
              </h3>
              <dl className="divide-y divide-[#E4F2EB] text-[12.5px]">
                {infoRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-1.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <dt className="text-[#56707E] font-medium shrink-0">{row.label}</dt>
                    <dd className="text-right font-semibold text-[#102C50] leading-[1.38]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* RIGHT COLUMN — 62% Desktop */}
          <div className="lg:w-[62%] flex flex-col min-h-0 flex-1 bg-white/75">
            {/* 5-Tab Bar */}
            <div className="shrink-0 border-b border-[#DCEEE6] bg-white/92 backdrop-blur-md pl-5 sm:pl-7 pr-5 sm:pr-7 lg:pr-20 pt-3.5 pb-0">
              <div
                role="tablist"
                aria-label={modalCopy.tablistAriaLabel}
                className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar -mb-px"
              >
                {PACKAGE_TAB_IDS.map((tabId) => {
                  const isActive = activeTab === tabId;
                  return (
                    <button
                      key={tabId}
                      type="button"
                      role="tab"
                      id={`pkg-tab-${tabId}`}
                      aria-selected={isActive}
                      aria-controls={`pkg-panel-${tabId}`}
                      onClick={() => setActiveTab(tabId)}
                      className={`relative px-2.5 sm:px-3.5 py-3 text-[13px] sm:text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#079B50]'
                          : 'text-[#526B7A] hover:text-[#102C50]'
                      }`}
                    >
                      <span>{modalCopy.tabs[tabId]}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute left-2 right-2 bottom-0 h-[2.5px] rounded-full bg-[#079B50] transition-opacity duration-200 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Panel Body */}
            <div
              ref={contentPanelRef}
              id={`pkg-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`pkg-tab-${activeTab}`}
              className="flex-1 lg:overflow-y-auto px-5 sm:px-7 py-6 space-y-6"
            >
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-[19px] font-semibold text-[#102C50]">
                      {modalCopy.overviewHeading}
                    </h3>
                    <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-[#3E5665]">
                      {selectedPackage.fullDescription.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  {/* Key Objectives */}
                  <div className="rounded-[20px] bg-gradient-to-br from-[#F7FCF9] to-[#EDF9F3] border border-[#D4ECE1] p-5 sm:p-6">
                    <h4 className="font-heading text-[16.5px] font-semibold text-[#102C50]">
                      {modalCopy.keyObjectivesHeading}
                    </h4>
                    <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedPackage.keyObjectives.map((objective) => (
                        <li
                          key={objective}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.58] text-[#354E5D]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#E3F6EC] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          </span>
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Who May Consider This Package? */}
                  <div className="rounded-[20px] bg-white border border-[#DCEEE6] p-5 sm:p-6 shadow-[0_6px_18px_rgba(16,44,80,0.035)] flex items-start gap-4">
                    <span className="w-11 h-11 rounded-2xl bg-[#E9F8F2] border border-[#CBEAD9] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-[#079B50] stroke-[1.85]" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-heading text-[16.5px] font-semibold text-[#102C50]">
                        {modalCopy.whoMayConsiderHeading}
                      </h4>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#425B69]">
                        {selectedPackage.suitableFor}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: HEALTH FOCUS AREAS */}
              {activeTab === 'focus-areas' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-heading text-[19px] font-semibold text-[#102C50]">
                      {modalCopy.focusAreasHeading}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#4C6473]">
                      {modalCopy.focusAreasSubtitle(selectedPackage.title)}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedPackage.healthFocusAreas.map((area) => (
                      <article
                        key={area.id}
                        className="rounded-[18px] bg-gradient-to-br from-white to-[#EFF9F4] border border-[#D4ECE1] p-5 shadow-[0_6px_18px_rgba(16,44,80,0.04)] flex flex-col"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-xl bg-[#E9F8F2] border border-[#CBEAD9] flex items-center justify-center shrink-0">
                            <FocusAreaCardIcon
                              icon={area.icon}
                              className="w-5 h-5 text-[#079B50] stroke-[1.85]"
                            />
                          </span>
                          <h4 className="font-heading text-[15.5px] font-semibold leading-[1.3] text-[#102C50]">
                            {area.title}
                          </h4>
                        </div>
                        <p className="mt-3 text-[14px] leading-[1.62] text-[#48606E]">
                          {area.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: INCLUDED INVESTIGATIONS */}
              {activeTab === 'investigations' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-heading text-[19px] font-semibold text-[#102C50]">
                      {modalCopy.includedInvestigationsHeading}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#4C6473]">
                      {modalCopy.includedInvestigationsSubtitle(selectedPackage.title)}
                    </p>
                  </div>

                  {hasFinalizedInvestigations ? (
                    <div className="space-y-4">
                      {hasCategorizedInvestigations ? (
                        selectedPackage.investigationCategories.map((group) => (
                          <div
                            key={group.category}
                            className="rounded-[20px] bg-white border border-[#D6ECE2] p-5 shadow-[0_6px_18px_rgba(16,44,80,0.035)]"
                          >
                            <h4 className="font-heading text-[16px] font-semibold text-[#102C50] pb-3 border-b border-[#E5F3EC]">
                              {group.category}
                            </h4>
                            <ul className="mt-3.5 divide-y divide-[#EDF6F1]">
                              {group.investigations.map((item) => (
                                <li
                                  key={item.name}
                                  className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1"
                                >
                                  <div className="flex items-center gap-2">
                                    <Check
                                      className="w-4 h-4 text-[#079B50] shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="font-semibold text-[14.5px] text-[#102C50]">
                                      {item.name}
                                    </span>
                                  </div>
                                  <p className="pl-6 text-[13.5px] leading-[1.58] text-[#48606E]">
                                    {item.explanation}
                                  </p>
                                  {item.preparationRequirement && (
                                    <p className="pl-6 text-[12.5px] font-medium text-[#159B91]">
                                      {modalCopy.preparationPrefix}
                                      {item.preparationRequirement}
                                    </p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))
                      ) : (
                        <div className="rounded-[20px] bg-white border border-[#D6ECE2] p-5">
                          <ul className="space-y-2.5">
                            {selectedPackage.includedInvestigations.map((inv) => (
                              <li
                                key={inv}
                                className="flex items-center gap-2.5 text-[14.5px] text-[#102C50]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#079B50] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{inv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      data-testid="investigations-empty-state"
                      className="rounded-[22px] bg-gradient-to-br from-[#F4FBF8] via-[#FFFFFF] to-[#EAF8F1] border border-[#CDE9DB] p-6 sm:p-8 text-center shadow-[0_10px_28px_rgba(16,44,80,0.045)]"
                    >
                      <span className="w-14 h-14 mx-auto rounded-2xl bg-[#E7F7EF] border border-[#C6E9D7] flex items-center justify-center">
                        <FlaskConical
                          className="w-7 h-7 text-[#079B50] stroke-[1.75]"
                          aria-hidden="true"
                        />
                      </span>
                      <h4 className="mt-4 font-heading text-[18px] font-semibold text-[#102C50]">
                        {selectedPackage.investigationsPendingMessage}
                      </h4>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4A6270] max-w-[520px] mx-auto">
                        {modalCopy.investigationsEmptyStandardNotice}
                      </p>
                      <div className="mt-5 pt-4 border-t border-[#DCEEE6] flex items-center justify-center gap-2 text-[13px] font-medium text-[#159B91]">
                        <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{modalCopy.approvedInvestigationsNote}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PREPARATION */}
              {activeTab === 'preparation' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-heading text-[19px] font-semibold text-[#102C50]">
                      {modalCopy.preparationHeading}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.68] text-[#354E5D]">
                      {selectedPackage.preparationSummary}
                    </p>
                  </div>

                  {/* Clarification that preparation varies per finalized tests */}
                  <div className="rounded-[18px] bg-[#EEF9F4] border border-[#CBEAD9] p-4 sm:p-5 flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-[#079B50] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-[14px] leading-[1.64] text-[#2F4A5C]">
                      {modalCopy.preparationVariesNote}
                    </p>
                  </div>

                  {/* Package-specific guidance steps */}
                  <div className="rounded-[20px] bg-white border border-[#DCEEE6] p-5 sm:p-6">
                    <div className="flex items-center gap-2.5 mb-4">
                      <ClipboardList
                        className="w-5 h-5 text-[#159B91] stroke-[1.85]"
                        aria-hidden="true"
                      />
                      <h4 className="font-heading text-[16px] font-semibold text-[#102C50]">
                        {modalCopy.beforeYourVisitHeading}
                      </h4>
                    </div>
                    <ul className="space-y-3">
                      {selectedPackage.preparationGuidelines.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-[14.5px] leading-[1.62] text-[#3D5564]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#E5F6EE] text-[#079B50] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* TAB 5: FAQs */}
              {activeTab === 'faqs' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-heading text-[19px] font-semibold text-[#102C50]">
                      {modalCopy.faqsHeading}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#4C6473]">
                      {modalCopy.faqsSubtitle(selectedPackage.title)}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {selectedPackage.faqs.map((faq) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className="rounded-[18px] bg-white border border-[#D8EDE3] overflow-hidden shadow-[0_4px_14px_rgba(16,44,80,0.03)]"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5FCF8] transition-colors cursor-pointer"
                          >
                            <span className="font-heading text-[15px] font-semibold text-[#102C50] leading-[1.38]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4.5 h-4.5 text-[#079B50] shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 pt-0.5 text-[14.25px] leading-[1.66] text-[#455E6C] border-t border-[#EDF6F1]">
                              <p className="pt-3">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

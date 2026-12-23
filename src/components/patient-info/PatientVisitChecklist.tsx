import React, { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  PATIENT_INFO_ASSETS,
  type PatientInfoLocaleContent,
} from '../../config/patientInformationData';
import { getChecklistProgress, toggleChecklistItem } from '../../utils/patientInfoUtils';
import { RevealImage, RevealOnScroll, StaggerContainer } from '../motion/MotionPrimitives';
import { ChecklistClipboardGraphic } from './PatientInfoIcons';
import { getResponsiveImageProps } from '../MedicalVisuals';

const CHECKLIST_STORAGE_KEY = 'upcharplus-patient-visit-checklist-v1';

interface PatientVisitChecklistProps {
  content: PatientInfoLocaleContent['checklistSection'];
}

function readStoredChecklist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

const NO_CHECKED_IDS: string[] = [];

export const PatientVisitChecklist: React.FC<PatientVisitChecklistProps> = ({ content }) => {
  const [storedIds, setStoredIds] = useState<string[] | null>(null);

  // Read after mount so the first render matches the prerendered HTML
  useEffect(() => setStoredIds(readStoredChecklist()), []);

  useEffect(() => {
    if (!storedIds) return;
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(storedIds));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [storedIds]);

  const checkedIds = storedIds ?? NO_CHECKED_IDS;
  const validIds = useMemo(() => content.items.map((item) => item.id), [content.items]);
  const progress = useMemo(
    () => getChecklistProgress(checkedIds, validIds, content.progressTemplate),
    [checkedIds, validIds, content.progressTemplate]
  );

  const handleToggle = (id: string) => {
    setStoredIds((prev) => toggleChecklistItem(prev ?? [], id));
  };

  const handleReset = () => {
    setStoredIds([]);
  };

  return (
    <section id="before-your-visit" className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <div className="upchar-container max-w-[1520px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
          {/* Left Column (~55% -> 7 of 12 cols): Translucent Glass Checklist Panel */}
          <div className="lg:col-span-7 flex">
            <div className="patient-glass-panel w-full p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
              <div>
                <RevealOnScroll y={18}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-[3.5px] h-7 rounded-full bg-[#00984F] shrink-0"
                      />
                      <div>
                        <h2 className="text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold leading-[1.2] text-[#102B50]">
                          {content.heading}
                        </h2>
                        <p className="mt-1.5 text-[15px] leading-[1.6] text-[#536477]">
                          {content.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Compact progress readout & reset control */}
                    <div className="flex items-center gap-3 text-[13px] pt-1">
                      <span className="font-semibold text-[#008647] tabular-nums">
                        {progress.label}
                      </span>
                      {progress.checkedCount > 0 && (
                        <>
                          <span aria-hidden="true" className="text-[#B8D4C9]">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1 font-medium text-[#536477] hover:text-[#102B50] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{content.resetLabel}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </RevealOnScroll>

                {/* Checklist rows + subtle mint clipboard graphic on the right side */}
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <StaggerContainer
                    stagger={0.06}
                    y={14}
                    className="flex-1 space-y-2.5"
                  >
                    {content.items.map((item) => {
                      const isChecked = checkedIds.includes(item.id);
                      return (
                        <label
                          key={item.id}
                          data-stagger-item
                          className={`group flex items-center gap-3.5 rounded-xl px-3 py-2.5 cursor-pointer transition-colors duration-200 select-none ${
                            isChecked
                              ? 'bg-[#EAF8F1]/85 text-[#0E5E3A]'
                              : 'hover:bg-[#F3FBF7] text-[#102B50]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggle(item.id)}
                            className="sr-only peer"
                          />
                          <span
                            aria-hidden="true"
                            className={`w-[22px] h-[22px] rounded-[7px] border flex items-center justify-center shrink-0 transition-all duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#00984F] ${
                              isChecked
                                ? 'bg-[#00984F] border-[#00984F] text-white shadow-[0_4px_10px_rgba(0,152,79,0.22)]'
                                : 'bg-white border-[#BFDCD0] group-hover:border-[#00984F]'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.8} />}
                          </span>
                          <span
                            className={`text-[15px] leading-[1.5] transition-colors ${
                              isChecked
                                ? 'line-through decoration-[#00984F]/55 text-[#3B6B56] font-medium'
                                : 'font-normal text-[#253B52]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </StaggerContainer>

                  {/* Subtle mint checklist illustration matching reference */}
                  <div className="hidden sm:flex items-center justify-center shrink-0 pr-1">
                    <ChecklistClipboardGraphic className="w-[126px] h-[144px] opacity-90" />
                  </div>
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-[#E3F2EA] text-[12.5px] text-[#6B7F8C]">
                {content.privacyNote}
              </p>
            </div>
          </div>

          {/* Right Column (~45% -> 5 of 12 cols): Clinical Stethoscope Desk Photograph */}
          <div className="lg:col-span-5 flex">
            <RevealImage
              className="w-full h-full min-h-[280px] sm:min-h-[340px]"
              maskClassName="rounded-[24px] overflow-hidden border border-white/90 bg-[#EAF7F1] shadow-[0_14px_38px_rgba(16,43,80,0.08)] h-full"
            >
              <img
                {...getResponsiveImageProps(PATIENT_INFO_ASSETS.beforeVisitDesk)}
                src={PATIENT_INFO_ASSETS.beforeVisitDesk}
                alt={content.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </RevealImage>
          </div>
        </div>
      </div>
    </section>
  );
};

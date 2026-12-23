import React, { useEffect } from 'react';
import { Check, Info, X } from 'lucide-react';
import type {
  HealthPackage,
  MedicalService,
  ServicesLocaleContent,
} from '../../config/servicesContent';
import { useScrollLock } from '../../utils/useScrollLock';
import { ClinicImage } from '../MedicalVisuals';
import { PackageCardIcon, ServiceCategoryIcon } from './ServiceIcons';

export type ServicesModalItem =
  | { kind: 'service'; item: MedicalService }
  | { kind: 'package'; item: HealthPackage }
  | null;

interface ServiceDetailModalProps {
  modal: ServicesModalItem;
  labels: ServicesLocaleContent['modal'];
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  modal,
  labels,
  onClose,
}) => {
  useScrollLock(modal !== null);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const isService = modal.kind === 'service';
  const statusText = isService
    ? modal.item.status === 'available'
      ? labels.statusLabelAvailable
      : modal.item.status === 'planned'
      ? labels.statusLabelPlanned
      : labels.statusLabelPending
    : labels.statusLabelPlanned;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04242A]/55 backdrop-blur-xs"
      role="dialog"
      data-lenis-prevent
      aria-modal="true"
      aria-labelledby="service-detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[600px] max-h-[90dvh] overflow-y-auto overscroll-contain rounded-[24px] bg-white border border-[#DCEEE5] shadow-[0_28px_70px_rgba(4,59,64,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Photo Header */}
        <div className="relative h-[190px] sm:h-[210px] overflow-hidden bg-[#E7F5EE]">
          <ClinicImage
            src={modal.item.image}
            alt={modal.item.imageAlt}
            objectPosition={modal.item.imagePosition || 'center center'}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeLabel}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 hover:bg-white text-[#09254A] shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-[13px] bg-[#ECF8F2] border border-[#D4EFE2] flex items-center justify-center shrink-0">
              {isService ? (
                <ServiceCategoryIcon icon={modal.item.icon} className="w-5 h-5 text-[#009747]" />
              ) : (
                <PackageCardIcon icon={modal.item.icon} className="w-5 h-5 text-[#009747]" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.04em] text-[#008643]">
                {statusText}
              </p>
              <h3
                id="service-detail-modal-title"
                className="mt-0.5 font-heading text-[21px] sm:text-[23px] font-bold leading-snug text-[#09254A]"
              >
                {modal.item.title}
              </h3>
            </div>
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#425B69]">
            {isService ? modal.item.detailedDescription : modal.item.description}
          </p>

          {isService ? (
            <>
              <div className="mt-5">
                <h4 className="text-[13px] font-bold tracking-[0.04em] uppercase text-[#09254A]">
                  {labels.additionalDetailsHeading}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {modal.item.additionalDetails.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#28455A]"
                    >
                      <span className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#009747] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[2.8]" aria-hidden="true" />
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {modal.item.regulatoryNote && (
                <div className="mt-5 rounded-[14px] bg-[#F3FBF7] border border-[#D4ECE0] p-3.5 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#3F5B68]">
                  <Info className="w-4 h-4 text-[#008477] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{modal.item.regulatoryNote}</p>
                </div>
              )}
            </>
          ) : (
            <div className="mt-5 rounded-[14px] bg-[#F3FBF7] border border-[#D4ECE0] p-4">
              <p className="text-[13px] font-bold text-[#09254A] mb-1">
                {labels.packageNoteHeading}
              </p>
              <p className="text-[13.5px] leading-[1.58] text-[#405967]">
                {modal.item.availabilityNote}
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#E6F1EC] flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#D4E6DD] px-5 py-2.5 text-[13.5px] font-semibold text-[#3C5666] hover:bg-[#F3FAF7] transition-colors cursor-pointer"
            >
              {labels.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

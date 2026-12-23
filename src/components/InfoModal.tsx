import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { HealthArticleItem } from '../config/siteContent';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { useLanguage } from '../context/LanguageContext';
import { useScrollLock } from '../utils/useScrollLock';

export type ModalState =
  | { type: 'article'; article: HealthArticleItem }
  | { type: 'doctors' }
  | { type: 'privacy' }
  | { type: 'terms' }
  | { type: 'disclaimer' }
  | null;

interface InfoModalProps {
  modal: ModalState;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ modal, onClose }) => {
  const { language } = useLanguage();
  const modalCopy = HOME_CONTENT_BY_LANG[language].modal;

  useScrollLock(modal !== null);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      data-lenis-prevent
      aria-modal="true"
      aria-labelledby="upchar-modal-title"
    >
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#071C3D]/55"
      />

      <div className="relative z-10 w-full max-w-[600px] max-h-[86dvh] overflow-y-auto overscroll-contain rounded-[22px] bg-white border border-[#DCEEE7] shadow-2xl p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label={modalCopy.closeLabel}
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-[#F1FAF6] text-[#09254A] hover:bg-[#DCF3E8] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {modal.type === 'article' && (
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#008477] uppercase">
              {modalCopy.articleEyebrowPrefix} · {modal.article.readTime}
            </p>
            <h2
              id="upchar-modal-title"
              className="mt-2 pr-8 text-[24px] font-extrabold text-[#09254A] leading-snug"
            >
              {modal.article.title}
            </h2>

            <div className="mt-4 space-y-3 text-[14.5px] leading-[1.65] text-[#455B69]">
              {modal.article.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-[#F3FAF7] border border-[#DCEEE7] p-4">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#09254A] mb-2.5">
                {modalCopy.keyTakeawaysTitle}
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#405463]">
                {modal.article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#009747] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-[12px] text-[#6B7E8A]">
              {modalCopy.articleDisclaimer}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-outline px-4 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              >
                {modalCopy.closeLabel}
              </button>
            </div>
          </div>
        )}

        {modal.type === 'doctors' && (
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#008477] uppercase">
              {modalCopy.doctorsEyebrow}
            </p>
            <h2
              id="upchar-modal-title"
              className="mt-2 pr-8 text-[24px] font-extrabold text-[#09254A] leading-snug"
            >
              {modalCopy.doctorsTitle}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#455B69]">
              {modalCopy.doctorsP1}
            </p>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#455B69]">
              {modalCopy.doctorsP2}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-outline px-4 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              >
                {modalCopy.closeLabel}
              </button>
            </div>
          </div>
        )}

        {modal.type === 'privacy' && (
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#008477] uppercase">
              {modalCopy.clinicEyebrow}
            </p>
            <h2 id="upchar-modal-title" className="mt-2 pr-8 text-[22px] font-extrabold text-[#09254A]">
              {modalCopy.privacyTitle}
            </h2>
            <div className="mt-3 space-y-3 text-[14px] leading-[1.65] text-[#455B69]">
              {modalCopy.privacyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.type === 'terms' && (
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#008477] uppercase">
              {modalCopy.clinicEyebrow}
            </p>
            <h2 id="upchar-modal-title" className="mt-2 pr-8 text-[22px] font-extrabold text-[#09254A]">
              {modalCopy.termsTitle}
            </h2>
            <div className="mt-3 space-y-3 text-[14px] leading-[1.65] text-[#455B69]">
              {modalCopy.termsParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.type === 'disclaimer' && (
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#008477] uppercase">
              {modalCopy.clinicEyebrow}
            </p>
            <h2 id="upchar-modal-title" className="mt-2 pr-8 text-[22px] font-extrabold text-[#09254A]">
              {modalCopy.disclaimerTitle}
            </h2>
            <div className="mt-3 space-y-3 text-[14px] leading-[1.65] text-[#455B69]">
              {modalCopy.disclaimerParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

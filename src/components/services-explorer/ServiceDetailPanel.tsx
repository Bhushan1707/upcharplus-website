import React from 'react';
import { ArrowRight, CalendarCheck2, Check } from 'lucide-react';
import type { HomeServiceItem } from '../../config/homeServicesData';
import type { HomeServicesSectionCopy } from '../../config/homeServicesByLang';
import { splitServiceTitleLines } from '../../utils/homeServicesUtils';
import { ClinicImage } from '../MedicalVisuals';
import { ServiceHighlightIcon } from './ServiceExplorerIcons';

interface ServiceDetailPanelProps {
  service: HomeServiceItem;
  previousService: HomeServiceItem | null;
  copy: HomeServicesSectionCopy;
  panelRef: React.RefObject<HTMLDivElement | null>;
  infoContainerRef: React.RefObject<HTMLDivElement | null>;
  incomingImageWrapRef: React.RefObject<HTMLDivElement | null>;
  incomingImageInnerRef: React.RefObject<HTMLDivElement | null>;
  sweepBeamRef: React.RefObject<HTMLDivElement | null>;
  onBookAppointment: (serviceValue: string) => void;
  onViewDetails: (route: string) => void;
}

export const ServiceDetailPanel: React.FC<ServiceDetailPanelProps> = ({
  service,
  previousService,
  copy,
  panelRef,
  infoContainerRef,
  incomingImageWrapRef,
  incomingImageInnerRef,
  sweepBeamRef,
  onBookAppointment,
  onViewDetails,
}) => {
  const headingLines = splitServiceTitleLines(service.name);

  return (
    <div
      ref={panelRef}
      id="service-explorer-panel"
      role="tabpanel"
      aria-labelledby="service-explorer-title"
      data-testid="service-detail-panel"
      data-active-service={service.id}
      className="service-glass-panel overflow-hidden p-5 sm:p-6 lg:p-7 xl:p-8 flex flex-col justify-center lg:h-full lg:min-h-[568px]"
    >
      {/* Subtle One-Shot Diagonal Glass Light-Sweep Layer */}
      <div className="service-glass-sweep" aria-hidden="true">
        <div ref={sweepBeamRef} className="service-glass-sweep-beam" />
      </div>

      {/* Subtle luminous top glass highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90 z-10"
      />

      {/* Inner 2-column layout: 46% Photograph | 54% Service Information */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] gap-6 lg:gap-7 xl:gap-8 items-stretch h-full">
        {/* LEFT (46%): Large Professionally Cropped Photograph with Organic Curved Bottom Edge */}
        <div
          data-explorer-photo-frame
          className="group relative w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#E6F7EF] to-[#D4EFE3] aspect-[16/11] md:aspect-auto md:h-full md:min-h-[456px] shadow-[0_14px_34px_rgba(9,37,74,0.085)] ring-1 ring-white/90"
        >
          {/* Underlying previous photograph layer prevents blank frames during clip-path mask transition */}
          {previousService && previousService.id !== service.id && (
            <div className="absolute inset-0 z-10">
              <ClinicImage
                src={previousService.image}
                alt=""
                className="w-full h-full object-cover"
                objectPosition={previousService.imagePosition ?? 'center center'}
              />
            </div>
          )}

          {/* Incoming active photograph with directional clip-path reveal + hover zoom */}
          <div
            ref={incomingImageWrapRef}
            key={service.id}
            data-explorer-photo-reveal
            className="absolute inset-0 z-20 will-change-[clip-path]"
          >
            <div
              ref={incomingImageInnerRef}
              className="w-full h-full will-change-transform"
            >
              <ClinicImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                objectPosition={service.imagePosition ?? 'center center'}
              />
            </div>
          </div>

          {/* Subtle organic curved translucent mint-white bottom wave edge flush with photo base */}
          <svg
            viewBox="0 0 460 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[2px] -left-px -right-px w-[calc(100%+2px)] h-[30px] sm:h-[34px] z-30"
            aria-hidden="true"
          >
            <path
              d="M0 20 C110 2, 224 40, 342 22 C398 14, 434 8, 460 14 L460 56 L0 56 Z"
              fill="#D4F2E4"
              fillOpacity="0.48"
            />
            <path
              d="M0 28 C118 10, 228 46, 348 28 C402 20, 436 14, 460 20 L460 56 L0 56 Z"
              fill="#F5FBF8"
              fillOpacity="0.98"
            />
          </svg>
        </div>

        {/* RIGHT (54%): Structured Service Information Column */}
        <div
          ref={infoContainerRef}
          className="flex flex-col justify-between py-0.5 min-w-0"
        >
          <div>
            {/* 1. Small Service Category Label (clean unboxed metadata) */}
            <p
              data-detail-category
              className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-bold tracking-[0.13em] uppercase text-[#008F4B]"
            >
              <span className="w-5 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
              <span>{service.category}</span>
            </p>

            {/* 2. Service Heading with Masked Line-by-Line Reveal */}
            <h3
              id="service-explorer-title"
              data-testid="service-detail-heading"
              className="mt-2 font-heading text-[24px] sm:text-[26px] xl:text-[30px] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#09254A]"
            >
              {headingLines.map((line, idx) => (
                <span key={`${service.id}-line-${idx}`} className="heading-mask">
                  <span data-detail-heading-line className="heading-line">
                    {line}
                  </span>
                </span>
              ))}
            </h3>

            {/* 3. Short Green Decorative Underline */}
            <div
              data-detail-underline
              aria-hidden="true"
              className="mt-2.5 mb-3 w-12 h-[3px] rounded-full bg-gradient-to-r from-[#009747] to-[#4AD18E]"
            />

            {/* 4. Service Description */}
            <p
              data-detail-description
              className="text-[14.5px] sm:text-[15px] leading-[1.62] text-[#445A68] min-h-[48px]"
            >
              {service.description}
            </p>

            {/* 5. Three Medical Highlight Cards */}
            <div
              data-testid="service-detail-highlights"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 xl:gap-3"
            >
              {service.highlights.map((highlight) => (
                <div
                  key={`${service.id}-${highlight.label}`}
                  data-detail-highlight
                  className="service-highlight-card px-3 py-3 flex sm:flex-col items-center sm:items-start gap-2.5"
                >
                  <span className="service-highlight-icon w-9 h-9 rounded-[11px] bg-[#E8F8F0] border border-[#CFECE0]/80 flex items-center justify-center shrink-0">
                    <ServiceHighlightIcon icon={highlight.icon} className="w-[18px] h-[18px]" />
                  </span>
                  <span className="text-[12.5px] xl:text-[13px] font-bold leading-[1.3] text-[#0C294A]">
                    {highlight.label}
                  </span>
                </div>
              ))}
            </div>

            {/* 6. Compact Supporting Benefits */}
            <ul
              aria-label={copy.highlightsAriaLabel}
              className="mt-4 pt-3 border-t border-[#DCEDE5]/85 flex flex-wrap items-center gap-x-3.5 gap-y-1.5"
            >
              {service.supportingPoints.map((point) => (
                <li
                  key={`${service.id}-${point}`}
                  data-detail-support
                  className="inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] font-medium text-[#435B6A]"
                >
                  <span className="w-4 h-4 rounded-full bg-[#E5F7EE] text-[#009747] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[2.8]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7 & 8. Action Buttons: Book Appointment + View Details */}
          <div className="mt-5 pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-detail-cta
              onClick={() => onBookAppointment(service.appointmentServiceId)}
              className="btn-primary-green px-6 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.bookCta}</span>
              <ArrowRight className="w-4 h-4 btn-arrow shrink-0" aria-hidden="true" />
            </button>

            <a
              href={service.detailsRoute}
              data-detail-cta
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onViewDetails(service.detailsRoute);
              }}
              className="service-action-secondary px-5 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>{copy.viewDetailsCta}</span>
              <ArrowRight className="w-4 h-4 btn-arrow shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

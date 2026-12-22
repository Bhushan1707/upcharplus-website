import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  diagnosticMotion,
  type DiagnosticService,
} from '../../config/diagnosticsData';
import { DiagnosticServiceIcon } from './DiagnosticIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface DiagnosticsGlanceStripProps {
  ariaLabel: string;
  services: DiagnosticService[];
  activeServiceId: string | null;
  onSelectShortcut: (serviceId: DiagnosticService['id']) => void;
}

export const DiagnosticsGlanceStrip: React.FC<DiagnosticsGlanceStripProps> = ({
  ariaLabel,
  services,
  activeServiceId,
  onSelectShortcut,
}) => {
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const container = el.querySelector('[data-dg-container]');
      const items = el.querySelectorAll('[data-dg-item]');

      const tl = gsap.timeline({ delay: 0.36 });

      if (container) {
        tl.fromTo(
          container,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: diagnosticMotion.stagger.shortcuts,
            ease: diagnosticMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.16
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stripRef} className="relative z-20 -mt-8 lg:-mt-10 pb-3">
      <div className="upchar-container">
        <nav
          data-dg-container
          aria-label={ariaLabel}
          className="diagnostic-glance-strip px-2 sm:px-3 py-2.5 sm:py-3"
        >
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex lg:grid lg:grid-cols-6 items-stretch min-w-max lg:min-w-0 divide-x divide-[#DCEEE5]">
              {services.map((service) => {
                const isActive = activeServiceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    data-dg-item
                    onClick={() => onSelectShortcut(service.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group flex flex-col items-center justify-center gap-1.5 px-3.5 sm:px-5 lg:px-3 py-2.5 rounded-[14px] transition-colors duration-200 cursor-pointer min-w-[106px] sm:min-w-[126px] lg:min-w-0 ${
                      isActive
                        ? 'bg-[#E6F7EE]/90 text-[#008643]'
                        : 'hover:bg-white/85 text-[#09254A]'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] border transition-colors duration-200 ${
                        isActive
                          ? 'bg-white border-[#95D8B6] text-[#008643] shadow-[0_3px_10px_rgba(0,151,71,0.12)]'
                          : 'bg-[#EEF9F3] border-[#D7EEE2] text-[#008F46] group-hover:bg-white group-hover:border-[#9ADBB9]'
                      }`}
                    >
                      <DiagnosticServiceIcon
                        icon={service.icon}
                        className="w-3.5 h-3.5 stroke-[2.1] text-[#009747]"
                      />
                      <span className="text-[11.5px] font-bold tracking-[0.04em] tabular-nums">
                        {service.sectionNumber}
                      </span>
                    </span>
                    <span
                      className={`font-heading text-[13.5px] xl:text-[14.5px] font-bold leading-snug whitespace-nowrap transition-colors ${
                        isActive
                          ? 'text-[#008643]'
                          : 'text-[#09254A] group-hover:text-[#009747]'
                      }`}
                    >
                      {service.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

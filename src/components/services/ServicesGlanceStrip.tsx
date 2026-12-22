import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  servicePageMotion,
  type MedicalService,
  type ServicesLocaleContent,
} from '../../config/servicesContent';
import { ServiceCategoryIcon } from './ServiceIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

interface ServicesGlanceStripProps {
  label: ServicesLocaleContent['glance'];
  services: MedicalService[];
  activeServiceId: string | null;
  onSelectShortcut: (serviceId: string) => void;
}

export const ServicesGlanceStrip: React.FC<ServicesGlanceStripProps> = ({
  label,
  services,
  activeServiceId,
  onSelectShortcut,
}) => {
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const container = el.querySelector('[data-glance-container]');
      const shortcuts = el.querySelectorAll('[data-glance-item]');

      const tl = gsap.timeline({ delay: 0.38 });

      if (container) {
        tl.fromTo(
          container,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (shortcuts.length) {
        tl.fromTo(
          shortcuts,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: servicePageMotion.stagger.shortcuts,
            ease: servicePageMotion.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stripRef} className="relative z-20 -mt-8 lg:-mt-10 pb-4">
      <div className="upchar-container">
        <nav
          data-glance-container
          aria-label="All Our Services at a Glance"
          className="services-glance-strip rounded-[22px] px-3 sm:px-5 py-3.5"
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-3 xl:gap-0">
            {/* Left Heading Label */}
            <div className="xl:pr-5 xl:mr-2 xl:border-r xl:border-[#D6EBE1] shrink-0 flex xl:flex-col items-baseline xl:items-start gap-1.5 xl:gap-0 px-2 xl:px-1">
              <span className="font-heading text-[14.5px] xl:text-[15px] font-bold leading-[1.2] text-[#09254A] whitespace-nowrap">
                {label.labelLine1}
              </span>
              <span className="font-heading text-[14.5px] xl:text-[15px] font-bold leading-[1.2] text-[#009747] whitespace-nowrap">
                {label.labelLine2}
              </span>
            </div>

            {/* 9 Service Shortcuts — Single Row on XL, Horizontal Touch Scroll on Tablet/Mobile */}
            <div className="flex-1 overflow-x-auto no-scrollbar">
              <div className="flex xl:grid xl:grid-cols-9 items-stretch min-w-max xl:min-w-0 divide-x divide-[#DFF0E8]/90">
                {services.map((service) => {
                  const isActive = activeServiceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      data-glance-item
                      onClick={() => onSelectShortcut(service.id)}
                      className={`group flex flex-col items-center justify-center gap-1.5 px-3.5 xl:px-2 py-2 rounded-[14px] transition-all duration-200 cursor-pointer min-w-[92px] xl:min-w-0 ${
                        isActive
                          ? 'bg-[#E5F7EE] text-[#008643]'
                          : 'hover:bg-white/80 text-[#09254A]'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-[11px] flex items-center justify-center border transition-all duration-200 ${
                          isActive
                            ? 'bg-white border-[#9ADBB9] shadow-[0_4px_12px_rgba(0,151,71,0.14)] scale-105'
                            : 'bg-white/90 border-[#D9EFE4] group-hover:border-[#9ADBB9] group-hover:shadow-xs'
                        }`}
                      >
                        <ServiceCategoryIcon
                          icon={service.icon}
                          className="w-[18px] h-[18px] stroke-[1.9] text-[#009747]"
                        />
                      </span>
                      <span
                        className={`text-[12px] font-semibold leading-[1.2] text-center whitespace-nowrap transition-colors ${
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
          </div>
        </nav>
      </div>
    </div>
  );
};

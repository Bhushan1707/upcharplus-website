import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { PatientInfoLocaleContent } from '../../config/patientInformationData';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { QuickNavIcon } from './PatientInfoIcons';

interface PatientQuickNavigationProps {
  items: PatientInfoLocaleContent['quickNav'];
  activeSectionId: string;
  onSelectAnchor: (anchor: string, id: string) => void;
}

export const PatientQuickNavigation: React.FC<PatientQuickNavigationProps> = ({
  items,
  activeSectionId,
  onSelectAnchor,
}) => {
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          delay: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative z-20 -mt-10 sm:-mt-12 px-0">
      <div className="upchar-container max-w-[1520px]">
        <div
          ref={stripRef}
          className="patient-quick-nav-strip overflow-x-auto no-scrollbar"
        >
          <nav
            aria-label="Patient Information sections"
            className="flex items-stretch min-w-max lg:min-w-0 lg:grid lg:grid-cols-6 divide-x divide-[#D7ECE2]/90"
          >
            {items.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.anchor}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectAnchor(item.anchor, item.id);
                  }}
                  className={`group flex items-center justify-center gap-3 px-5 py-4 sm:py-5 lg:px-4 transition-colors duration-200 min-h-[68px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00984F] ${
                    isActive
                      ? 'bg-[#E9F8F1]/80 text-[#008647]'
                      : 'text-[#102B50] hover:bg-[#F1FAF6]/80 hover:text-[#008647]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#00984F] text-white shadow-[0_6px_14px_rgba(0,152,79,0.22)]'
                        : 'bg-[#EBF9F2] text-[#00984F] group-hover:bg-[#DCF4E8]'
                    }`}
                  >
                    <QuickNavIcon name={item.icon} className="w-[19px] h-[19px]" />
                  </span>
                  <span className="text-[13.5px] xl:text-[14px] font-semibold leading-snug text-left whitespace-nowrap lg:whitespace-normal">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};

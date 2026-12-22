import React from 'react';
import { BookOpen, FileText, Image as ImageIcon } from 'lucide-react';
import type { PatientInfoLocaleContent } from '../../config/patientInformationData';
import { RevealOnScroll } from '../motion/MotionPrimitives';

interface PatientResourcesProps {
  content: PatientInfoLocaleContent['resourcesSection'];
  onNavigate: (href: string, id: string) => void;
}

export const PatientResources: React.FC<PatientResourcesProps> = ({ content, onNavigate }) => {
  const renderIcon = (id: 'faqs' | 'gallery' | 'health-awareness') => {
    switch (id) {
      case 'faqs':
        return <BookOpen className="w-5 h-5 text-[#00984F]" strokeWidth={1.8} aria-hidden="true" />;
      case 'gallery':
        return <ImageIcon className="w-5 h-5 text-[#00984F]" strokeWidth={1.8} aria-hidden="true" />;
      case 'health-awareness':
        return <FileText className="w-5 h-5 text-[#00984F]" strokeWidth={1.8} aria-hidden="true" />;
    }
  };

  return (
    <section aria-label={content.heading} className="relative py-8 sm:py-10 lg:py-12">
      <div className="upchar-container max-w-[1520px]">
        <RevealOnScroll y={18}>
          <div className="patient-resources-strip p-6 sm:p-7 lg:px-9 lg:py-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
              {/* Left area: Heading & supporting text */}
              <div className="lg:col-span-4 lg:pr-7">
                <h2 className="text-[22px] sm:text-[24px] font-bold text-[#102B50] leading-snug">
                  {content.heading}
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#536477]">
                  {content.subtitle}
                </p>
              </div>

              {/* Right area: Three resource links with thin vertical dividers */}
              <div className="lg:col-span-8 lg:border-l lg:border-[#D4EAE0] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D4EAE0]">
                {content.items.map((item) => {
                  if (!item.isEnabled) {
                    return (
                      <div
                        key={item.id}
                        aria-disabled="true"
                        className="py-4 sm:py-1 sm:px-6 flex items-start gap-3.5 opacity-75"
                      >
                        <span className="w-10 h-10 rounded-xl bg-[#EBF9F2] flex items-center justify-center shrink-0 mt-0.5">
                          {renderIcon(item.id)}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[15.5px] font-semibold text-[#4B6174]">
                              {item.title}
                            </span>
                            <span className="text-[11.5px] font-medium text-[#758997]">
                              ({content.soonLabel})
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-[1.5] text-[#6A7D8A]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href, item.id);
                      }}
                      className="group py-4 sm:py-1 sm:px-6 flex items-start gap-3.5 rounded-xl hover:bg-white/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#00984F]"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#EBF9F2] group-hover:bg-[#DCF4E8] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                        {renderIcon(item.id)}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[15.5px] font-semibold text-[#102B50] group-hover:text-[#008647] transition-colors">
                          {item.title}
                        </span>
                        <p className="mt-1 text-[13px] leading-[1.5] text-[#536477]">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

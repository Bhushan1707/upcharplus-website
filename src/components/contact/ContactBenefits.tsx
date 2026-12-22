import React from 'react';
import { CalendarCheck2, MapPin, Users } from 'lucide-react';
import type { ContactLocaleContent } from '../../config/contactConfig';
import { StaggerContainer } from '../motion/MotionPrimitives';
import { WhatsAppIcon } from './ContactIcons';

interface ContactBenefitsProps {
  content: ContactLocaleContent['benefits'];
}

export const ContactBenefits: React.FC<ContactBenefitsProps> = ({ content }) => {
  const renderIcon = (icon: ContactLocaleContent['benefits']['items'][number]['icon']) => {
    switch (icon) {
      case 'calendar':
        return <CalendarCheck2 className="w-7 h-7 text-[#079B50] stroke-[1.7]" aria-hidden="true" />;
      case 'whatsapp':
        return <WhatsAppIcon className="w-7 h-7 text-[#079B50]" />;
      case 'location':
        return <MapPin className="w-7 h-7 text-[#079B50] stroke-[1.7]" aria-hidden="true" />;
      case 'guidance':
      default:
        return <Users className="w-7 h-7 text-[#079B50] stroke-[1.7]" aria-hidden="true" />;
    }
  };

  return (
    <section
      aria-label={content.sectionLabel}
      className="relative py-12 lg:py-16 bg-gradient-to-b from-[#FFFFFF] via-[#F9FDFA] to-[#F1FAF5]"
    >
      <div className="upchar-container">
        <StaggerContainer
          stagger={0.09}
          y={18}
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-5 lg:gap-0 lg:divide-x lg:divide-[#DDEEE6]"
        >
          {content.items.map((item) => (
            <div
              key={item.id}
              data-stagger-item
              className="flex flex-col items-center text-center px-2 sm:px-5 lg:px-7"
            >
              <span className="w-14 h-14 rounded-2xl bg-[#ECF9F3] border border-[#D4EFE1] flex items-center justify-center mb-4">
                {renderIcon(item.icon)}
              </span>

              <h3 className="font-heading text-[16px] sm:text-[17.5px] font-bold leading-[1.28] text-[#102B50] max-w-[210px]">
                {item.title}
              </h3>

              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#536477] max-w-[240px]">
                {item.description}
              </p>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

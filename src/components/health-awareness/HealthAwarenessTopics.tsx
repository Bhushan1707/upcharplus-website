import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteLanguage } from '../../context/LanguageContext';
import {
  HEALTH_TOPIC_CARDS,
  type HealthAwarenessLocaleCopy,
  type HealthTopicCardItem,
  type HealthTopicGroupId,
} from '../../config/healthAwarenessData';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { HealthTopicIcon } from './HealthAwarenessIcons';

interface HealthAwarenessTopicsProps {
  activeTopicGroup: Exclude<HealthTopicGroupId, 'patient-education'> | null;
  language: SiteLanguage;
  copy: HealthAwarenessLocaleCopy['topics'];
  onSelectTopicGroup: (topicId: HealthTopicGroupId) => void;
  onViewAllTopics: () => void;
}

const TINT_CARD_CLASSES: Record<HealthTopicCardItem['tintVariant'], string> = {
  mint: 'health-topic-card-mint',
  teal: 'health-topic-card-teal',
  sky: 'health-topic-card-sky',
  warm: 'health-topic-card-warm',
};

const TINT_ICON_CLASSES: Record<HealthTopicCardItem['tintVariant'], string> = {
  mint: 'bg-[#E1F7EC] text-[#00984F]',
  teal: 'bg-[#DEF5F1] text-[#008C74]',
  sky: 'bg-[#E2F2FB] text-[#0B779B]',
  warm: 'bg-[#FDF1DE] text-[#C87A14]',
};

export const HealthAwarenessTopics: React.FC<HealthAwarenessTopicsProps> = ({
  activeTopicGroup,
  language,
  copy,
  onSelectTopicGroup,
  onViewAllTopics,
}) => {
  return (
    <section
      aria-labelledby="health-awareness-topics-heading"
      className="relative py-10 sm:py-12 lg:py-14"
    >
      <div className="upchar-container max-w-[1440px]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-[3px] rounded-full bg-[#00984F]" aria-hidden="true" />
              <h2
                id="health-awareness-topics-heading"
                className="text-[26px] sm:text-[31px] font-extrabold text-[#102B50] leading-tight"
              >
                {copy.heading}
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#536477] max-w-[640px]">
              {copy.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllTopics}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#00984F] hover:text-[#00733B] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>{copy.viewAllTopics}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4 Glass Topic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {HEALTH_TOPIC_CARDS.map((topic, index) => {
            const title = topic.titles[language] ?? topic.titles.en;
            const description = topic.descriptions[language] ?? topic.descriptions.en;
            const isSelected = activeTopicGroup === topic.id;

            return (
              <RevealOnScroll key={topic.id} y={20} delay={index * 0.06} className="flex">
                <button
                  type="button"
                  onClick={() => onSelectTopicGroup(topic.id)}
                  data-topic-id={topic.id}
                  className={`health-topic-card ${TINT_CARD_CLASSES[topic.tintVariant]} ${
                    isSelected ? 'ring-2 ring-[#00984F]/65' : ''
                  } group w-full text-left p-6 sm:p-7 rounded-[24px] flex flex-col items-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00984F]`}
                >
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-[0_6px_18px_rgba(16,43,80,0.06)] ${
                      TINT_ICON_CLASSES[topic.tintVariant]
                    }`}
                  >
                    <HealthTopicIcon icon={topic.icon} className="w-7 h-7" />
                  </span>

                  <h3 className="mt-5 text-[19px] font-extrabold text-[#102B50] leading-snug group-hover:text-[#008647] transition-colors">
                    {title}
                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.6] text-[#536477] flex-1">
                    {description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#00984F] group-hover:text-[#00733B] transition-colors">
                    <span>{copy.exploreCta}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import {
  Activity,
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import type { WhyFeatureItem } from '../config/siteContent';

function renderWhyIcon(icon: WhyFeatureItem['icon']) {
  const cls = 'w-6 h-6 text-[#008C53] stroke-[1.85]';
  switch (icon) {
    case 'doctors':
      return <UsersRound className={cls} />;
    case 'diagnostic':
      return <Activity className={cls} />;
    case 'hygiene':
      return <ShieldCheck className={cls} />;
    case 'personalized':
      return <ClipboardCheck className={cls} />;
    case 'services':
      return <Sparkles className={cls} />;
    case 'convenient':
      return <HeartHandshake className={cls} />;
  }
}

export const FeatureItem: React.FC<{ item: WhyFeatureItem }> = ({ item }) => {
  return (
    <div
      data-stagger-item
      className="upchar-card rounded-[16px] bg-white/95 border border-[#E2EFEA] px-3.5 py-5 lg:py-6 flex flex-col items-center justify-center text-center min-h-[132px] lg:min-h-[150px]"
    >
      <div className="w-11 h-11 rounded-xl bg-[#EAF8F1] flex items-center justify-center mb-3 shrink-0">
        {renderWhyIcon(item.icon)}
      </div>
      <h3 className="text-[13px] xl:text-[13.5px] font-bold text-[#09254A] leading-[1.35]">
        {item.title}
      </h3>
    </div>
  );
};

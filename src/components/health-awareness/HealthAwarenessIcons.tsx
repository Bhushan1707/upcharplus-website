import React from 'react';
import {
  Activity,
  Apple,
  BookOpen,
  ClipboardCheck,
  Droplets,
  GlassWater,
  Heart,
  HeartPulse,
  LayoutGrid,
  Moon,
  Scale,
  ShieldCheck,
  Smile,
  Stethoscope,
  Wind,
} from 'lucide-react';
import type {
  EverydayHealthTipItem,
  HealthCategoryIconKey,
  HealthTopicCardItem,
  PreventiveScreeningFocusItem,
} from '../../config/healthAwarenessData';

interface IconProps {
  className?: string;
}

export const KidneyLineIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9.5 6.5c-2.6-1.2-5.5.8-5.5 4.2 0 3.7 2.5 6.8 5.2 6.8 1.5 0 2.3-1 2.3-2.3 0-1-.6-1.6-.6-2.7 0-1.2.8-1.9.8-3.1 0-1.4-.9-2.3-2.2-2.9Z" />
    <path d="M14.5 6.5c2.6-1.2 5.5.8 5.5 4.2 0 3.7-2.5 6.8-5.2 6.8-1.5 0-2.3-1-2.3-2.3 0-1 .6-1.6.6-2.7 0-1.2-.8-1.9-.8-3.1 0-1.4.9-2.3 2.2-2.9Z" />
    <path d="M10.8 12.2h2.4" />
  </svg>
);

export const LiverLineIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 14.5c0-4.4 3.4-7.5 8.8-7.5 3.6 0 6.2 1.3 6.2 3.4 0 2.4-2.8 3.6-6.2 4.3-2.6.5-4.3 1.7-5.8 2.6-1.5.9-3 .1-3-2.8Z" />
    <path d="M12.2 7.2c-.3 2.8-1 5.1-2.5 7.4" />
  </svg>
);

export const ThyroidLineIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 4.5v15" />
    <path d="M10 10.5c-1.8-2.2-5-2.5-5.5.5-.4 2.5.8 5.8 3.3 6.3 1.3.2 2.2-.8 2.2-2.1" />
    <path d="M14 10.5c1.8-2.2 5-2.5 5.5.5.4 2.5-.8 5.8-3.3 6.3-1.3.2-2.2-.8-2.2-2.1" />
    <path d="M9.8 13h4.4" />
  </svg>
);

export const LungsLineIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 4v8" />
    <path d="M12 9.5 9.2 12" />
    <path d="M12 9.5 14.8 12" />
    <path d="M9.5 7.5C6.5 8 4.2 11.4 4.2 15.8c0 2.2 1.2 3.2 2.8 3.2 1.6 0 2.8-1.1 2.8-2.8V7.5Z" />
    <path d="M14.5 7.5c3 .5 5.3 3.9 5.3 8.3 0 2.2-1.2 3.2-2.8 3.2-1.6 0-2.8-1.1-2.8-2.8V7.5Z" />
  </svg>
);

export const MedicalKitLineIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3.5" y="7" width="17" height="13" rx="3" />
    <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
    <path d="M12 10.5v6" />
    <path d="M9 13.5h6" />
  </svg>
);

export const HealthCategoryIcon: React.FC<{
  icon: HealthCategoryIconKey;
  className?: string;
}> = ({ icon, className = 'w-6 h-6' }) => {
  switch (icon) {
    case 'all':
      return <LayoutGrid className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'diabetes':
      return <Droplets className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'hypertension':
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'nutrition':
      return <Apple className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'weight':
      return <Scale className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'thyroid':
      return <ThyroidLineIcon className={className} />;
    case 'kidney':
      return <KidneyLineIcon className={className} />;
    case 'liver':
      return <LiverLineIcon className={className} />;
    case 'respiratory':
      return <LungsLineIcon className={className} />;
    case 'checkups':
      return <ClipboardCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'lifestyle':
      return <Heart className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export const HealthTopicIcon: React.FC<{
  icon: HealthTopicCardItem['icon'];
  className?: string;
}> = ({ icon, className = 'w-7 h-7' }) => {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'lifestyle':
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'medical-kit':
      return <MedicalKitLineIcon className={className} />;
    case 'book':
      return <BookOpen className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export const ScreeningFocusIcon: React.FC<{
  icon: PreventiveScreeningFocusItem['icon'];
  className?: string;
}> = ({ icon, className = 'w-6 h-6' }) => {
  switch (icon) {
    case 'heart':
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'diabetes':
      return <Droplets className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'liver-kidney':
      return <LiverLineIcon className={className} />;
    case 'lungs':
      return <LungsLineIcon className={className} />;
    case 'checkup':
      return <Stethoscope className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export const EverydayTipIcon: React.FC<{
  icon: EverydayHealthTipItem['icon'];
  className?: string;
}> = ({ icon, className = 'w-5 h-5' }) => {
  switch (icon) {
    case 'hydrate':
      return <GlassWater className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'diet':
      return <Apple className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'active':
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'sleep':
      return <Moon className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'stress':
      return <Smile className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'vaccination':
      return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Wind className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

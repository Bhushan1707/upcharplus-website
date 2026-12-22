import React from 'react';
import {
  BedDouble,
  CalendarDays,
  ClipboardCheck,
  HeartHandshake,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import type { FaqCategoryIconKey, FaqTrustIconKey } from '../../config/faqData';

interface FaqCategoryIconProps {
  icon: FaqCategoryIconKey;
  className?: string;
}

export const FaqCategoryIcon: React.FC<FaqCategoryIconProps> = ({
  icon,
  className = 'w-7 h-7 text-[#079B50] stroke-[1.75]',
}) => {
  switch (icon) {
    case 'general':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'appointments':
      return <CalendarDays className={className} aria-hidden="true" />;
    case 'diagnostics':
      return <Microscope className={className} aria-hidden="true" />;
    case 'packages':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'facilities':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'reports':
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
};

interface FaqTrustIconProps {
  icon: FaqTrustIconKey;
  className?: string;
}

export const FaqTrustIcon: React.FC<FaqTrustIconProps> = ({
  icon,
  className = 'w-6 h-6 text-[#079B50] stroke-[1.8]',
}) => {
  switch (icon) {
    case 'clear':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'guidance':
      return <Users className={className} aria-hidden="true" />;
    case 'support':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'trusted':
      return <HeartPulse className={className} aria-hidden="true" />;
  }
};

export const FaqQuestionBubblesVisual: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[235px] h-auto',
}) => (
  <svg
    viewBox="0 0 260 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle soft mint halo */}
    <ellipse cx="128" cy="144" rx="92" ry="14" fill="#CBEBDD" fillOpacity="0.45" />

    {/* Back-left subtle reply speech bubble */}
    <rect
      x="14"
      y="62"
      width="84"
      height="62"
      rx="16"
      fill="#DFF5EA"
      stroke="#B7E4CF"
      strokeWidth="1.5"
    />
    <path d="M36 124 L26 140 L52 124 Z" fill="#DFF5EA" />
    <line x1="30" y1="84" x2="72" y2="84" stroke="#62B78E" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="30" y1="98" x2="62" y2="98" stroke="#8CCFB0" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="30" y1="112" x2="54" y2="112" stroke="#8CCFB0" strokeWidth="3.5" strokeLinecap="round" />

    {/* Back-right reply speech bubble */}
    <rect
      x="146"
      y="44"
      width="92"
      height="68"
      rx="18"
      fill="#E5F7EE"
      stroke="#BFE9D5"
      strokeWidth="1.5"
    />
    <path d="M208 112 L220 128 L194 112 Z" fill="#E5F7EE" />
    <line x1="168" y1="68" x2="218" y2="68" stroke="#079B50" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
    <line x1="168" y1="83" x2="212" y2="83" stroke="#079B50" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
    <line x1="168" y1="98" x2="198" y2="98" stroke="#079B50" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />

    {/* Center foreground glass speech bubble with bold healthcare green ? */}
    <rect
      x="68"
      y="28"
      width="102"
      height="98"
      rx="24"
      fill="#FFFFFF"
      stroke="#C4EAD8"
      strokeWidth="2"
    />
    <path
      d="M96 126 L84 146 L116 126 Z"
      fill="#FFFFFF"
      stroke="#C4EAD8"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M94 124 H118 L96 130 Z" fill="#FFFFFF" />

    {/* Question mark */}
    <path
      d="M105 64 C105 54.8 111.4 49 120 49 C128.4 49 134.5 54.4 134.5 62.2 C134.5 68.5 130.7 72.1 125.4 75.2 C121.6 77.4 119.5 79.6 119.5 84.4 V86.5"
      stroke="#079B50"
      strokeWidth="8.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="119.5" cy="102.5" r="5.2" fill="#079B50" />

    {/* Crisp green accent rays matching reference */}
    <line x1="224" y1="26" x2="233" y2="16" stroke="#079B50" strokeWidth="3" strokeLinecap="round" />
    <line x1="238" y1="40" x2="250" y2="33" stroke="#079B50" strokeWidth="3" strokeLinecap="round" />
    <line x1="242" y1="56" x2="254" y2="56" stroke="#079B50" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

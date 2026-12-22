import React from 'react';
import {
  Activity,
  Apple,
  Bone,
  Calendar,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Footprints,
  Heart,
  HeartPulse,
  Moon,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TestTube2,
  Users,
  Wind,
} from 'lucide-react';
import type {
  InvestigationIconName,
  LifestyleIconName,
  QuickNavIconName,
} from '../../config/patientInformationData';

export const QuickNavIcon: React.FC<{ name: QuickNavIconName; className?: string }> = ({
  name,
  className = 'w-[22px] h-[22px]',
}) => {
  switch (name) {
    case 'calendar':
      return <Calendar className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'checklist':
      return <ClipboardCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'visit':
      return <Users className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'report':
      return <FileText className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export const InvestigationIcon: React.FC<{ name: InvestigationIconName; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'blood-tests':
      return <TestTube2 className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'ultrasonography':
      return <ScanLine className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'digital-x-ray':
      return <Bone className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'ecg':
      return <Activity className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'echocardiography':
      return <HeartPulse className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'pft':
      return <Wind className={className} strokeWidth={1.85} aria-hidden="true" />;
  }
};

export const LifestyleIcon: React.FC<{ name: LifestyleIconName; className?: string }> = ({
  name,
  className = 'w-7 h-7',
}) => {
  switch (name) {
    case 'diet':
      return <Apple className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'activity':
      return <Footprints className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'routine':
      return <CalendarCheck className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'sleep':
      return <Moon className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'prevention':
      return <ShieldCheck className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'wellbeing':
      return <Heart className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
};

export const JourneyIcon: React.FC<{
  name: 'book' | 'register' | 'consult' | 'investigations' | 'followup';
  className?: string;
}> = ({ name, className = 'w-7 h-7' }) => {
  switch (name) {
    case 'book':
      return <Calendar className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'register':
      return <Users className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'consult':
      return <Stethoscope className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'investigations':
      return <FlaskConical className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'followup':
      return <FileText className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};

export const WhatsAppOutlineIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .4.4.7 1.1 1.4 1.9 1.8.2.1.3.1.5-.1l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .6-.3 1.2-.8 1.5-.5.3-1.2.4-2 .2-1.8-.4-3.7-2-4.6-3.8-.4-.8-.5-1.6-.2-2.3.1-.3.3-.7.4-1z" />
  </svg>
);

export const ChecklistClipboardGraphic: React.FC<{ className?: string }> = ({
  className = 'w-32 h-36',
}) => (
  <svg viewBox="0 0 144 164" fill="none" className={className} aria-hidden="true">
    <rect x="20" y="20" width="96" height="126" rx="18" fill="#DFF4EA" />
    <rect x="28" y="28" width="80" height="110" rx="12" fill="#FFFFFF" fillOpacity="0.88" />
    <rect x="48" y="10" width="40" height="20" rx="8" fill="#BFEAD6" />
    <circle cx="68" cy="20" r="3.5" fill="#00984F" />
    <path
      d="M42 54l4 4 8-8M42 78l4 4 8-8M42 102l4 4 8-8"
      stroke="#00984F"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="62" y="51" width="34" height="5" rx="2.5" fill="#CFEAE0" />
    <rect x="62" y="75" width="30" height="5" rx="2.5" fill="#CFEAE0" />
    <rect x="62" y="99" width="26" height="5" rx="2.5" fill="#CFEAE0" />
    <circle cx="106" cy="126" r="22" fill="#00984F" />
    <path
      d="M97 126.5l6.2 6.2 12.8-13.2"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HealthCrossHeartTileIcon: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 30.2s-10.8-6.7-12.7-13.6C3.9 11.4 7.5 6.8 12.4 6.8c2.7 0 4.6 1.5 5.6 3.1 1-1.6 2.9-3.1 5.6-3.1 4.9 0 8.5 4.6 7.1 9.8C28.8 23.5 18 30.2 18 30.2z"
      stroke="#00984F"
      strokeWidth="2.2"
      strokeLinejoin="round"
      fill="#E8F9F0"
    />
    <path
      d="M18 13.6v7.4M14.3 17.3h7.4"
      stroke="#00984F"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export { Sparkles };

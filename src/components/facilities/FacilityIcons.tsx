import React from 'react';
import {
  Activity,
  Armchair,
  Award,
  BedDouble,
  CalendarCheck2,
  ClipboardCheck,
  ClipboardList,
  Compass,
  DoorClosed,
  FileCheck2,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Monitor,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wind,
} from 'lucide-react';
import type {
  ComfortCardIconKey,
  ConsultationHighlightItem,
  DiagnosticFacilityIconKey,
  FacilityQuickIconKey,
  JourneyStepIconKey,
  SafetyStandardIconKey,
} from '../../config/facilitiesData';

export const FacilityQuickNavIcon: React.FC<{
  icon: FacilityQuickIconKey;
  className?: string;
}> = ({ icon, className = 'w-6 h-6 stroke-[1.75] text-[#079B55]' }) => {
  switch (icon) {
    case 'consultation':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'imaging':
      return <Monitor className={className} aria-hidden="true" />;
    case 'laboratory':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'cardiac':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'pharmacy':
      return <Pill className={className} aria-hidden="true" />;
    case 'reception':
      return <Users className={className} aria-hidden="true" />;
    case 'waiting':
      return <Armchair className={className} aria-hidden="true" />;
    case 'daycare':
      return <BedDouble className={className} aria-hidden="true" />;
  }
};

export const ConsultationHighlightIcon: React.FC<{
  icon: ConsultationHighlightItem['icon'];
  className?: string;
}> = ({ icon, className = 'w-5 h-5 stroke-[1.9] text-[#079B55]' }) => {
  switch (icon) {
    case 'private':
      return <DoorClosed className={className} aria-hidden="true" />;
    case 'patient':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'clinical':
      return <ClipboardCheck className={className} aria-hidden="true" />;
  }
};

export const DiagnosticFacilityIcon: React.FC<{
  icon: DiagnosticFacilityIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5 stroke-[1.9] text-[#079B55]' }) => {
  switch (icon) {
    case 'ultrasound':
      return <Monitor className={className} aria-hidden="true" />;
    case 'laboratory':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'xray':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'ecg':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'pft':
      return <Wind className={className} aria-hidden="true" />;
  }
};

export const ComfortFeatureIcon: React.FC<{
  icon: ComfortCardIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5 stroke-[1.9] text-[#079B55]' }) => {
  switch (icon) {
    case 'reception':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'waiting':
      return <Armchair className={className} aria-hidden="true" />;
    case 'guidance':
      return <Compass className={className} aria-hidden="true" />;
    case 'pharmacy':
      return <Pill className={className} aria-hidden="true" />;
  }
};

export const SafetyStandardIcon: React.FC<{
  icon: SafetyStandardIconKey;
  className?: string;
}> = ({ icon, className = 'w-6 h-6 stroke-[1.8] text-[#079B55]' }) => {
  switch (icon) {
    case 'infection':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'sanitization':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'protocols':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'hygiene':
      return <Activity className={className} aria-hidden="true" />;
    case 'quality':
      return <Award className={className} aria-hidden="true" />;
  }
};

export const JourneyStepIcon: React.FC<{
  icon: JourneyStepIconKey;
  className?: string;
}> = ({ icon, className = 'w-6 h-6 stroke-[1.85] text-[#079B55]' }) => {
  switch (icon) {
    case 'book':
      return <CalendarCheck2 className={className} aria-hidden="true" />;
    case 'registration':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'consultation':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'diagnostic':
      return <Microscope className={className} aria-hidden="true" />;
    case 'reports':
      return <FileCheck2 className={className} aria-hidden="true" />;
  }
};

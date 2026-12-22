import React from 'react';
import {
  Activity,
  ClipboardList,
  Droplets,
  FileText,
  FlaskConical,
  HeartPulse,
  Microscope,
  Monitor,
  ScanLine,
  ShieldPlus,
  TestTube2,
  Wind,
} from 'lucide-react';
import type {
  DiagnosticIconKey,
  LabCategoryIconKey,
  PreparationIconKey,
} from '../../config/diagnosticsData';

export const DiagnosticServiceIcon: React.FC<{
  icon: DiagnosticIconKey;
  className?: string;
}> = ({ icon, className = 'w-4 h-4 stroke-[2] text-[#009747]' }) => {
  switch (icon) {
    case 'usg':
      return <Monitor className={className} aria-hidden="true" />;
    case 'laboratory':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'xray':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'ecg':
      return <Activity className={className} aria-hidden="true" />;
    case 'echo':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'pft':
      return <Wind className={className} aria-hidden="true" />;
  }
};

export const LabCategoryIcon: React.FC<{
  icon: LabCategoryIconKey;
  className?: string;
}> = ({ icon, className = 'w-[18px] h-[18px] stroke-[2] text-[#009747]' }) => {
  switch (icon) {
    case 'hematology':
      return <TestTube2 className={className} aria-hidden="true" />;
    case 'diabetes':
      return <Activity className={className} aria-hidden="true" />;
    case 'kidney':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'liver':
      return <Microscope className={className} aria-hidden="true" />;
    case 'thyroid':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'other':
      return <ClipboardList className={className} aria-hidden="true" />;
  }
};

export const PreparationCardIcon: React.FC<{
  icon: PreparationIconKey;
  className?: string;
}> = ({ icon, className = 'w-[19px] h-[19px] stroke-[1.95] text-[#009747]' }) => {
  switch (icon) {
    case 'laboratory':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'ultrasound':
      return <Monitor className={className} aria-hidden="true" />;
    case 'blood':
      return <Droplets className={className} aria-hidden="true" />;
    case 'reports':
      return <FileText className={className} aria-hidden="true" />;
  }
};

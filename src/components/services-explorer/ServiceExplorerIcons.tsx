import React from 'react';
import {
  Activity,
  Baby,
  BedDouble,
  Bone,
  ClipboardCheck,
  Clock,
  Droplets,
  FlaskConical,
  Gauge,
  Heart,
  HeartPulse,
  Layers,
  MonitorCheck,
  PackageCheck,
  Pill,
  Scan,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  Thermometer,
  Wind,
} from 'lucide-react';
import type {
  HomeHighlightIconKey,
  HomeServiceIconKey,
} from '../../config/homeServicesData';

export const ServiceSelectorIcon: React.FC<{
  icon: HomeServiceIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5' }) => {
  const cls = `${className} stroke-[1.85] shrink-0`;

  switch (icon) {
    case 'consultation':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'usg':
      return <ScanLine className={cls} aria-hidden="true" />;
    case 'pathology':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'xray':
      return <Scan className={cls} aria-hidden="true" />;
    case 'ecg':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'echo':
      return <Heart className={cls} aria-hidden="true" />;
    case 'pft':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.5v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M12 9.5c-1.5 0-2.4-.9-3.6-1.4C6.6 7.4 5 8.8 4.4 11.4c-.6 2.6-.9 5.5-.2 7 .5 1.1 2 1.2 3.5.7 1.3-.4 2.5-1.1 2.7-2.6.2-1.8.2-4.6.2-6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5c1.5 0 2.4-.9 3.6-1.4 1.8-.7 3.4.7 4 3.3.6 2.6.9 5.5.2 7-.5 1.1-2 1.2-3.5.7-1.3-.4-2.5-1.1-2.7-2.6-.2-1.8-.2-4.6-.2-6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pharmacy':
      return <Pill className={cls} aria-hidden="true" />;
    case 'daycare':
      return <BedDouble className={cls} aria-hidden="true" />;
  }
};

export const ServiceHighlightIcon: React.FC<{
  icon: HomeHighlightIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5' }) => {
  const cls = `${className} text-[#009747] stroke-[1.8] shrink-0`;

  switch (icon) {
    case 'heartPulse':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={cls} aria-hidden="true" />;
    case 'baby':
      return <Baby className={cls} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'testTube':
      return <TestTube2 className={cls} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'xray':
      return <Scan className={cls} aria-hidden="true" />;
    case 'bone':
      return <Bone className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'lungs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.5v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M12 9.5c-1.5 0-2.4-.9-3.6-1.4C6.6 7.4 5 8.8 4.4 11.4c-.6 2.6-.9 5.5-.2 7 .5 1.1 2 1.2 3.5.7 1.3-.4 2.5-1.1 2.7-2.6.2-1.8.2-4.6.2-6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5c1.5 0 2.4-.9 3.6-1.4 1.8-.7 3.4.7 4 3.3.6 2.6.9 5.5.2 7-.5 1.1-2 1.2-3.5.7-1.3-.4-2.5-1.1-2.7-2.6-.2-1.8-.2-4.6-.2-6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'pill':
      return <Pill className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'packageCheck':
      return <PackageCheck className={cls} aria-hidden="true" />;
    case 'monitorCheck':
      return <MonitorCheck className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'bedDouble':
      return <BedDouble className={cls} aria-hidden="true" />;
  }
};

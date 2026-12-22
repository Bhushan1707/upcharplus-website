import React from 'react';
import {
  Activity,
  BedDouble,
  Bone,
  Building2,
  Calendar,
  CalendarCheck,
  ClipboardList,
  Droplet,
  FileCheck2,
  FlaskConical,
  Flower2,
  HeartPulse,
  Leaf,
  Microscope,
  Monitor,
  Pill,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Thermometer,
  Users,
  Wind,
} from 'lucide-react';
import type {
  JourneyIconKey,
  OngoingCareIconKey,
  PackageIconKey,
  ServiceIconKey,
  WhyServiceIconKey,
} from '../../config/servicesContent';

export const ServiceCategoryIcon: React.FC<{
  icon: ServiceIconKey;
  className?: string;
}> = ({ icon, className = 'w-6 h-6 stroke-[1.9] text-[#009747]' }) => {
  switch (icon) {
    case 'general-medicine':
      return <Stethoscope className={className} aria-hidden="true" />;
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
    case 'pharmacy':
      return <Pill className={className} aria-hidden="true" />;
    case 'day-care':
      return <BedDouble className={className} aria-hidden="true" />;
  }
};

export const OngoingCareIcon: React.FC<{
  icon: OngoingCareIconKey;
  className?: string;
}> = ({ icon, className = 'w-[18px] h-[18px] stroke-[1.9] text-[#009747]' }) => {
  switch (icon) {
    case 'droplet':
      return <Droplet className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={className} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} aria-hidden="true" />;
    case 'stomach':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'kidney':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'liver':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'bone':
      return <Bone className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
  }
};

export const WhyServiceIcon: React.FC<{
  icon: WhyServiceIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5 stroke-[1.9] text-[#009747]' }) => {
  switch (icon) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'calendarCheck':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'shieldHeart':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={className} aria-hidden="true" />;
  }
};

export const PackageCardIcon: React.FC<{
  icon: PackageIconKey;
  className?: string;
}> = ({ icon, className = 'w-4 h-4 stroke-[2] text-[#009747]' }) => {
  switch (icon) {
    case 'clipboard':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={className} aria-hidden="true" />;
  }
};

export const CareJourneyIcon: React.FC<{
  icon: JourneyIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5 stroke-[1.9] text-[#009747]' }) => {
  switch (icon) {
    case 'calendar':
      return <Calendar className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
  }
};

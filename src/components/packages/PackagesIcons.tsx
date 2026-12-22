import React from 'react';
import {
  Activity,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Clock,
  Droplets,
  Flower2,
  HeartHandshake,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react';
import type {
  FocusAreaIcon,
  HealthPackageIcon,
  JourneyStepIcon,
  PackageBenefitIcon,
  WhyChoosePackageIcon,
} from '../../config/healthPackagesData';

interface IconProps {
  className?: string;
}

export const FocusAreaCardIcon: React.FC<{ icon: FocusAreaIcon } & IconProps> = ({
  icon,
  className = 'w-5 h-5 text-[#079B50] stroke-[1.85]',
}) => {
  switch (icon) {
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'userCheck':
      return <UserCheck className={className} aria-hidden="true" />;
  }
};

export const BenefitStripIcon: React.FC<{ icon: PackageBenefitIcon } & IconProps> = ({
  icon,
  className = 'w-6 h-6 text-[#079B50] stroke-[1.8]',
}) => {
  switch (icon) {
    case 'earlyDetection':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'preventiveCare':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'comprehensiveEval':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'packageCategories':
      return <Users className={className} aria-hidden="true" />;
    case 'plannedOrganized':
      return <Clock className={className} aria-hidden="true" />;
    case 'medicalGuidance':
      return <Stethoscope className={className} aria-hidden="true" />;
  }
};

export const PackageCardIcon: React.FC<{ icon: HealthPackageIcon } & IconProps> = ({
  icon,
  className = 'w-5 h-5 text-[#079B50] stroke-[1.85]',
}) => {
  switch (icon) {
    case 'basic':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'comprehensive':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'diabetes':
      return <Droplets className={className} aria-hidden="true" />;
    case 'cardiac':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'senior':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'womens':
      return <Flower2 className={className} aria-hidden="true" />;
  }
};

export const JourneyIcon: React.FC<{ icon: JourneyStepIcon } & IconProps> = ({
  icon,
  className = 'w-6 h-6 text-[#079B50] stroke-[1.8]',
}) => {
  switch (icon) {
    case 'choose':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'confirm':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'visit':
      return <Building2 className={className} aria-hidden="true" />;
    case 'guidance':
      return <Stethoscope className={className} aria-hidden="true" />;
  }
};

export const WhyChooseIcon: React.FC<{ icon: WhyChoosePackageIcon } & IconProps> = ({
  icon,
  className = 'w-9 h-9 text-[#079B50] stroke-[1.6]',
}) => {
  switch (icon) {
    case 'comprehensive':
      return <Building2 className={className} aria-hidden="true" />;
    case 'infrastructure':
      return <Microscope className={className} aria-hidden="true" />;
    case 'patientCentred':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'preventive':
      return <Activity className={className} aria-hidden="true" />;
  }
};

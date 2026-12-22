import React from 'react';
import {
  Building2,
  ClipboardList,
  HeartPulse,
  HelpCircle,
  Hospital,
  Images,
  Microscope,
  Stethoscope,
  Users,
} from 'lucide-react';
import type { NavIconName } from '../../config/navigationConfig';

interface NavIconProps {
  name: NavIconName;
  className?: string;
}

export const NavIcon: React.FC<NavIconProps> = ({
  name,
  className = 'w-[17px] h-[17px] stroke-[1.9]',
}) => {
  switch (name) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'facilities':
      return <Hospital className={className} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'help':
      return <HelpCircle className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'images':
    default:
      return <Images className={className} aria-hidden="true" />;
  }
};

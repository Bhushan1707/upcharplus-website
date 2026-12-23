import logo from '../assets/branding/upchar-plus.webp';
import darkLogo from '../assets/branding/upchar-plus-dark.webp';

interface UpcharLogoProps {
  variant?: 'header' | 'wall' | 'footer';
}

const logoWidths = {
  header: 'w-[132px] sm:w-[148px] xl:w-[156px]',
  wall: 'w-[76%] max-w-[250px] drop-shadow-[0_2px_4px_rgba(9,37,74,0.15)]',
  footer: 'w-[180px]',
};

export function UpcharLogo({ variant = 'header' }: UpcharLogoProps) {
  return (
    <img
      src={variant === 'footer' ? darkLogo : logo}
      alt={variant === 'wall' ? '' : 'Upchar PLUS Polyclinic & Diagnostic Centre'}
      loading={variant === 'footer' ? 'lazy' : undefined}
      width={750}
      height={182}
      className={`block h-auto max-w-full select-none ${logoWidths[variant]}`}
    />
  );
}

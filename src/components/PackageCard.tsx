import React from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  Droplets,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { HealthPackageItem } from '../config/siteContent';
import { ClinicImage } from './MedicalVisuals';

function renderPackageIcon(icon: HealthPackageItem['icon']) {
  const cls = 'w-5 h-5 text-[#009747] stroke-[1.85]';
  switch (icon) {
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'droplet':
      return <Droplets className={cls} />;
    case 'heart':
      return <HeartPulse className={cls} />;
    case 'senior':
      return <HeartHandshake className={cls} />;
    case 'women':
      return <Sparkles className={cls} />;
  }
}

interface PackageCardProps {
  pkg: HealthPackageItem;
  index: number;
  viewDetailsLabel?: string;
  onSelect: (serviceValue: string) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  index,
  viewDetailsLabel = 'View Details',
  onSelect,
}) => {
  const waveGradId = `pkg-wave-front-${pkg.id}`;
  const isInitiallyVisible = index < 5;

  return (
    <article
      data-package-card={isInitiallyVisible ? 'initial' : 'offscreen'}
      data-package-id={pkg.id}
      className="group relative h-full flex flex-col rounded-[24px] overflow-hidden border border-white/88 ring-1 ring-[#C6E8D9]/65 backdrop-blur-md bg-gradient-to-b from-white/84 via-[#F6FDF9]/88 to-[#E9F8F1]/92 shadow-[0_16px_40px_rgba(9,37,74,0.06),0_5px_16px_rgba(0,151,71,0.055),inset_0_1px_1px_rgba(255,255,255,0.96)] transition-[transform,box-shadow,border-color,ring-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:ring-[#7CD4AA]/90 hover:shadow-[0_24px_50px_rgba(9,37,74,0.095),0_10px_24px_rgba(0,151,71,0.12),inset_0_1px_1px_rgba(255,255,255,0.98)]"
    >
      {/* Top Photograph Area with Organic Translucent Wave */}
      <div
        data-package-img-wrap={isInitiallyVisible ? 'initial' : 'offscreen'}
        className="relative h-[168px] sm:h-[176px] lg:h-[184px] 2xl:h-[192px] w-full overflow-hidden rounded-t-[23px] bg-[#E5F5EE] shrink-0"
      >
        <div
          data-package-img={isInitiallyVisible ? 'initial' : 'offscreen'}
          className="w-full h-full"
        >
          {pkg.image && (
            <ClinicImage
              src={pkg.image}
              alt={pkg.imageAlt}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              objectPosition={pkg.imagePosition ?? 'center center'}
            />
          )}
        </div>

        {/* Two-layer organic translucent mint-white wave matching Services glass cards */}
        <svg
          viewBox="0 0 360 62"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 right-0 w-full h-[46px] z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={waveGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#F6FDF9" stopOpacity="0.99" />
            </linearGradient>
          </defs>
          <path
            d="M0 24 C76 -2, 154 14, 226 35 C284 52, 328 42, 360 18 L360 62 L0 62 Z"
            fill="#CFEFE0"
            fillOpacity="0.56"
          />
          <path
            d="M0 32 C78 8, 152 24, 226 44 C284 58, 328 46, 360 27"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="1.5"
          />
          <path
            d="M0 34 C82 10, 156 26, 230 46 C286 60, 330 48, 360 30 L360 62 L0 62 Z"
            fill={`url(#${waveGradId})`}
          />
        </svg>
      </div>

      {/* Floating Category Icon Tile + Content + Outlined CTA */}
      <div className="relative z-20 px-5 pb-5 pt-0 flex flex-col flex-1">
        <div
          data-package-icon={isInitiallyVisible ? 'initial' : 'offscreen'}
          className="-mt-[36px] mb-3 w-12 h-12 rounded-[14px] bg-white/88 backdrop-blur-md border border-white/95 ring-1 ring-[#D4EFE2]/80 shadow-[0_10px_22px_rgba(0,151,71,0.12),0_3px_8px_rgba(9,37,74,0.05),inset_0_1px_1px_rgba(255,255,255,0.96)] flex items-center justify-center shrink-0 transition-[box-shadow,background-color,ring-color] duration-300 group-hover:bg-white group-hover:ring-[#8EDDB7] group-hover:shadow-[0_12px_26px_rgba(0,151,71,0.2)]"
        >
          {renderPackageIcon(pkg.icon)}
        </div>

        <h3 className="font-heading text-[17.5px] xl:text-[18.5px] font-bold text-[#09254A] leading-[1.26] tracking-[-0.02em] lg:min-h-[46px]">
          {pkg.title}
        </h3>
        <div
          aria-hidden="true"
          className="mt-1.5 mb-2.5 w-8 h-[2px] rounded-full bg-gradient-to-r from-[#009747] to-[#4ED18F]"
        />

        <p className="text-[13.5px] leading-[1.56] text-[#455C6B] flex-1">
          {pkg.description}
        </p>

        {/* Clean Outlined Green CTA Button */}
        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={() => onSelect(pkg.serviceValue)}
            aria-label={`View details for ${pkg.title}`}
            className="group/btn w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#009747]/45 bg-white/78 backdrop-blur-sm px-4 py-2.5 text-[13px] font-semibold text-[#008642] shadow-[0_4px_12px_rgba(0,151,71,0.06)] transition-all duration-300 hover:bg-[#009747] hover:border-[#009747] hover:text-white hover:shadow-[0_8px_20px_rgba(0,151,71,0.24)] cursor-pointer"
          >
            <span>{viewDetailsLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
};

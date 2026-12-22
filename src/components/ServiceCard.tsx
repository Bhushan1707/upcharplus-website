import React from 'react';
import {
  Activity,
  ArrowRight,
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
import type { ServiceCardItem } from '../config/siteContent';
import { ClinicImage } from './MedicalVisuals';

export function renderServiceBadgeIcon(icon: ServiceCardItem['icon'], sizeClass = 'w-7 h-7') {
  const cls = `${sizeClass} text-[#009747] stroke-[1.75]`;
  switch (icon) {
    case 'consultation':
      return <Stethoscope className={cls} />;
    case 'usg':
      return <ScanLine className={cls} />;
    case 'pathology':
      return <FlaskConical className={cls} />;
    case 'xray':
      return <Scan className={cls} />;
    case 'ecg':
      return <HeartPulse className={cls} />;
    case 'echo':
      return <Heart className={cls} />;
    case 'pft':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.5v6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path
            d="M12 9.5c-1.5 0-2.4-.9-3.6-1.4C6.6 7.4 5 8.8 4.4 11.4c-.6 2.6-.9 5.5-.2 7 .5 1.1 2 1.2 3.5.7 1.3-.4 2.5-1.1 2.7-2.6.2-1.8.2-4.6.2-6.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5c1.5 0 2.4-.9 3.6-1.4 1.8-.7 3.4.7 4 3.3.6 2.6.9 5.5.2 7-.5 1.1-2 1.2-3.5.7-1.3-.4-2.5-1.1-2.7-2.6-.2-1.8-.2-4.6-.2-6.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pharmacy':
      return <Pill className={cls} />;
    case 'daycare':
      return <BedDouble className={cls} />;
  }
}

function renderSubIcon(icon: ServiceCardItem['subFeatures'][number]['icon']) {
  const cls = 'w-[19px] h-[19px] text-[#009747] stroke-[1.75] shrink-0';
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={cls} />;
    case 'thermometer':
      return <Thermometer className={cls} />;
    case 'heartPulse':
      return <HeartPulse className={cls} />;
    case 'scan':
      return <ScanLine className={cls} />;
    case 'baby':
      return <Baby className={cls} />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} />;
    case 'testTube':
      return <TestTube2 className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'activity':
      return <Activity className={cls} />;
    case 'xray':
      return <Scan className={cls} />;
    case 'bone':
      return <Bone className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'gauge':
      return <Gauge className={cls} />;
    case 'lungs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.5v6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path
            d="M12 9.5c-1.5 0-2.4-.9-3.6-1.4C6.6 7.4 5 8.8 4.4 11.4c-.6 2.6-.9 5.5-.2 7 .5 1.1 2 1.2 3.5.7 1.3-.4 2.5-1.1 2.7-2.6.2-1.8.2-4.6.2-6.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5c1.5 0 2.4-.9 3.6-1.4 1.8-.7 3.4.7 4 3.3.6 2.6.9 5.5.2 7-.5 1.1-2 1.2-3.5.7-1.3-.4-2.5-1.1-2.7-2.6-.2-1.8-.2-4.6-.2-6.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'wind':
      return <Wind className={cls} />;
    case 'pill':
      return <Pill className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    case 'packageCheck':
      return <PackageCheck className={cls} />;
    case 'bedDouble':
      return <BedDouble className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'monitorCheck':
      return <MonitorCheck className={cls} />;
  }
}

interface ServiceCardProps {
  item: ServiceCardItem;
  index: number;
  isHighlighted?: boolean;
  onSelectService?: (serviceValue: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  item,
  index,
  isHighlighted = false,
  onSelectService,
}) => {
  const waveGradId = `svc-wave-front-${item.id}`;
  const isInitiallyVisible = index < 4;

  return (
    <article
      data-service-card={isInitiallyVisible ? 'initial' : 'offscreen'}
      data-service-id={item.id}
      className={`group relative h-full flex flex-col rounded-[26px] overflow-hidden border border-white/85 backdrop-blur-md bg-gradient-to-b from-white/82 via-[#F6FDF9]/86 to-[#E7F7EF]/90 shadow-[0_18px_44px_rgba(9,37,74,0.065),0_6px_18px_rgba(0,151,71,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-[transform,box-shadow,border-color,ring-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:ring-[#7CD4AA]/90 hover:shadow-[0_24px_54px_rgba(9,37,74,0.095),0_10px_26px_rgba(0,151,71,0.12),inset_0_1px_1px_rgba(255,255,255,0.98)] ${
        isHighlighted
          ? 'ring-2 ring-[#009747]/70 shadow-[0_22px_52px_rgba(0,151,71,0.15),inset_0_1px_1px_rgba(255,255,255,0.98)]'
          : 'ring-1 ring-[#C6E8D9]/65'
      }`}
    >
      {/* A. Top Landscape Photographic Area (~37% of card height) with Organic Wave Bottom */}
      <div
        data-service-img-wrap={isInitiallyVisible ? 'initial' : 'offscreen'}
        className="relative h-[176px] sm:h-[186px] lg:h-[196px] 2xl:h-[208px] w-full overflow-hidden rounded-t-[25px] bg-[#E5F5EE] shrink-0"
      >
        <div
          data-service-img={isInitiallyVisible ? 'initial' : 'offscreen'}
          className="w-full h-full"
        >
          <ClinicImage
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            objectPosition={item.imagePosition ?? 'center center'}
          />
        </div>

        {/* Two-layer organic translucent mint-white wave transition at bottom edge of photo */}
        <svg
          viewBox="0 0 480 78"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 right-0 w-full h-[50px] sm:h-[54px] z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={waveGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.91" />
              <stop offset="100%" stopColor="#F6FDF9" stopOpacity="0.98" />
            </linearGradient>
          </defs>
          <path
            d="M0 32 C95 -2, 200 18, 295 44 C372 65, 434 52, 480 24 L480 78 L0 78 Z"
            fill="#CFEFE0"
            fillOpacity="0.56"
          />
          <path
            d="M0 40 C98 10, 198 30, 296 54 C374 72, 436 58, 480 34"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="1.6"
          />
          <path
            d="M0 42 C102 12, 202 32, 300 56 C376 74, 438 60, 480 38 L480 78 L0 78 Z"
            fill={`url(#${waveGradId})`}
          />
        </svg>
      </div>

      {/* B & C. Floating Glass Icon Tile + Content Area + Feature Panel + View Details */}
      <div className="relative z-20 px-5 xl:px-5.5 pb-4 pt-0 flex flex-col flex-1">
        {/* Floating Glass Icon Tile overlapping image & content boundary */}
        <div
          data-service-icon={isInitiallyVisible ? 'initial' : 'offscreen'}
          className="-mt-[42px] mb-2.5 w-[58px] h-[58px] xl:w-[62px] xl:h-[62px] rounded-[16px] bg-white/86 backdrop-blur-md border border-white/95 ring-1 ring-[#D4EFE2]/75 shadow-[0_10px_24px_rgba(0,151,71,0.12),0_4px_10px_rgba(9,37,74,0.05),inset_0_1px_1px_rgba(255,255,255,0.96)] flex items-center justify-center shrink-0 transition-[box-shadow,border-color,background-color] duration-300 group-hover:bg-white/95 group-hover:ring-[#8EDDB7] group-hover:shadow-[0_14px_30px_rgba(0,151,71,0.2),0_4px_12px_rgba(9,37,74,0.06)]"
        >
          {renderServiceBadgeIcon(item.icon, 'w-6 h-6 xl:w-7 xl:h-7')}
        </div>

        {/* Service Title + Green Accent Underline */}
        <h3 className="font-heading text-[18px] xl:text-[19.5px] font-bold text-[#09254A] leading-[1.24] tracking-[-0.02em] lg:min-h-[46px]">
          {item.title}
        </h3>
        <div
          aria-hidden="true"
          className="mt-1.5 mb-2 w-9 h-[2.5px] rounded-full bg-gradient-to-r from-[#009747] to-[#4ED18F]"
        />

        {/* Short Description */}
        <p className="text-[13px] xl:text-[13.5px] leading-[1.52] text-[#455C6B] lg:min-h-[60px]">
          {item.description}
        </p>

        {/* Bottom Floating Glass Feature Panel + Subtle CTA */}
        <div
          data-service-panel={isInitiallyVisible ? 'initial' : 'offscreen'}
          className="mt-auto pt-3 flex flex-col gap-2.5"
        >
          <div className="rounded-[15px] bg-white/65 backdrop-blur-md border border-white/90 ring-1 ring-[#CDEADF]/65 shadow-[0_6px_18px_rgba(9,37,74,0.04),inset_0_1px_1px_rgba(255,255,255,0.95)] grid grid-cols-3 py-2.5 px-1 transition-[background-color,box-shadow,border-color] duration-300 group-hover:bg-white/84 group-hover:ring-[#B6E4D0]">
            {item.subFeatures.map((sf, sfIdx) => (
              <div
                key={sf.label}
                title={sf.label}
                data-service-feature-item={isInitiallyVisible ? 'initial' : 'offscreen'}
                className="relative flex flex-col items-center justify-start text-center gap-1 px-1"
              >
                {sfIdx > 0 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 w-px bg-gradient-to-b from-transparent via-[#CBE4DA] to-transparent"
                  />
                )}
                <span className="flex items-center justify-center h-5">
                  {renderSubIcon(sf.icon)}
                </span>
                <span className="text-[10.5px] xl:text-[11px] font-semibold text-[#0E2B4B] leading-[1.25]">
                  {sf.lines ? (
                    <>
                      <span className="block">{sf.lines[0]}</span>
                      <span className="block">{sf.lines[1]}</span>
                    </>
                  ) : (
                    sf.label
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => onSelectService?.(item.serviceValue)}
              aria-label={`View details for ${item.title}`}
              className="group/btn inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#008C45] hover:text-[#006F36] transition-colors duration-200 cursor-pointer"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

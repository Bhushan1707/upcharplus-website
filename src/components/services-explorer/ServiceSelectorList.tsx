import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import {
  SERVICE_MOTION,
  type HomeServiceItem,
} from '../../config/homeServicesData';
import { getAdjacentServiceId } from '../../utils/homeServicesUtils';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { ServiceSelectorIcon } from './ServiceExplorerIcons';

interface ServiceSelectorListProps {
  services: HomeServiceItem[];
  activeServiceId: string;
  selectorAriaLabel: string;
  selectorPanelRef: React.RefObject<HTMLDivElement | null>;
  onSelectService: (serviceId: string) => void;
}

export const ServiceSelectorList: React.FC<ServiceSelectorListProps> = ({
  services,
  activeServiceId,
  selectorAriaLabel,
  selectorPanelRef,
  onSelectService,
}) => {
  const desktopListRef = useRef<HTMLDivElement | null>(null);
  const desktopIndicatorRef = useRef<HTMLDivElement | null>(null);
  const desktopRowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const desktopInitializedRef = useRef(false);

  const mobileListRef = useRef<HTMLDivElement | null>(null);
  const mobileIndicatorRef = useRef<HTMLDivElement | null>(null);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileInitializedRef = useRef(false);

  const syncDesktopIndicator = useCallback(
    (animate: boolean) => {
      const indicator = desktopIndicatorRef.current;
      const targetRow = desktopRowRefs.current[activeServiceId];
      if (!indicator || !targetRow || targetRow.offsetHeight === 0) return;

      const top = targetRow.offsetTop;
      const height = targetRow.offsetHeight;

      if (!animate || prefersReducedMotion()) {
        gsap.set(indicator, { y: top, height, opacity: 1 });
        return;
      }

      gsap.to(indicator, {
        y: top,
        height,
        opacity: 1,
        duration: SERVICE_MOTION.duration.activeIndicator,
        ease: SERVICE_MOTION.easing.standard,
        overwrite: 'auto',
      });
    },
    [activeServiceId]
  );

  const syncMobileIndicator = useCallback(
    (animate: boolean) => {
      const indicator = mobileIndicatorRef.current;
      const targetTab = mobileTabRefs.current[activeServiceId];
      if (!indicator || !targetTab || targetTab.offsetWidth === 0) return;

      const left = targetTab.offsetLeft;
      const width = targetTab.offsetWidth;
      const height = targetTab.offsetHeight;

      if (!animate || prefersReducedMotion()) {
        gsap.set(indicator, { x: left, width, height, opacity: 1 });
        return;
      }

      gsap.to(indicator, {
        x: left,
        width,
        height,
        opacity: 1,
        duration: SERVICE_MOTION.duration.activeIndicator,
        ease: SERVICE_MOTION.easing.standard,
        overwrite: 'auto',
      });
    },
    [activeServiceId]
  );

  useLayoutEffect(() => {
    syncDesktopIndicator(desktopInitializedRef.current);
    desktopInitializedRef.current = true;
  }, [syncDesktopIndicator]);

  useLayoutEffect(() => {
    syncMobileIndicator(mobileInitializedRef.current);
    mobileInitializedRef.current = true;

    const list = mobileListRef.current;
    const targetTab = mobileTabRefs.current[activeServiceId];
    if (targetTab && list?.clientWidth) {
      list.scrollTo({
        left: targetTab.offsetLeft + (targetTab.offsetWidth - list.clientWidth) / 2,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }, [activeServiceId, syncMobileIndicator]);

  useEffect(() => {
    const handleResize = () => {
      syncDesktopIndicator(false);
      syncMobileIndicator(false);
    };

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;

    if (observer && desktopListRef.current) observer.observe(desktopListRef.current);
    if (observer && mobileListRef.current) observer.observe(mobileListRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [syncDesktopIndicator, syncMobileIndicator]);

  const handleDesktopKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextId: string | null = null;
    if (e.key === 'ArrowDown') {
      nextId = getAdjacentServiceId(activeServiceId, 'next', services);
    } else if (e.key === 'ArrowUp') {
      nextId = getAdjacentServiceId(activeServiceId, 'prev', services);
    } else if (e.key === 'Home') {
      nextId = getAdjacentServiceId(activeServiceId, 'first', services);
    } else if (e.key === 'End') {
      nextId = getAdjacentServiceId(activeServiceId, 'last', services);
    }

    if (nextId) {
      e.preventDefault();
      onSelectService(nextId);
      desktopRowRefs.current[nextId]?.focus();
    }
  };

  const handleMobileKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextId: string | null = null;
    if (e.key === 'ArrowRight') {
      nextId = getAdjacentServiceId(activeServiceId, 'next', services);
    } else if (e.key === 'ArrowLeft') {
      nextId = getAdjacentServiceId(activeServiceId, 'prev', services);
    } else if (e.key === 'Home') {
      nextId = getAdjacentServiceId(activeServiceId, 'first', services);
    } else if (e.key === 'End') {
      nextId = getAdjacentServiceId(activeServiceId, 'last', services);
    }

    if (nextId) {
      e.preventDefault();
      onSelectService(nextId);
      mobileTabRefs.current[nextId]?.focus({ preventScroll: true });
    }
  };

  return (
    <>
      {/* Mobile & Tablet Horizontal Scrollable Selector (above detail panel) */}
      <div className="lg:hidden">
        <div className="service-selector-panel p-2.5 rounded-[22px]">
          <div
            ref={mobileListRef}
            role="tablist"
            aria-label={selectorAriaLabel}
            aria-orientation="horizontal"
            className="relative flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
          >
            {/* Shared sliding green selection indicator for mobile */}
            <div
              ref={mobileIndicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0.5 rounded-[13px] bg-gradient-to-r from-[#00A859] via-[#009747] to-[#007D42] shadow-[0_8px_20px_rgba(0,151,71,0.26),inset_0_1px_0_rgba(255,255,255,0.26)] z-0 opacity-0 will-change-transform"
            />

            {services.map((service) => {
              const isSelected = service.id === activeServiceId;
              return (
                <button
                  key={`mobile-${service.id}`}
                  ref={(el) => {
                    mobileTabRefs.current[service.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="service-explorer-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectService(service.id)}
                  onKeyDown={handleMobileKeyDown}
                  className={`service-row-btn relative z-10 shrink-0 h-[44px] px-3.5 rounded-[13px] inline-flex items-center gap-2 text-[13.5px] font-medium whitespace-nowrap cursor-pointer ${
                    isSelected ? 'text-white' : 'text-[#0B2748]'
                  }`}
                >
                  <ServiceSelectorIcon
                    icon={service.icon}
                    className={`service-row-icon w-[18px] h-[18px] ${
                      isSelected ? 'text-white' : 'text-[#009747]'
                    }`}
                  />
                  <span>{service.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Right-Side Vertical 9-Service Selector (all 9 visible without scrolling) */}
      <div
        ref={selectorPanelRef}
        className="hidden lg:flex flex-col service-selector-panel p-3.5 xl:p-4 lg:h-full lg:min-h-[568px]"
      >
        {/* Subtle luminous top rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
        />

        <div
          ref={desktopListRef}
          role="tablist"
          aria-label={selectorAriaLabel}
          aria-orientation="vertical"
          data-testid="service-selector-list"
          className="relative flex-1 flex flex-col justify-between gap-[7px]"
        >
          {/* Shared Animated Selection Indicator sliding smoothly behind active row */}
          <div
            ref={desktopIndicatorRef}
            data-testid="service-active-indicator"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 rounded-[14px] bg-gradient-to-r from-[#00A859] via-[#009747] to-[#007D42] shadow-[0_10px_24px_rgba(0,151,71,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] z-0 opacity-0 will-change-transform"
          />

          {services.map((service) => {
            const isSelected = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                ref={(el) => {
                  desktopRowRefs.current[service.id] = el;
                }}
                id={`service-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="service-explorer-panel"
                tabIndex={isSelected ? 0 : -1}
                title={service.name}
                data-service-selector-row
                data-service-id={service.id}
                onClick={() => onSelectService(service.id)}
                onKeyDown={handleDesktopKeyDown}
                className={`service-row-btn relative z-10 w-full flex-1 min-h-[48px] px-3 xl:px-3.5 rounded-[14px] flex items-center justify-between gap-2 text-left cursor-pointer ${
                  isSelected ? 'text-white' : 'text-[#0B2748]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`service-row-icon w-7 h-7 rounded-[9px] flex items-center justify-center shrink-0 transition-colors duration-250 ${
                      isSelected
                        ? 'bg-white/18 text-white'
                        : 'bg-[#E9F8F0] text-[#009747]'
                    }`}
                  >
                    <ServiceSelectorIcon icon={service.icon} className="w-[17px] h-[17px]" />
                  </span>
                  <span className="text-[13px] xl:text-[13.5px] font-medium leading-tight tracking-[-0.012em] truncate">
                    {service.name}
                  </span>
                </span>

                <ChevronRight
                  className={`service-row-chevron w-4 h-4 shrink-0 ${
                    isSelected ? 'text-white/95' : 'text-[#73919F]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

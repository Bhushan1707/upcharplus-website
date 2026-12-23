import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_SERVICES_LIST, SERVICE_MOTION } from '../../config/homeServicesData';
import {
  HOME_SERVICES_SECTION_COPY_BY_LANG,
  getLocalizedHomeServices,
} from '../../config/homeServicesByLang';
import { useLanguage } from '../../context/LanguageContext';
import { getDefaultHomeService, getHomeServiceById } from '../../utils/homeServicesUtils';
import { prefersReducedMotion } from '../motion/MotionPrimitives';
import { getResponsiveImageProps } from '../MedicalVisuals';
import { ServiceDetailPanel } from './ServiceDetailPanel';
import { ServiceSelectorList } from './ServiceSelectorList';

gsap.registerPlugin(ScrollTrigger);

interface InteractiveServicesSectionProps {
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
  onViewServiceDetails: (route: string) => void;
}

export const InteractiveServicesSection: React.FC<InteractiveServicesSectionProps> = ({
  activeServiceId,
  onSelectService,
  onViewServiceDetails,
}) => {
  const { language } = useLanguage();
  const sectionCopy = HOME_SERVICES_SECTION_COPY_BY_LANG[language];
  const languageFont = language === 'en' ? '' : "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]";
  const orderedServices = useMemo(() => getLocalizedHomeServices(language), [language]);
  const defaultService = useMemo(
    () => getDefaultHomeService(orderedServices),
    [orderedServices]
  );

  const [displayedServiceId, setDisplayedServiceId] = useState(activeServiceId);
  const [previousServiceId, setPreviousServiceId] = useState<string | null>(null);
  const [transitionEpoch, setTransitionEpoch] = useState<number>(0);

  const displayedService = useMemo(
    () => getHomeServiceById(displayedServiceId, orderedServices) ?? defaultService,
    [displayedServiceId, orderedServices, defaultService]
  );
  const previousService = useMemo(
    () => (previousServiceId ? getHomeServiceById(previousServiceId, orderedServices) : null),
    [previousServiceId, orderedServices]
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const selectorPanelRef = useRef<HTMLDivElement | null>(null);
  const infoContainerRef = useRef<HTMLDivElement | null>(null);
  const incomingImageWrapRef = useRef<HTMLDivElement | null>(null);
  const incomingImageInnerRef = useRef<HTMLDivElement | null>(null);
  const sweepBeamRef = useRef<HTMLDivElement | null>(null);

  const displayedServiceIdRef = useRef(displayedServiceId);
  const exitTweenRef = useRef<gsap.core.Tween | null>(null);
  const enterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const sweepTweenRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    displayedServiceIdRef.current = displayedServiceId;
  }, [displayedServiceId]);

  // Preload the service photographs as the section comes near, so switching shows no blank frames
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const preloaded: HTMLImageElement[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        for (const service of HOME_SERVICES_LIST) {
          const { srcSet = '', sizes = '' } = getResponsiveImageProps(service.image);
          const img = new window.Image();
          img.sizes = sizes;
          img.srcset = srcSet;
          img.src = service.image;
          preloaded.push(img);
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const triggerGlassSweep = useCallback(() => {
    const beam = sweepBeamRef.current;
    if (!beam || prefersReducedMotion()) return;

    sweepTweenRef.current?.kill();
    const tl = gsap.timeline();
    tl.fromTo(
      beam,
      { xPercent: -120, opacity: 0 },
      {
        xPercent: 460,
        opacity: 0.9,
        duration: SERVICE_MOTION.duration.glassSweep,
        ease: 'power2.inOut',
      }
    ).to(
      beam,
      {
        opacity: 0,
        duration: 0.16,
        ease: 'power1.out',
      },
      `-=${0.2}`
    );
    sweepTweenRef.current = tl;
  }, []);

  useEffect(() => {
    const infoEl = infoContainerRef.current;
    const interruptedExit = exitTweenRef.current;
    interruptedExit?.kill();
    exitTweenRef.current = null;

    if (activeServiceId === displayedServiceIdRef.current) {
      if (interruptedExit && infoEl) {
        gsap.set(infoEl, { clearProps: 'transform,opacity' });
      }
      return;
    }

    // Finish the previous reveal so an interrupted animation leaves no inline styles behind.
    enterTimelineRef.current?.progress(1);
    triggerGlassSweep();

    if (prefersReducedMotion()) {
      setPreviousServiceId(null);
      setDisplayedServiceId(activeServiceId);
      return;
    }

    const commitSwap = () => {
      setPreviousServiceId(displayedServiceIdRef.current);
      setDisplayedServiceId(activeServiceId);
      setTransitionEpoch((prev) => prev + 1);
    };

    if (!infoEl) {
      commitSwap();
      return;
    }

    exitTweenRef.current = gsap.to(infoEl, {
      opacity: 0,
      y: -12,
      duration: SERVICE_MOTION.duration.exit,
      ease: SERVICE_MOTION.easing.exit,
      onComplete: () => {
        exitTweenRef.current = null;
        commitSwap();
      },
    });
  }, [activeServiceId, triggerGlassSweep]);

  // Cinematic Enter Timeline on Service Switch (Stages C, D, E, F, G — finishes in ~750–820ms)
  useLayoutEffect(() => {
    if (transitionEpoch === 0 || prefersReducedMotion()) return;

    const infoEl = infoContainerRef.current;
    const photoWrap = incomingImageWrapRef.current;
    const photoInner = incomingImageInnerRef.current;
    if (!infoEl) return;

    enterTimelineRef.current?.kill();

    const categoryEl = infoEl.querySelector('[data-detail-category]');
    const headingLines = infoEl.querySelectorAll('[data-detail-heading-line]');
    const underlineEl = infoEl.querySelector('[data-detail-underline]');
    const descriptionEl = infoEl.querySelector('[data-detail-description]');
    const highlightCards = infoEl.querySelectorAll('[data-detail-highlight]');
    const supportItems = infoEl.querySelectorAll('[data-detail-support]');
    const ctaButtons = infoEl.querySelectorAll('[data-detail-cta]');

    gsap.set(infoEl, { opacity: 1, y: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        enterTimelineRef.current = null;
        setPreviousServiceId(null);
      },
    });

    // Stage C: Directional image mask reveal + subtle scale settle (650ms, power3.out)
    if (photoWrap) {
      tl.fromTo(
        photoWrap,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: SERVICE_MOTION.duration.imageReveal,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'clipPath',
        },
        0
      );
    }

    if (photoInner) {
      tl.fromTo(
        photoInner,
        { scale: 1.08 },
        {
          scale: 1,
          duration: SERVICE_MOTION.duration.imageReveal,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform',
        },
        0
      );
    }

    // Category label & green underline
    if (categoryEl) {
      tl.fromTo(
        categoryEl,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform,opacity',
        },
        0.03
      );
    }

    // Stage D: Masked heading reveal (500ms, 70ms stagger, power4.out)
    if (headingLines.length) {
      tl.fromTo(
        headingLines,
        { yPercent: 105, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: SERVICE_MOTION.duration.heading,
          stagger: SERVICE_MOTION.stagger.headingLines,
          ease: SERVICE_MOTION.easing.heading,
          clearProps: 'transform,opacity',
        },
        0.06
      );
    }

    if (underlineEl) {
      tl.fromTo(
        underlineEl,
        { scaleX: 0, transformOrigin: 'left center', opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.36,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform,opacity',
        },
        0.12
      );
    }

    // Stage E: Description reveal (400ms, y: 16 -> 0)
    if (descriptionEl) {
      tl.fromTo(
        descriptionEl,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: SERVICE_MOTION.duration.description,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform,opacity',
        },
        0.16
      );
    }

    // Stage F: Three medical highlight cards (400ms, 90ms stagger, scale 0.96 -> 1)
    if (highlightCards.length) {
      tl.fromTo(
        highlightCards,
        { opacity: 0, y: 20, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: SERVICE_MOTION.duration.highlights,
          stagger: SERVICE_MOTION.stagger.highlights,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform,opacity',
        },
        0.22
      );
    }

    // Stage G: Supporting benefits + action buttons (350ms, 60ms stagger)
    const footerElements = [...Array.from(supportItems), ...Array.from(ctaButtons)];
    if (footerElements.length) {
      tl.fromTo(
        footerElements,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: SERVICE_MOTION.duration.buttons,
          stagger: SERVICE_MOTION.stagger.supporting,
          ease: SERVICE_MOTION.easing.standard,
          clearProps: 'transform,opacity',
        },
        0.34
      );
    }

    enterTimelineRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [transitionEpoch]);

  // Section 9: Scroll-Triggered Entrance Timeline (~1.4s total overlapping choreography, plays once)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector('[data-services-eyebrow]');
      const headingLines = section.querySelectorAll('[data-services-heading-line]');
      const subtitle = section.querySelector('[data-services-subtitle]');
      const detailPanel = detailPanelRef.current;
      const selectorPanel = selectorPanelRef.current;
      const photoReveal = section.querySelector('[data-explorer-photo-reveal]');
      const selectorRows = section.querySelectorAll('[data-service-selector-row]');
      const detailHeadingLines = section.querySelectorAll('[data-detail-heading-line]');
      const detailDescription = section.querySelector('[data-detail-description]');
      const detailHighlights = section.querySelectorAll('[data-detail-highlight]');
      const detailFooter = section.querySelectorAll('[data-detail-support], [data-detail-cta]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (headingLines.length) {
        tl.fromTo(
          headingLines,
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.08,
            ease: SERVICE_MOTION.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      const glassContainers = [detailPanel, selectorPanel].filter(Boolean);
      if (glassContainers.length) {
        tl.fromTo(
          glassContainers,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.28
        );
      }

      if (photoReveal) {
        tl.fromTo(
          photoReveal,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: SERVICE_MOTION.duration.imageReveal,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'clipPath',
          },
          0.36
        );
      }

      if (selectorRows.length) {
        tl.fromTo(
          selectorRows,
          { opacity: 0, x: 14 },
          {
            opacity: 1,
            x: 0,
            duration: 0.42,
            stagger: SERVICE_MOTION.stagger.serviceRows,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.38
        );
      }

      if (detailHeadingLines.length) {
        tl.fromTo(
          detailHeadingLines,
          { yPercent: 100, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.5,
            stagger: SERVICE_MOTION.stagger.headingLines,
            ease: SERVICE_MOTION.easing.heading,
            clearProps: 'transform,opacity',
          },
          0.48
        );
      }

      if (detailDescription) {
        tl.fromTo(
          detailDescription,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.58
        );
      }

      if (detailHighlights.length) {
        tl.fromTo(
          detailHighlights,
          { opacity: 0, y: 18, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: SERVICE_MOTION.stagger.highlights,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.68
        );
      }

      if (detailFooter.length) {
        tl.fromTo(
          detailFooter,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.05,
            ease: SERVICE_MOTION.easing.standard,
            clearProps: 'transform,opacity',
          },
          0.88
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => () => {
    exitTweenRef.current?.kill();
    sweepTweenRef.current?.kill();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="home-services-heading"
      lang={language}
      className={`relative scroll-mt-20 py-14 sm:py-16 lg:py-[72px] bg-gradient-to-b from-[#F5FCF9] via-[#EAF8F2] to-[#F4FBF8] overflow-x-clip ${languageFont}`}
    >
      {/* Subtle Organic Background Curves */}
      <svg
        viewBox="0 0 1600 780"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="explorerBgCurveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CBEEDF" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#E4F7EE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="explorerBgCurveBottom" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#C9ECDD" stopOpacity="0.54" />
            <stop offset="60%" stopColor="#E6F8F0" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 H580 C410 92, 240 135, 0 265 Z" fill="url(#explorerBgCurveTop)" />
        <path
          d="M0 228 C215 112, 460 58, 740 0"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="2"
        />
        <path
          d="M1040 0 H1600 V270 C1375 205, 1200 128, 1040 0 Z"
          fill="#DCF3E9"
          opacity="0.44"
        />
        <path
          d="M920 780 C1160 675, 1380 630, 1600 535 V780 Z"
          fill="url(#explorerBgCurveBottom)"
        />
      </svg>

      {/* Subtle Ambient Soft Mint Radial Glow Behind Panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[84%] max-w-[1360px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,151,71,0.08)_0%,rgba(126,216,174,0.05)_48%,transparent_76%)] z-0"
      />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-[72px] 2xl:px-[92px]">
        {/* Section 3: Centered Section Heading */}
        <div className="text-center max-w-[740px] mx-auto mb-9 sm:mb-10 lg:mb-11">
          <p
            data-services-eyebrow
            className="inline-flex items-center justify-center gap-2.5 text-[12px] font-bold tracking-[0.16em] uppercase text-[#009747]"
          >
            <span className="w-6 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
            <span>{sectionCopy.eyebrow}</span>
            <span className="w-6 h-[2px] rounded-full bg-[#009747]" aria-hidden="true" />
          </p>

          <h2
            id="home-services-heading"
            className="mt-3 font-heading text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.14] tracking-[-0.026em] text-[#09254A] [text-wrap:balance]"
          >
            <span className="heading-mask">
              <span data-services-heading-line className="heading-line">
                <span>{sectionCopy.headingNavy}</span>
                <span className="text-[#009747]">
                  {sectionCopy.headingGreen}
                </span>
              </span>
            </span>
          </h2>

          <p
            data-services-subtitle
            className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#4A6170]"
          >
            {sectionCopy.description}
          </p>
        </div>

        {/* Main Interactive Explorer: LEFT 68% Service Detail Panel | RIGHT 32% 9-Service Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] gap-5 lg:gap-6 items-stretch">
          {/* Mobile Horizontal Selector renders above detail panel on <lg screens */}
          <div className="order-1 lg:order-2 flex flex-col">
            <ServiceSelectorList
              services={orderedServices}
              activeServiceId={activeServiceId}
              selectorAriaLabel={sectionCopy.selectorAriaLabel}
              selectorPanelRef={selectorPanelRef}
              onSelectService={onSelectService}
            />
          </div>

          {/* Left 68% Frosted-Glass Service Detail Panel */}
          <div className="order-2 lg:order-1 flex flex-col">
            <ServiceDetailPanel
              service={displayedService}
              previousService={previousService}
              copy={sectionCopy}
              panelRef={detailPanelRef}
              infoContainerRef={infoContainerRef}
              incomingImageWrapRef={incomingImageWrapRef}
              incomingImageInnerRef={incomingImageInnerRef}
              sweepBeamRef={sweepBeamRef}
              onViewDetails={onViewServiceDetails}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

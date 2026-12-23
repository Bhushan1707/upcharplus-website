import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionConfig } from '../../config/motionConfig';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface HeadingLineDef {
  text: string;
  accent?: string;
  accentClassName?: string;
  suffixDot?: boolean;
  heartAccent?: boolean;
  className?: string;
}

interface AnimatedHeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  lines: HeadingLineDef[];
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  as = 'h2',
  lines,
  className = '',
  immediate = false,
  delay = 0,
}) => {
  const headingRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const innerLines = el.querySelectorAll('.heading-line');
      const heart = el.querySelector('.heading-heart');

      const config: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: motionConfig.duration.heading,
        stagger: motionConfig.stagger.headingLines,
        ease: motionConfig.easing.heading,
        delay,
      };

      if (!immediate) {
        config.scrollTrigger = {
          trigger: el,
          start: motionConfig.scroll.revealStart,
          once: true,
        };
      }

      gsap.fromTo(innerLines, { yPercent: 108, opacity: 0.01 }, config);

      if (heart) {
        gsap.fromTo(
          heart,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: delay + 0.35,
            ease: 'back.out(1.7)',
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: motionConfig.scroll.revealStart,
                    once: true,
                  },
                }),
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  const Tag = as;

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {/* The space keeps the lines apart for search engines and screen readers */}
          {index > 0 && ' '}
          <span className="heading-mask">
            <span className={`heading-line ${line.className ?? ''}`}>
              {line.text}
              {line.accent && <span className={line.accentClassName ?? 'text-[#009747]'}>{line.accent}</span>}
              {line.suffixDot && (
                <span className="text-[#FF4935]" aria-hidden="true">
                  .
                </span>
              )}
              {line.heartAccent && (
                <svg
                  viewBox="0 0 24 24"
                  className="heading-heart inline-block w-[0.34em] h-[0.34em] ml-1.5 -mt-1 align-baseline fill-[#FF4935]"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}
            </span>
          </span>
        </React.Fragment>
      ))}
    </Tag>
  );
};

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  immediate?: boolean;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  className = '',
  y = 28,
  delay = 0,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: motionConfig.duration.paragraph,
          delay,
          ease: motionConfig.easing.standard,
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: motionConfig.scroll.revealStart,
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [y, delay, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

interface RevealImageProps {
  children: React.ReactNode;
  className?: string;
  maskClassName?: string;
  immediate?: boolean;
  parallax?: boolean;
}

export const RevealImage: React.FC<RevealImageProps> = ({
  children,
  className = '',
  maskClassName = '',
  immediate = false,
  parallax = false,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const clip = clipRef.current;
    const inner = innerRef.current;
    if (!outer || !clip || !inner || prefersReducedMotion()) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const triggerConfig = immediate
        ? {}
        : {
            scrollTrigger: {
              trigger: outer,
              start: motionConfig.scroll.revealStart,
              once: true,
            },
          };

      gsap.fromTo(
        clip,
        { clipPath: 'inset(0 16% 0 0)', opacity: 0.25 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: motionConfig.duration.image,
          ease: motionConfig.easing.standard,
          clearProps: 'clipPath,opacity',
          ...triggerConfig,
        }
      );

      gsap.fromTo(
        inner,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.35,
          ease: motionConfig.easing.image,
          ...triggerConfig,
        }
      );

      if (parallax && !isMobile) {
        gsap.fromTo(
          inner,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: outer,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    }, outer);

    return () => ctx.revert();
  }, [immediate, parallax]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={clipRef} className={`w-full h-full ${maskClassName}`}>
        <div ref={innerRef} className="w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
};

interface ScrollTransformProps {
  children: React.ReactNode;
  className?: string;
  fromScale?: number;
  fromRotate?: number;
  fromY?: number;
}

export const ScrollTransform: React.FC<ScrollTransformProps> = ({
  children,
  className = '',
  fromScale = 0.92,
  fromRotate = -5,
  fromY = 28,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          scale: isMobile ? 0.96 : fromScale,
          rotation: isMobile ? fromRotate * 0.35 : fromRotate,
          y: isMobile ? 16 : fromY,
        },
        {
          scale: 1,
          rotation: 0,
          y: 0,
          ease: motionConfig.easing.scroll,
          scrollTrigger: {
            trigger: el,
            start: motionConfig.scroll.transformStart,
            end: motionConfig.scroll.transformEnd,
            scrub: motionConfig.scroll.scrub,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [fromScale, fromRotate, fromY]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
  stagger?: number;
  y?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  itemSelector = '[data-stagger-item]',
  stagger = motionConfig.stagger.cards,
  y = 34,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll(itemSelector);
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: motionConfig.duration.card,
          stagger,
          ease: motionConfig.easing.standard,
          scrollTrigger: {
            trigger: el,
            start: motionConfig.scroll.revealStart,
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [itemSelector, stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

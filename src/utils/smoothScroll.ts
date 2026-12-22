import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function initializeSmoothScroll(): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    return () => {};
  }

  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
  });

  activeLenis = lenis;

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const update = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(update);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(update);
    lenis.off('scroll', onScroll);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}

export function scrollToSection(href: string): void {
  const id = href.replace(/^#/, '');
  const target = document.getElementById(id);
  if (!target) return;

  const headerOffset = 80;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (activeLenis && !reducedMotion) {
    activeLenis.scrollTo(target, {
      offset: -headerOffset,
      duration: 1.05,
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }
}

export function scrollToTopImmediate(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

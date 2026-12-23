import { useEffect } from 'react';

let lockCount = 0;
let releaseLock: (() => void) | null = null;

/** True when an element between the touch target and the page can scroll in the swipe direction. */
function canScrollInside(target: EventTarget | null, deltaX: number, deltaY: number): boolean {
  const vertical = Math.abs(deltaY) >= Math.abs(deltaX);
  const delta = vertical ? deltaY : deltaX;

  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflow = vertical ? style.overflowY : style.overflowX;
    if (overflow === 'auto' || overflow === 'scroll') {
      const position = vertical ? node.scrollTop : node.scrollLeft;
      const max = vertical
        ? node.scrollHeight - node.clientHeight
        : node.scrollWidth - node.clientWidth;
      // A finger moving down/right (positive delta) scrolls towards the start.
      if (max > 0 && (delta > 0 ? position > 0 : position < max - 1)) return true;
    }
    node = node.parentElement;
  }
  return false;
}

function lockPageScroll(): () => void {
  // Lock <html>, not <body>: html has `overflow-x: clip`, so the browser ignores
  // body's overflow for the viewport and the page would keep scrolling.
  const root = document.documentElement;
  const { overflow, paddingRight } = root.style;
  const scrollbarWidth = window.innerWidth - root.clientWidth;
  root.style.overflow = 'hidden';
  if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;

  // Mobile browsers can still pan the page from a backdrop or a modal that is
  // at its scroll limit, so cancel swipes that nothing in the modal can use.
  let startX = 0;
  let startY = 0;
  const onTouchStart = (event: TouchEvent) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  };
  const onTouchMove = (event: TouchEvent) => {
    if (event.touches.length > 1 || !event.cancelable) return;
    const deltaX = event.touches[0].clientX - startX;
    const deltaY = event.touches[0].clientY - startY;
    if (!canScrollInside(event.target, deltaX, deltaY)) event.preventDefault();
  };
  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: false });

  return () => {
    root.style.overflow = overflow;
    root.style.paddingRight = paddingRight;
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('touchmove', onTouchMove);
  };
}

/**
 * Stops the page behind a modal from scrolling while `active` is true.
 * Add `data-lenis-prevent` to the modal root so Lenis leaves its wheel events alone.
 */
export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    lockCount += 1;
    if (lockCount === 1) releaseLock = lockPageScroll();

    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        releaseLock?.();
        releaseLock = null;
      }
    };
  }, [active]);
}

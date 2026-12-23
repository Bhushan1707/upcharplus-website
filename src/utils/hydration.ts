import gsap from 'gsap';

let isHydrating = false;

export function markHydration(): void {
  isHydrating = true;
}

/**
 * On the first, prerendered page the content is already visible when JavaScript starts.
 * Replaying entrance animations would hide it and fade it back in, so they are completed
 * at once. Scroll reveals, looping animations and later page changes are unaffected.
 */
export function finishEntranceAnimations(): void {
  if (!isHydrating) return;
  isHydrating = false;

  for (const animation of gsap.globalTimeline.getChildren(false, true, true)) {
    if (animation.scrollTrigger || animation.repeat() !== 0 || animation.duration() === 0) continue;
    animation.totalProgress(1);
  }
}

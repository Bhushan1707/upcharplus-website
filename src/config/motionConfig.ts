export const motionConfig = {
  duration: {
    heading: 0.95,
    paragraph: 0.72,
    image: 1.15,
    card: 0.82,
    feature: 0.62,
    button: 0.52,
    carousel: 0.7,
    accordion: 0.34,
    hover: 0.25,
  },
  stagger: {
    headingLines: 0.1,
    cards: 0.11,
    features: 0.08,
    navigation: 0.045,
  },
  easing: {
    heading: 'power4.out',
    standard: 'power3.out',
    image: 'power2.out',
    subtle: 'sine.inOut',
    scroll: 'none',
  },
  scroll: {
    revealStart: 'top 90%',
    transformStart: 'top 95%',
    transformEnd: 'top 38%',
    scrub: 0.8,
  },
} as const;

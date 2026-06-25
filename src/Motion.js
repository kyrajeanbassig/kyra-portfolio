// Shared Framer Motion primitives used across the whole site.
// Centralizing these means every section animates consistently.
// prefers-reduced-motion is handled once, site-wide, via
// <MotionConfig reducedMotion="user"> in App.jsx — no per-component logic needed.

export const EASE = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const fadeUpSmall = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

// Stagger container — children should use fadeUp/fadeUpSmall as their variant.
export const staggerContainer = (staggerAmount = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: staggerAmount,
      delayChildren,
    },
  },
});

// Page-level transition for AnimatePresence tab switching in App.jsx
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: EASE },
};

// Standard viewport setting for scroll-triggered reveals
export const viewportOnce = { once: true, margin: "-80px" };
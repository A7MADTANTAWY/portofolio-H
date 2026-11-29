// Single source of truth for every animation in the app.
export const EASE = [0.22, 1, 0.36, 1]

export const DURATION = {
  reveal: 0.6,
  fast: 0.3,
  hover: 0.25,
  tap: 0.2,
  count: 1.2,
  line: 0.8,
}

export const VIEWPORT = { once: true, amount: 0.2 }

const revealTransition = { duration: DURATION.reveal, ease: EASE }

export const variants = {
  stagger: {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
  },
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    show: (delay = 0) => ({ opacity: 1, y: 0, transition: { ...revealTransition, delay } }),
  },
  fadeIn: {
    hidden: { opacity: 0 },
    show: (delay = 0) => ({ opacity: 1, transition: { duration: DURATION.fast, ease: EASE, delay } }),
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.97 },
    show: (delay = 0) => ({ opacity: 1, scale: 1, transition: { ...revealTransition, delay } }),
  },
  chip: {
    hidden: { opacity: 0, y: 8 },
    show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE, delay } }),
  },
  line: {
    hidden: { pathLength: 0, opacity: 0 },
    show: (delay = 0) => ({ pathLength: 1, opacity: 1, transition: { duration: DURATION.line, ease: EASE, delay } }),
  },
}

export const hoverLift = { y: -4, transition: { duration: DURATION.hover, ease: EASE } }
export const tapPress = { scale: 0.98, transition: { duration: DURATION.tap, ease: EASE } }

export const backdrop = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.fast, ease: EASE } },
  exit: { opacity: 0, transition: { duration: DURATION.fast, ease: EASE } },
}

export const modalPanel = {
  hidden: { opacity: 0, scale: 0.98, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: revealTransition },
  exit: { opacity: 0, scale: 0.98, y: 8, transition: { duration: DURATION.fast, ease: EASE } },
}

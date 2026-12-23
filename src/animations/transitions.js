// Page and section transitions. The page change takes its time so the
// SeasonOne loading screen and the fade between pages feel calm, not rushed.

export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN = [0.4, 0, 1, 1]

export const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.32, ease: EASE_IN } },
}

export const reducedPageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
}

/** Hero entrance choreography. */
export const heroStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.075, delayChildren: 0.06 },
  },
}

export const heroItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
}

export const heroReveal = {
  hidden: { opacity: 0, y: '108%' },
  show: { opacity: 1, y: '0%', transition: { duration: 0.68, ease: EASE_OUT } },
}

/** Generic fade-up used for sections and lists. */
export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
}

export const staggerGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

// Card motion presets.

/** Velocity tilt — soft spring back to flat. */
export const tiltSpring = { stiffness: 190, damping: 20, mass: 0.6 }
export const TILT_PERSPECTIVE = 950

/** Liquid fill inside the favourite heart. */
export const liquidSpring = { type: 'spring', stiffness: 190, damping: 19, mass: 0.8 }

/** Skeleton to content handoff. */
export const handoff = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
}

/** Card enter for grid items. */
export const cardEnter = {
  hidden: { opacity: 0, y: 14 },
  show: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: Math.min(index, 8) * 0.035, ease: [0.22, 1, 0.36, 1] },
  }),
}

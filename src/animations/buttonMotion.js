// Button motion presets.

/** Subtle squash when a button is pressed. */
export const pressScale = 0.94
export const pressSpring = { type: 'spring', stiffness: 520, damping: 26, mass: 0.6 }

/** Magnetic pointer tracking. Movement is capped so it stays subtle. */
export const magneticSpring = { stiffness: 220, damping: 18, mass: 0.5 }
export const MAGNETIC_STRENGTH = 0.28
export const MAGNETIC_LIMIT = 10

/** Tap-pill glide in the navigation. */
export const pillSpring = { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }

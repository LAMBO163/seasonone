import { useId } from 'react'
import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { liquidSpring } from '../animations/cardMotion.js'
import { pressScale, pressSpring } from '../animations/buttonMotion.js'

const HEART_PATH =
  'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'

/**
 * Liquid Heart: the heart outline stays in place while red liquid rises inside
 * the heart shape (SVG clipPath + spring). Clicking again drains it.
 */
export default function FavouriteHeart({ active, onToggle, name = 'dish', className = '' }) {
  const rawId = useId()
  const clipId = `heart-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const reduceMotion = useReducedMotion()
  const liquidTransition = reduceMotion ? { duration: 0.15 } : liquidSpring

  return (
    <motion.button
      type="button"
      className={`heart-btn ${active ? 'is-active' : ''} ${className}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
      title={active ? 'Remove from favourites' : 'Add to favourites'}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onToggle()
      }}
      whileTap={{ scale: pressScale - 0.12 }}
      transition={pressSpring}
    >
      <svg className="heart-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId}>
            <path d={HEART_PATH} />
          </clipPath>
        </defs>

        <path d={HEART_PATH} className="heart-base" />

        <g clipPath={`url(#${clipId})`}>
          <motion.g
            initial={false}
            animate={{ y: active ? 0 : 27 }}
            transition={liquidTransition}
          >
            <rect x="-2" y="0" width="28" height="28" className="heart-liquid" />
            <motion.path
              d="M-10 0 Q -8 -1.6 -6 0 T -2 0 T 2 0 T 6 0 T 10 0 T 14 0 T 18 0 T 22 0 T 26 0 T 30 0"
              className="heart-wave"
              fill="none"
              animate={reduceMotion || !active ? undefined : { x: [0, -4] }}
              transition={
                reduceMotion || !active
                  ? undefined
                  : { duration: 0.9, repeat: Infinity, ease: 'linear' }
              }
            />
          </motion.g>
        </g>

        <path d={HEART_PATH} className="heart-edge" />
      </svg>
    </motion.button>
  )
}

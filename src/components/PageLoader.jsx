import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'

// Minimum time the branded loading screen stays up on each route change.
export const LOADER_MIN_MS = 1000

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/**
 * Progress bar with a percentage badge above the moving knob. The badge tilts
 * one way while the bar speeds up, then mirrors to the other side while it
 * slows down. It is upright at the start, middle and 100%.
 */
function LoaderProgress({ duration }) {
  const reduceMotion = useReducedMotion()
  const startRef = useRef(null)
  const trackRef = useRef(null)
  const percentRef = useRef(null)
  const fill = useMotionValue(0)
  const knobX = useMotionValue(0)
  const rotate = useMotionValue(0)

  useAnimationFrame((time) => {
    if (startRef.current === null) startRef.current = time
    const t = clamp((time - startRef.current) / Math.max(duration, 1), 0, 1)

    // Ease in-out so the bar speeds up in the middle and slows at the end.
    const eased = reduceMotion ? t : t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
    fill.set(eased)
    knobX.set(eased * (trackRef.current?.clientWidth ?? 0))
    if (percentRef.current) percentRef.current.textContent = String(Math.round(eased * 100))

    if (reduceMotion) {
      rotate.set(0)
      return
    }
    // Mirrored tilt: leans forward on the first half, backward on the second.
    const mirror = Math.sin(t * Math.PI * 2)
    const wobble = Math.sin(t * Math.PI * 8) * 2 * Math.sin(t * Math.PI)
    rotate.set(mirror * 20 + wobble)
  })

  return (
    <div className="loader-progress" aria-hidden="true">
      <div className="loader-progress__track" ref={trackRef}>
        <motion.span className="loader-progress__fill" style={{ scaleX: fill }} />
        <motion.span className="loader-progress__knob" style={{ x: knobX }}>
          <span className="loader-progress__badge-wrap">
            <motion.span className="loader-progress__badge" style={{ rotate }}>
              <span ref={percentRef}>0</span>
            </motion.span>
          </span>
        </motion.span>
      </div>
    </div>
  )
}

export default function PageLoader({ duration = LOADER_MIN_MS }) {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader__brand" aria-hidden="true">
        Season<span>One</span>
      </span>
      <LoaderProgress duration={duration} />
      <span className="sr-only">Loading page…</span>
    </div>
  )
}

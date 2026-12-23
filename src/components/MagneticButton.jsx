import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { useFinePointer } from '../hooks/useMediaQuery.js'
import {
  MAGNETIC_LIMIT,
  MAGNETIC_STRENGTH,
  magneticSpring,
  pressScale,
  pressSpring,
} from '../animations/buttonMotion.js'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/**
 * Primary button / link with:
 *  - magnetic pointer tracking (desktop only, capped movement)
 *  - toggle squash press feedback on every device
 */
export default function MagneticButton({
  to,
  href,
  state,
  children,
  className = '',
  magnetic = true,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}) {
  const finePointer = useFinePointer()
  const reduceMotion = useReducedMotion()
  const xRaw = useMotionValue(0)
  const yRaw = useMotionValue(0)
  const x = useSpring(xRaw, magneticSpring)
  const y = useSpring(yRaw, magneticSpring)
  const enabled = magnetic && finePointer && !reduceMotion && !disabled

  function handlePointerMove(event) {
    if (!enabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    xRaw.set(clamp(dx * MAGNETIC_STRENGTH, -MAGNETIC_LIMIT, MAGNETIC_LIMIT))
    yRaw.set(clamp(dy * MAGNETIC_STRENGTH, -MAGNETIC_LIMIT, MAGNETIC_LIMIT))
  }

  function resetPosition() {
    xRaw.set(0)
    yRaw.set(0)
  }

  const shared = {
    className,
    onClick,
    'aria-label': ariaLabel || undefined,
  }

  return (
    <motion.div
      className="magnetic"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      style={enabled ? { x, y } : undefined}
    >
      <motion.span
        className="magnetic__press"
        whileTap={disabled ? undefined : { scale: pressScale }}
        transition={pressSpring}
      >
        {to ? (
          <Link to={to} state={state} {...shared}>
            {children}
          </Link>
        ) : href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
            {children}
          </a>
        ) : (
          <button type={type} disabled={disabled} {...shared}>
            {children}
          </button>
        )}
      </motion.span>
    </motion.div>
  )
}

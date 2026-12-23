import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { useFinePointer } from '../hooks/useMediaQuery.js'
import { TILT_PERSPECTIVE, tiltSpring } from '../animations/cardMotion.js'

/**
 * Subtle 3D tilt that follows the pointer on mouse/trackpad devices.
 * Disabled on touch screens and when reduced motion is requested.
 */
export default function TiltCard({ children, className = '', maxTilt = 7 }) {
  const ref = useRef(null)
  const finePointer = useFinePointer()
  const reduceMotion = useReducedMotion()
  const enabled = finePointer && !reduceMotion

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const smoothX = useSpring(px, tiltSpring)
  const smoothY = useSpring(py, tiltSpring)
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt])

  function handlePointerMove(event) {
    if (!enabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function resetTilt() {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      ref={ref}
      className={`tilt-scene ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <motion.div
        className={`tilt-card ${enabled ? 'is-tilting' : ''}`}
        style={
          enabled
            ? { rotateX, rotateY, transformPerspective: TILT_PERSPECTIVE }
            : undefined
        }
      >
        {children}
      </motion.div>
    </div>
  )
}

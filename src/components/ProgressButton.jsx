import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, LoaderCircle, TriangleAlert } from 'lucide-react'
import { pressScale, pressSpring } from '../animations/buttonMotion.js'

/**
 * Progress button: IDLE -> CLICKED -> LOADING (real progress) -> SUCCESS.
 * Progress values come from the real action passed in `onAction(setProgress)`.
 * It never claims a booking is complete; success copy only describes the
 * action that actually happened (for example, opening WhatsApp).
 */
export default function ProgressButton({
  label,
  pendingLabel = 'Opening WhatsApp…',
  successLabel = 'WhatsApp opened',
  errorLabel = 'Could not open. Try again.',
  onAction,
  onBeforeAction,
  disabled = false,
  className = '',
}) {
  const [phase, setPhase] = useState('idle')
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function resetLater(delay = 2800) {
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setPhase('idle')
      setProgress(0)
    }, delay)
  }

  async function run() {
    if (disabled || phase === 'loading') return
    // Optional guard (for example form validation). Returning false cancels.
    if (onBeforeAction && onBeforeAction() === false) return
    window.clearTimeout(timerRef.current)
    setPhase('loading')
    setProgress(12)
    try {
      await onAction?.(setProgress)
      setProgress(100)
      setPhase('success')
      resetLater()
    } catch {
      setProgress(0)
      setPhase('error')
      resetLater(3200)
    }
  }

  const statusText =
    phase === 'loading'
      ? pendingLabel
      : phase === 'success'
        ? successLabel
        : phase === 'error'
          ? errorLabel
          : ''
  const isBusy = disabled || phase === 'loading'

  return (
    <motion.button
      type="button"
      className={`progress-btn ${className}`}
      data-phase={phase}
      onClick={run}
      disabled={isBusy}
      whileTap={isBusy ? undefined : { scale: pressScale }}
      transition={pressSpring}
    >
      <AnimatePresence initial={false} mode="wait">
        {phase === 'idle' && (
          <motion.span
            key="idle"
            className="progress-btn__content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <span>{label}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </motion.span>
        )}
        {phase === 'loading' && (
          <motion.span
            key="loading"
            className="progress-btn__content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <LoaderCircle size={16} className="progress-btn__spin" aria-hidden="true" />
            <span>{pendingLabel}</span>
          </motion.span>
        )}
        {phase === 'success' && (
          <motion.span
            key="success"
            className="progress-btn__content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <Check size={16} aria-hidden="true" />
            <span>{successLabel}</span>
          </motion.span>
        )}
        {phase === 'error' && (
          <motion.span
            key="error"
            className="progress-btn__content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <TriangleAlert size={16} aria-hidden="true" />
            <span>{errorLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>

      {phase === 'loading' && (
        <motion.span
          className="progress-btn__fill"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          aria-hidden="true"
        />
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {statusText}
      </span>
    </motion.button>
  )
}

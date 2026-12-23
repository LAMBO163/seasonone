import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { pressScale, pressSpring } from '../animations/buttonMotion.js'

function getTargetWidth() {
  if (typeof window === 'undefined') return 300
  return Math.max(176, Math.min(320, window.innerWidth - 108))
}

/**
 * Expandable search: compact icon first, then a smooth horizontal expansion
 * into an input. Keyboard: auto-focus on open, Escape closes, one action button
 * clears text first and closes when empty.
 */
export default function ExpandSearch({
  value,
  onChange,
  label = 'Search menu',
  placeholder = 'Search dishes…',
  id = 'menu-search',
}) {
  const [open, setOpen] = useState(false)
  const [width, setWidth] = useState(getTargetWidth)
  const inputRef = useRef(null)
  const triggerRef = useRef(null)
  const wasOpenRef = useRef(false)
  const reduceMotion = useReducedMotion()

  const expandTransition = reduceMotion
    ? { duration: 0.14 }
    : { type: 'spring', stiffness: 400, damping: 36, mass: 0.7 }

  useEffect(() => {
    if (!open) return undefined
    const handleResize = () => setWidth(getTargetWidth())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [open])

  // Focus the input on open; return focus to the trigger button on close.
  useEffect(() => {
    let timer
    if (open) {
      wasOpenRef.current = true
      const frame = requestAnimationFrame(() => inputRef.current?.focus())
      return () => cancelAnimationFrame(frame)
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false
      timer = window.setTimeout(
        () => triggerRef.current?.focus(),
        reduceMotion ? 10 : 190,
      )
    }
    return () => window.clearTimeout(timer)
  }, [open, reduceMotion])

  function openSearch() {
    setWidth(getTargetWidth())
    setOpen(true)
  }

  function closeSearch() {
    setOpen(false)
    if (value) onChange('')
  }

  function handleAction() {
    if (value) {
      onChange('')
      inputRef.current?.focus()
    } else {
      closeSearch()
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeSearch()
    }
  }

  return (
    <div className={`search ${open ? 'is-open' : ''}`} role="search">
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div
            key="field"
            className="search__field"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width, opacity: 1 }}
            exit={{
              width: 0,
              opacity: 0,
              transition: { duration: reduceMotion ? 0.08 : 0.16, ease: 'easeIn' },
            }}
            transition={expandTransition}
            onKeyDown={handleKeyDown}
          >
            <Search className="search__leading" size={17} aria-hidden="true" />
            <input
              ref={inputRef}
              id={id}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              className="search__input"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder={placeholder}
              aria-label={label}
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="button"
              className="search__action"
              onClick={handleAction}
              aria-label={value ? 'Clear search' : 'Close search'}
              title={value ? 'Clear search' : 'Close search'}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </motion.div>
        ) : (
          <motion.button
            ref={triggerRef}
            key="trigger"
            type="button"
            className="search__trigger"
            onClick={openSearch}
            aria-label="Open menu search"
            aria-expanded={open}
            aria-controls={id}
            whileTap={{ scale: pressScale }}
            transition={pressSpring}
          >
            <Search size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

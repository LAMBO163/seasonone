import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Shared modal shell for Menu quick view and the order tray.
 * Handles the portal, Escape, backdrop click, page scroll lock and the
 * shared fade/scale exit animation. Children receive `requestClose`.
 *
 * variant: 'center' (dish quick view) | 'drawer' (order tray)
 */
export default function MenuModal({ labelledBy, onClose, variant = 'center', children }) {
  const [closing, setClosing] = useState(false)
  const closingRef = useRef(false)
  const timerRef = useRef(0)

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onClose()
      return
    }
    closingRef.current = true
    setClosing(true)
    timerRef.current = window.setTimeout(() => onClose(), 200)
  }, [onClose])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') requestClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const page = document.querySelector('.page')
    const previousOverflow = page ? page.style.overflow : ''
    if (page) page.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (page) page.style.overflow = previousOverflow
    }
  }, [requestClose])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const modal = (
    <div
      className={`mm-modal mm-modal--${variant}${closing ? ' is-closing' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <div
        className="mm-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        {children(requestClose)}
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}

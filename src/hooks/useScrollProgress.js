import { useEffect } from 'react'
import { useMotionValue } from 'motion/react'
import { usePageScrollElement } from '../components/PageTransition.jsx'

/**
 * Scroll progress (0..1) of an element as it travels through the page
 * viewport. 0 = the element's top has just reached the bottom of the viewport,
 * 1 = the element's bottom has left the top of the viewport.
 *
 * Returns a MotionValue so scrolling does not re-render React.
 */
export default function useScrollProgress(targetRef) {
  const pageEl = usePageScrollElement()
  const progress = useMotionValue(0)

  useEffect(() => {
    if (!pageEl || !targetRef.current) return undefined
    let raf = 0

    const update = () => {
      raf = 0
      const el = targetRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const pageRect = pageEl.getBoundingClientRect()
      const travel = pageRect.height + rect.height
      if (travel <= 0) return
      const passed = pageRect.bottom - rect.top
      progress.set(Math.min(1, Math.max(0, passed / travel)))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    pageEl.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      pageEl.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pageEl, targetRef, progress])

  return progress
}

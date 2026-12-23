import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { pageVariants, reducedPageVariants } from '../animations/transitions.js'
import { observeReveals } from '../animations/animations.js'
import { useBrand } from './BrandLogo.jsx'

const PageScrollContext = createContext(null)

/** The scrolling element of the active page (null until mounted). */
export function usePageScrollElement() {
  return useContext(PageScrollContext)
}

/**
 * Shared page wrapper. It is also the internal scroll container for each page,
 * so the app keeps a viewport-based layout while no content is ever clipped.
 * It registers the scroll element with the logo system and exposes it to the
 * page for scroll-linked effects.
 */
export default function PageTransition({ children, className = '' }) {
  const reduce = useReducedMotion()
  const brand = useBrand()
  const pageRef = useRef(null)
  const [pageEl, setPageEl] = useState(null)

  const setRefs = useCallback((node) => {
    pageRef.current = node
    setPageEl(node)
  }, [])

  useLayoutEffect(() => {
    if (!brand) return undefined
    brand.registerPage(pageRef.current)
    return () => brand.registerPage(null)
  }, [brand])

  // Shared scroll-reveal engine: every page runs the same observer on its
  // own scrolling element. Cleanup runs on unmount or route change.
  useEffect(() => {
    if (!pageEl) return undefined
    return observeReveals(pageEl)
  }, [pageEl])

  return (
    <PageScrollContext.Provider value={pageEl}>
      <motion.div
        ref={setRefs}
        className={`page ${className}`}
        variants={reduce ? reducedPageVariants : pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </PageScrollContext.Provider>
  )
}

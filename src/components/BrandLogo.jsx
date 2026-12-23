import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'
import { Link, useLocation } from 'react-router-dom'
import useReducedMotion from '../hooks/useReducedMotion.js'

export const LOGO_SRC = '/images/brand/seasonone-logo.png'

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const lerp = (from, to, t) => from + (to - from) * t

const BrandContext = createContext(null)

export function useBrand() {
  return useContext(BrandContext)
}

/**
 * ONE SeasonOne logo for the whole app.
 *
 * The visible logo is a single fixed image (BrandOverlay). Two invisible
 * anchors hold the real layout boxes:
 *   - navbar anchor (left side of the header)
 *   - hero anchor (bottom-left of the homepage hero)
 *
 * On scroll, the logo is positioned by interpolating between the measured
 * hero box and the measured navbar box. The same element travels in both
 * directions and settles exactly on the navbar box, so there is no swap and no
 * second logo. On every route except the homepage it stays on the navbar box.
 */
export function BrandProvider({ children }) {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const reduceRef = useRef(reduceMotion)
  reduceRef.current = reduceMotion

  // Invisible layout anchors
  const heroRef = useRef(null)
  const navRef = useRef(null)
  // Visible logo element
  const logoRef = useRef(null)

  const scrollElRef = useRef(null)
  const layoutRef = useRef(null)
  const rafRef = useRef(0)

  const update = useCallback(() => {
    const layout = layoutRef.current
    if (!layout?.nav) return
    const logoEl = logoRef.current
    if (!logoEl) return
    const scrollEl = scrollElRef.current
    const scrollTop = scrollEl ? scrollEl.scrollTop : 0
    const pageTop = scrollEl ? scrollEl.getBoundingClientRect().top : 0

    const heroActive = Boolean(layout.hero)
    let p = 1
    if (heroActive) {
      const distance = Math.max(layout.hero.top - layout.nav.top, 1)
      p = clamp01(scrollTop / distance)
      // Reduced motion: no travelling, snap between hero and navbar.
      if (reduceRef.current) p = scrollTop > 2 ? 1 : 0
    }

    const start = layout.hero
    const end = layout.nav
    let x = end.left
    let y = end.top
    let scale = 1
    if (start && heroActive) {
      x = lerp(start.left, end.left, p)
      y = lerp(start.top - scrollTop + pageTop, end.top, p)
      scale = lerp(start.width / end.width, 1, p)
    }
    logoEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
    logoEl.style.visibility = 'visible'
  }, [])

  const measure = useCallback(() => {
    const navEl = navRef.current
    if (!navEl) {
      layoutRef.current = null
      return
    }
    const navRect = navEl.getBoundingClientRect()
    if (!navRect.width || !navRect.height) return

    const scrollEl = scrollElRef.current
    const scrollTop = scrollEl ? scrollEl.scrollTop : 0
    const pageTop = scrollEl ? scrollEl.getBoundingClientRect().top : 0

    const next = {
      nav: { left: navRect.left, top: navRect.top, width: navRect.width },
      hero: null,
    }

    const heroEl = heroRef.current
    if (scrollEl && heroEl) {
      const heroRect = heroEl.getBoundingClientRect()
      if (heroRect.width > 0 && heroRect.height > 0) {
        next.hero = {
          left: heroRect.left,
          top: heroRect.top - pageTop + scrollTop,
          width: heroRect.width,
        }
      }
    }

    layoutRef.current = next
    update()
  }, [update])

  const scheduleMeasure = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(measure)
  }, [measure])

  /** Called by PageTransition with the scrolling element of the active page. */
  const registerPage = useCallback(
    (el) => {
      const previous = scrollElRef.current
      if (previous && previous !== el) {
        previous.removeEventListener('scroll', update)
      }
      scrollElRef.current = el
      if (el) {
        el.addEventListener('scroll', update, { passive: true })
      }
      measure()
    },
    [measure, update],
  )

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    // Measure on resize and window load so the logo never sits on stale boxes.
    const onResize = () => measure()
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [measure])

  useEffect(() => {
    // Re-measure after a route change: the old page has left and the new
    // page (lazy loaded) may have different layout or anchors.
    scheduleMeasure()
    const timer = window.setTimeout(measure, 450)
    return () => {
      window.clearTimeout(timer)
    }
  }, [pathname, scheduleMeasure, measure])

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current)
      const el = scrollElRef.current
      if (el) el.removeEventListener('scroll', update)
    },
    [update],
  )

  const value = useMemo(
    () => ({
      heroRef,
      navRef,
      logoRef,
      registerPage,
      measure,
      scheduleMeasure,
    }),
    [registerPage, measure, scheduleMeasure],
  )

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>
}

/**
 * Invisible anchor that reserves the real logo box.
 * variant: 'hero' (large, bottom-left of the hero) or 'nav' (compact, header left)
 */
export function BrandAnchor({ variant = 'nav' }) {
  const brand = useBrand()
  if (!brand) return null

  const isHero = variant === 'hero'
  return (
    <span
      ref={isHero ? brand.heroRef : brand.navRef}
      className={`brand-anchor brand-anchor--${variant}`}
      aria-hidden="true"
    >
      <img className="brand-anchor__img" src={LOGO_SRC} alt="" draggable="false" />
    </span>
  )
}

/** The only visible SeasonOne logo. It travels between the hero and the navbar. */
export function BrandOverlay() {
  const brand = useBrand()
  const location = useLocation()
  const reduce = useReducedMotion()

  if (!brand) return null

  function handleClick(event) {
    if (location.pathname !== '/') return
    const page = document.querySelector('.stage .page')
    event.preventDefault()
    if (page && page.scrollTop > 0) {
      page.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <Link to="/" state={{ from: location.pathname }} className="brandmark" onClick={handleClick}>
      <img
        ref={brand.logoRef}
        className="brandmark__logo"
        src={LOGO_SRC}
        alt="SeasonOne Entertainment Café"
        draggable="false"
        decoding="async"
        onLoad={() => brand.measure()}
      />
    </Link>
  )
}

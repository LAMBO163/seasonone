/**
 * SeasonOne shared scroll-reveal engine (vanilla JS, used by every page).
 *
 * How it works:
 *  - Elements marked with data-reveal animate in once when they enter the
 *    page scroller. The optional data-delay="100" adds a stagger in ms.
 *  - IntersectionObserver watches with a safe threshold of 0.15.
 *  - A light scroll check catches very tall elements and elements that are
 *    already in view when they mount.
 *  - A MutationObserver picks up content added later (menu filters, offers).
 *  - Elements are revealed only once and then unobserved.
 *  - The CSS hidden state is gated by the .has-reveal class on <html>.
 *    This file adds that class only when the observer can run and the visitor
 *    has not asked for reduced motion. If the script fails, content is visible.
 *
 * Usage in a single-page app:
 *   const stop = observeReveals(pageScrollElement)
 *   ... on unmount: stop()
 */

const REVEAL_SELECTOR = '[data-reveal]'
const REVEALED_CLASS = 'is-revealed'
const ROOT_CLASS = 'has-reveal'
const THRESHOLD = 0.15
const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'
const MAX_DELAY_MS = 1200

function canObserve() {
  return (
    typeof window !== 'undefined' &&
    typeof document !== 'undefined' &&
    'IntersectionObserver' in window
  )
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(REDUCE_QUERY).matches
  )
}

function setRootFlag() {
  if (typeof document === 'undefined') return
  const active = canObserve() && !prefersReducedMotion()
  document.documentElement.classList.toggle(ROOT_CLASS, active)
}

function revealAllInDocument() {
  if (typeof document === 'undefined') return
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (!el.classList.contains(REVEALED_CLASS)) {
      el.style.setProperty('--reveal-delay', '0ms')
      el.classList.add(REVEALED_CLASS)
    }
  })
}

// Switch on the reveal CSS before the first paint. The class is removed when
// reduced motion is requested, which instantly shows all content.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  setRootFlag()
  if (typeof window.matchMedia === 'function') {
    const media = window.matchMedia(REDUCE_QUERY)
    const onPreferenceChange = () => {
      setRootFlag()
      if (prefersReducedMotion() || !canObserve()) revealAllInDocument()
    }
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onPreferenceChange)
    }
  }
}

function readDelayMs(el) {
  const value = Number.parseFloat(el.getAttribute('data-delay') || '0')
  if (!Number.isFinite(value) || value <= 0) return 0
  return Math.min(value, MAX_DELAY_MS)
}

/**
 * Watch one page scroller for reveal targets.
 * Returns a cleanup function that disconnects every observer and listener.
 */
export function observeReveals(scroller) {
  if (!scroller || typeof window === 'undefined') return () => {}

  const pending = new Set()
  let observer = null
  let mutationObserver = null
  let timer = 0
  let sweep = 0
  let lastRun = 0
  let disposed = false

  const reveal = (el) => {
    if (!pending.has(el)) return
    pending.delete(el)
    if (observer) observer.unobserve(el)
    el.classList.add(REVEALED_CLASS)
  }

  const revealPending = () => {
    Array.from(pending).forEach(reveal)
  }

  // No observer or reduced motion: show everything straight away.
  if (!canObserve() || prefersReducedMotion()) {
    scroller.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      el.classList.add(REVEALED_CLASS)
    })
    return () => {}
  }

  // An element counts as entered when 15% of it is visible. Very tall
  // elements use 15% of the viewport height so they can never stay hidden.
  const hasEntered = (el) => {
    const rect = el.getBoundingClientRect()
    const root = scroller.getBoundingClientRect()
    const viewHeight = scroller.clientHeight || window.innerHeight
    if (!viewHeight) return false
    // Already scrolled past (for example a fast scroll or a jump link):
    // reveal it so it can never stay hidden when scrolling back up.
    if (rect.bottom <= root.top) return true
    const overlap = Math.min(rect.bottom, root.bottom) - Math.max(rect.top, root.top)
    if (overlap <= 0) return false
    if (rect.height > viewHeight) return overlap >= viewHeight * THRESHOLD
    return overlap / Math.max(rect.height, 1) >= THRESHOLD
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= THRESHOLD) {
          reveal(entry.target)
        }
      })
    },
    { root: scroller, threshold: THRESHOLD },
  )

  // Safety sweep: while any target is still waiting, re-check it on a timer.
  // This covers paused animation frames and environments that skip scroll
  // events, so no section can stay invisible.
  const startSweep = () => {
    if (sweep || disposed) return
    sweep = window.setInterval(() => {
      if (disposed || pending.size === 0) {
        window.clearInterval(sweep)
        sweep = 0
        return
      }
      check()
    }, 400)
  }

  const prepare = (el) => {
    if (!(el instanceof Element)) return
    if (!el.matches(REVEAL_SELECTOR)) return
    if (pending.has(el) || el.classList.contains(REVEALED_CLASS)) return
    const delay = readDelayMs(el)
    if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`)
    pending.add(el)
    observer.observe(el)
    startSweep()
  }

  const prepareTree = (node) => {
    if (!(node instanceof Element)) return
    if (node.matches(REVEAL_SELECTOR)) prepare(node)
    node.querySelectorAll(REVEAL_SELECTOR).forEach(prepare)
  }

  const check = () => {
    if (disposed) return
    Array.from(pending).forEach((el) => {
      if (!el.isConnected) {
        pending.delete(el)
        observer.unobserve(el)
        return
      }
      if (hasEntered(el)) reveal(el)
    })
  }

  // Timer throttle instead of animation frames: this keeps working when
  // animation frames are paused, for example in a background tab.
  const scheduleCheck = () => {
    if (disposed) return
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    if (!timer && now - lastRun > 80) {
      lastRun = now
      check()
      return
    }
    if (timer) return
    timer = window.setTimeout(() => {
      timer = 0
      lastRun = typeof performance !== 'undefined' ? performance.now() : Date.now()
      check()
    }, 100)
  }

  scroller.querySelectorAll(REVEAL_SELECTOR).forEach(prepare)

  // Elements already in view (and later content added by React) are caught
  // by the observer, with this light scroll/resize check as a safety net.
  scroller.addEventListener('scroll', scheduleCheck, { passive: true })
  window.addEventListener('resize', scheduleCheck)

  if ('MutationObserver' in window) {
    mutationObserver = new MutationObserver((mutations) => {
      let changed = false
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes') {
          // React can reuse a node and add data-reveal later (for example a
          // loading skeleton that becomes the content state).
          prepare(mutation.target)
          changed = true
          return
        }
        mutation.addedNodes.forEach((node) => {
          prepareTree(node)
          changed = true
        })
      })
      if (changed) scheduleCheck()
    })
    mutationObserver.observe(scroller, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-reveal', 'data-delay'],
    })
  }

  // Check straight away so sections already in view reveal smoothly instead
  // of staying hidden until a scroll or observer callback arrives.
  check()

  return () => {
    disposed = true
    if (timer) window.clearTimeout(timer)
    if (sweep) window.clearInterval(sweep)
    scroller.removeEventListener('scroll', scheduleCheck)
    window.removeEventListener('resize', scheduleCheck)
    if (mutationObserver) mutationObserver.disconnect()
    if (observer) observer.disconnect()
    pending.clear()
  }
}

export default observeReveals

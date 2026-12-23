import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import { BrandOverlay, BrandProvider } from './components/BrandLogo.jsx'
import PageLoader, { LOADER_MIN_MS } from './components/PageLoader.jsx'
import { findNavItem } from './data/navigation.js'
import useReducedMotion from './hooks/useReducedMotion.js'

// Each page is its own chunk so images and code load only when needed.
// The same loader functions prefetch the page while the loading screen is up,
// so the page is ready before it mounts.
const PAGE_LOADERS = {
  '/': () => import('./pages/Home.jsx'),
  '/experience': () => import('./pages/Experience.jsx'),
  '/bunker': () => import('./pages/Bunker.jsx'),
  '/menu': () => import('./pages/Menu.jsx'),
  '/offers': () => import('./pages/Offers.jsx'),
  '/visit': () => import('./pages/Visit.jsx'),
}

const loadPage = (pathname) =>
  PAGE_LOADERS[pathname] ?? (() => import('./pages/NotFound.jsx'))

const Home = lazy(PAGE_LOADERS['/'])
const Experience = lazy(PAGE_LOADERS['/experience'])
const Bunker = lazy(PAGE_LOADERS['/bunker'])
const Menu = lazy(PAGE_LOADERS['/menu'])
const Offers = lazy(PAGE_LOADERS['/offers'])
const Visit = lazy(PAGE_LOADERS['/visit'])
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

/**
 * One loading screen per page change. It stays up until the minimum time has
 * passed AND the page code has loaded, then the page mounts straight away.
 * There is no second loader inside Suspense, so the progress runs once.
 */
function RouteLoaderGate({ pathname, children }) {
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 200 : LOADER_MIN_MS
  const [timerDone, setTimerDone] = useState(false)
  const [chunkDone, setChunkDone] = useState(false)

  useEffect(() => {
    let alive = true
    setTimerDone(false)
    setChunkDone(false)
    const timer = window.setTimeout(() => {
      if (alive) setTimerDone(true)
    }, duration)
    const markLoaded = () => {
      if (alive) setChunkDone(true)
    }
    loadPage(pathname)().then(markLoaded, markLoaded)
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [pathname, duration])

  if (!timerDone || !chunkDone) return <PageLoader duration={duration} />
  return <Suspense fallback={null}>{children}</Suspense>
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const item = findNavItem(location.pathname)
    document.title = item
      ? `${item.title} · SeasonOne`
      : 'SeasonOne · Netflix + College + Chill'
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <BrandProvider>
        <div className="app">
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>

          <BrandOverlay />
          <Navbar />

          <div className="stage" id="main-content" tabIndex={-1}>
            <AnimatePresence mode="wait" initial={false}>
              <Suspense key={location.pathname} fallback={null}>
                <RouteLoaderGate pathname={location.pathname}>
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/experience" element={<Experience />} />
                    <Route path="/bunker" element={<Bunker />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/offers" element={<Offers />} />
                    <Route path="/visit" element={<Visit />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </RouteLoaderGate>
              </Suspense>
            </AnimatePresence>
          </div>

          <div className="grain" aria-hidden="true" />
        </div>
      </BrandProvider>
    </MotionConfig>
  )
}

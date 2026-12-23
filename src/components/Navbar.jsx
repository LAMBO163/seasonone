import { useEffect, useLayoutEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/navigation.js'
import { pillSpring } from '../animations/buttonMotion.js'
import { useIsDesktop } from '../hooks/useMediaQuery.js'
import { BrandAnchor, useBrand } from './BrandLogo.jsx'

function BrandAnchors() {
  return (
    <span className="brand-anchors" aria-hidden="true">
      <BrandAnchor variant="nav" />
    </span>
  )
}

/**
 * Persistent navigation.
 * Desktop: left region (where the single logo settles), a genuinely centered
 *          pill with a sliding red active indicator, empty right region so the
 *          pill is centered on the viewport and never pushed by the logo.
 * Mobile:  compact header with a menu button and an accessible navigation panel.
 */
export default function Navbar() {
  const isDesktop = useIsDesktop()
  const location = useLocation()
  const from = location.pathname
  const brand = useBrand()
  const [open, setOpen] = useState(false)

  // The header anchors change when the layout switches between desktop and
  // mobile. Re-measure before paint so the logo stays on the new navbar box.
  useLayoutEffect(() => {
    brand?.measure()
  }, [brand, isDesktop])

  // Close the mobile panel on route change.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.search])

  // Close the mobile panel on Escape.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the panel if the viewport grows to the desktop layout.
  useEffect(() => {
    if (isDesktop) setOpen(false)
  }, [isDesktop])

  if (isDesktop) {
    return (
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__left">
            <BrandAnchors />
          </div>

          <nav className="nav-pill" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                state={{ from }}
                className={({ isActive }) => `nav-pill__link ${isActive ? 'is-active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill-desktop"
                        className="nav-pill__bg"
                        transition={pillSpring}
                      />
                    ) : null}
                    <span className="nav-pill__label">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__right" aria-hidden="true" />
        </div>
      </header>
    )
  }

  return (
    <>
      <header className="site-header site-header--mobile">
        <div className="site-header__inner site-header__inner--mobile">
          <div className="site-header__left">
            <BrandAnchors />
          </div>
          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav-panel"
            id="mobile-nav-panel"
            className="nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="nav-panel__nav" aria-label="Primary">
              {navItems.map((item, index) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/'}
                  state={{ from }}
                  className={({ isActive }) => `nav-panel__link ${isActive ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill-mobile"
                          className="nav-panel__bg"
                          transition={pillSpring}
                        />
                      ) : null}
                      <span className="nav-panel__index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span className="nav-panel__label">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="nav-panel__foot">
              <p className="nav-panel__tag">
                NETFLIX <i>+</i> COLLEGE <i>+</i> CHILL
              </p>
              <p className="nav-panel__note">Not just a café. Your own entertainment space.</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, BadgePercent } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import OfferCard from '../components/OfferCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import { isOfferActive } from '../lib/offers.js'

export default function Offers() {
  const location = useLocation()
  const wantsPreview = useMemo(
    () => new URLSearchParams(location.search).get('preview') === '1',
    [location.search],
  )
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({
    status: 'loading',
    offers: [],
    preview: false,
    hiddenExpired: 0,
  })

  useEffect(() => {
    let alive = true
    setState((previous) => ({ ...previous, status: 'loading' }))

    // Genuine loading: the offers data lives in its own chunk, loaded on demand.
    // The skeleton is visible while that chunk loads, then hands off to content.
    import('../data/offers.js')
      .then((mod) => {
        if (!alive) return
        const verified = Array.isArray(mod.offersData?.offers) ? mod.offersData.offers : []
        const usePreview = wantsPreview && verified.length === 0
        const source = usePreview ? mod.sampleOffers : verified
        const active = source.filter((offer) => isOfferActive(offer))
        setState({
          status: 'ready',
          offers: active,
          preview: usePreview,
          hiddenExpired: source.length - active.length,
        })
      })
      .catch(() => {
        if (alive) {
          setState({ status: 'error', offers: [], preview: false, hiddenExpired: 0 })
        }
      })

    return () => {
      alive = false
    }
  }, [wantsPreview, attempt])

  const isLoading = state.status === 'loading'

  return (
    <PageTransition className="offers-page">
      <div className="page__inner offers">
        <header className="offers-head">
          <div>
            <span className="eyebrow" data-reveal>
              05 · Offers
            </span>
            <h1 className="display display--xl" data-reveal data-delay="100">
              Live <span className="text-red">offers</span>
            </h1>
          </div>
          <p className="lede" data-reveal data-delay="200">
            Verified promotions from SeasonOne. Only offers that are approved and in date show up
            here.
          </p>
        </header>

        {state.preview && state.status === 'ready' ? (
          <div className="preview-ribbon" role="note">
            <span className="preview-ribbon__tag">Preview mode</span>
            <span>
              Sample offers only — not real SeasonOne promotions.
              {state.hiddenExpired > 0 ? ' Expired samples are hidden.' : ''}
            </span>
            <Link to="/offers" className="preview-ribbon__link">
              Exit preview
            </Link>
          </div>
        ) : null}

        <AnimatePresence mode="popLayout" initial={false}>
          {isLoading ? (
            <motion.div
              key="loading"
              className="offers-skeletons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
            >
              {[0, 1, 2].map((key) => (
                <SkeletonCard key={key} />
              ))}
              <span className="sr-only">Loading offers…</span>
            </motion.div>
          ) : state.status === 'error' ? (
            <motion.div
              key="error"
              className="empty-state offers-empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <span className="empty-state__icon">
                <BadgePercent size={24} aria-hidden="true" />
              </span>
              <h2 className="display display--lg">
                Offers could not <span className="text-red">load.</span>
              </h2>
              <p>Check your connection and try again.</p>
              <div className="empty-state__actions">
                <button
                  type="button"
                  className="btn btn--surface"
                  onClick={() => setAttempt((value) => value + 1)}
                >
                  Try again
                </button>
              </div>
            </motion.div>
          ) : state.offers.length > 0 ? (
            <motion.div
              key="offers"
              className="offers-grid"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {state.offers.map((offer, index) => (
                <div
                  key={offer.id}
                  className="card-reveal"
                  data-reveal
                  data-delay={(index % 3) * 100}
                >
                  <OfferCard offer={offer} sample={state.preview} />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="empty-state offers-empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <span className="empty-state__icon">
                <BadgePercent size={24} aria-hidden="true" />
              </span>
              <span className="eyebrow">Offers</span>
              <h2 className="display display--lg">
                No live offers <span className="text-red">right now.</span>
              </h2>
              <p>
                SeasonOne has not published any active promotions yet. Check back soon — or plan
                your visit and see what is on offer in person.
              </p>
              <div className="empty-state__actions">
                <MagneticButton to="/visit" state={{ from: '/offers' }} className="btn btn--primary">
                  Plan your visit
                  <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
                </MagneticButton>
                <MagneticButton to="/menu" state={{ from: '/offers' }} className="btn btn--ghost">
                  Explore the menu
                </MagneticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

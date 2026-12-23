import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Clapperboard } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import { BrandAnchor, useBrand } from '../components/BrandLogo.jsx'
import ShowcaseSection from '../components/ShowcaseSection.jsx'
import BookingEnquiry from '../components/BookingEnquiry.jsx'
import HomeOffers from '../components/HomeOffers.jsx'
import HomeVisit from '../components/HomeVisit.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { images, site } from '../data/siteContent.js'
import { showcaseSections } from '../data/showcase.js'
import { isOfferActive } from '../lib/offers.js'
import { heroItem, heroStagger } from '../animations/transitions.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

export default function Home() {
  const brand = useBrand()
  const reduceMotion = useReducedMotion()
  const bookingRef = useRef(null)
  const [bookingType, setBookingType] = useState('')
  const [offersState, setOffersState] = useState({ status: 'loading', offers: [] })

  // Measure the hero anchors before paint so the single logo starts in the hero.
  useLayoutEffect(() => {
    brand?.measure()
  }, [brand])

  useEffect(() => {
    let alive = true
    // Genuine loading: offers data lives in its own chunk. Only verified,
    // active offers are shown; preview samples never appear on the homepage.
    import('../data/offers.js')
      .then((mod) => {
        if (!alive) return
        const verified = Array.isArray(mod.offersData?.offers) ? mod.offersData.offers : []
        setOffersState({
          status: 'ready',
          offers: verified.filter((offer) => isOfferActive(offer)),
        })
      })
      .catch(() => {
        if (alive) setOffersState({ status: 'error', offers: [] })
      })
    return () => {
      alive = false
    }
  }, [])

  // Section CTA -> booking enquiry form: presets the event type, scrolls the
  // page to the form and focuses the first field.
  const startEnquiry = useCallback(
    (type) => {
      setBookingType(type)
      const section = bookingRef.current
      if (section) {
        section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      }
      window.setTimeout(
        () => {
          document.getElementById('booking-name')?.focus({ preventScroll: true })
        },
        reduceMotion ? 0 : 480,
      )
    },
    [reduceMotion],
  )

  return (
    <PageTransition className="home-page">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__bg">
          <PhotoSlot
            photo={images.heroHome}
            priority
            tone="hero"
            tag="compact"
            className="hero__photo"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <motion.div
          className="hero__content"
          variants={heroStagger}
          initial="hidden"
          animate="show"
        >
          <motion.p className="hero__meta" variants={heroItem}>
            <span className="eyebrow">
              {site.city} · {site.region}
            </span>
            <span className="hero__meta-note">Entertainment café</span>
          </motion.p>

          <h1 id="home-title" className="sr-only">
            SeasonOne — Netflix + College + Chill. Entertainment café in Charni Road, Mumbai.
          </h1>

          <div className="hero__bottom">
            {/* Invisible anchors reserve the large bottom-left wordmark box.
                The single visible logo travels from here into the navbar. */}
            <div className="hero__brand-slot" aria-hidden="true">
              <BrandAnchor variant="hero" />
            </div>

            <motion.p className="hero__promise" variants={heroItem}>
              Not just a café. <strong>Your own entertainment space.</strong>
            </motion.p>

            <motion.div className="hero__actions" variants={heroItem}>
              <MagneticButton
                to="/menu"
                state={{ from: '/', intent: 'explore-menu' }}
                className="btn btn--primary btn--lg"
              >
                Explore Menu
                <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                to="/experience"
                state={{ from: '/' }}
                className="btn btn--ghost btn--lg"
              >
                <Clapperboard className="btn__icon" size={18} aria-hidden="true" />
                The Experience
              </MagneticButton>
            </motion.div>

          </div>
        </motion.div>

        <motion.div
          className="hero__ticker"
          aria-hidden="true"
          variants={heroItem}
          initial="hidden"
          animate="show"
        >
          <div className="ticker__track">
            {[0, 1, 2, 3, 4, 5].map((group) => (
              <div className="ticker__group" key={group}>
                {site.vibes.map((vibe) => (
                  <span key={vibe}>
                    {vibe}
                    <em>+</em>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <div className="home-flow">
        {showcaseSections.map((item, index) => (
          <ShowcaseSection key={item.id} item={item} index={index} onEnquire={startEnquiry} />
        ))}

        <section
          id="book"
          ref={bookingRef}
          className="booking-section"
          aria-labelledby="booking-title"
        >
          <BookingEnquiry eventType={bookingType} onEventTypeChange={setBookingType} />
        </section>

        <HomeOffers state={offersState} />
        <HomeVisit />
        <SiteFooter />
      </div>
    </PageTransition>
  )
}

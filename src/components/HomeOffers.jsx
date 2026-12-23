import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgePercent } from 'lucide-react'
import OfferCard from './OfferCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'
import MagneticButton from './MagneticButton.jsx'

/** Homepage offers section. Shows only verified, active offers. */
export default function HomeOffers({ state }) {
  const loading = state.status === 'loading'
  const offers = state.offers || []

  return (
    <section className="home-section home-offers" aria-labelledby="home-offers-title">
      <div className="home-section__inner">
        <header className="home-section__head">
          <div>
            <span className="eyebrow" data-reveal>
              Live offers
            </span>
            <h2 id="home-offers-title" className="display display--xl" data-reveal data-delay="100">
              What&apos;s on <span className="text-red">offer.</span>
            </h2>
          </div>
          <p className="lede" data-reveal data-delay="200">
            Verified SeasonOne promotions. Only offers that are approved and in date show up here.
          </p>
        </header>

        {loading ? (
          <div className="home-offers__grid" role="status" aria-live="polite">
            {[0, 1].map((key) => (
              <SkeletonCard key={key} />
            ))}
            <span className="sr-only">Loading offers…</span>
          </div>
        ) : offers.length > 0 ? (
          <>
            <div className="home-offers__grid">
              {offers.slice(0, 3).map((offer, index) => (
                <div
                  key={offer.id}
                  className="card-reveal"
                  data-reveal
                  data-delay={Math.min(index, 3) * 100}
                >
                  <OfferCard offer={offer} />
                </div>
              ))}
            </div>
            <div className="home-section__more" data-reveal data-delay="200">
              <MagneticButton to="/offers" state={{ from: '/' }} className="btn btn--ghost">
                See all offers
                <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
              </MagneticButton>
            </div>
          </>
        ) : (
          <div className="home-offers__empty" data-reveal>
            <BadgePercent size={20} aria-hidden="true" />
            <p>
              {state.status === 'error'
                ? 'Offers could not load right now.'
                : 'No live offers right now. Check back soon — or explore the menu and plan your visit.'}
            </p>
            <Link to="/offers" className="text-link">
              Visit the Offers page
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

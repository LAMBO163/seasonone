import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import { business, images } from '../data/siteContent.js'
import { pressSpring } from '../animations/buttonMotion.js'
import {
  getAddressLines,
  getDirectionsUrl,
  getHours,
  getPhoneUrl,
  getWhatsAppUrl,
  isReady,
  isWhatsAppDirect,
} from '../lib/contact.js'

function ExternalAction({ href, children, className = '', external = true, variant = 'default' }) {
  return (
    <motion.a
      href={href}
      className={`contact-action contact-action--${variant} ${className}`}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1 }}
      transition={pressSpring}
    >
      {children}
    </motion.a>
  )
}

export default function Visit() {
  const addressLines = getAddressLines()
  const phoneUrl = getPhoneUrl()
  const phoneDisplay = isReady(business.phone.display) ? business.phone.display : null
  const hours = getHours()
  const directionsUrl = getDirectionsUrl()
  const whatsappDirect = isWhatsAppDirect()
  const whatsappUrl = getWhatsAppUrl('Hi SeasonOne! I would like to know more about visiting.')

  return (
    <PageTransition className="visit-page">
      <div className="page__inner visit">
        <header className="visit-head">
          <span className="eyebrow" data-reveal>
            06 · Visit us
          </span>
          <h1 className="display display--xl" data-reveal data-delay="100">
            Find your <span className="text-red">flex.</span>
          </h1>
          <p className="lede" data-reveal data-delay="200">
            SeasonOne is an entertainment café in Charni Road, Mumbai. Come for OTT on screen,
            food and drinks, and the upper-level bunker.
          </p>
        </header>

        <div className="visit-grid">
          <div className="visit-left">
            <div className="visit-media" data-reveal="left">
              <PhotoSlot
                photo={images.visitExterior}
                tone="red"
                className="visit-photo visit-photo--main"
                sizes="(max-width: 960px) 92vw, 46vw"
              >
                <span className="visit-photo__shade" aria-hidden="true" />
              </PhotoSlot>
              <div
                className="visit-photo visit-photo--float visit-logo-box"
                aria-label="SeasonOne Entertainment Café"
              >
                <img
                  className="visit-logo-box__img"
                  src="/images/brand/seasonone-logo.png"
                  alt="SeasonOne Entertainment Café"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </div>
            </div>
            <ul className="visit-facts" aria-label="What you will find at SeasonOne">
              <li data-reveal>OTT entertainment</li>
              <li data-reveal data-delay="100">
                Upper-level bunker
              </li>
              <li data-reveal data-delay="200">
                4 bean-bag spaces
              </li>
              <li data-reveal data-delay="300">
                Chess · Ludo · UNO
              </li>
              <li data-reveal data-delay="400">
                Food &amp; beverages
              </li>
            </ul>
          </div>

          <div className="visit-cards">
            <article className="contact-card" data-reveal>
              <div className="contact-card__head">
                <span className="contact-card__icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <h2 className="contact-card__title">Address</h2>
              </div>
              {addressLines.length > 0 ? (
                <address className="contact-card__value">
                  {addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              ) : (
                <p className="contact-card__value">
                  {business.area}
                  <span className="contact-card__pending">
                    The full street address is being confirmed with the café.
                  </span>
                </p>
              )}
              <ExternalAction href={directionsUrl} variant="primary">
                <Navigation size={15} aria-hidden="true" />
                <span>Get directions</span>
                <ArrowUpRight size={15} className="contact-action__arrow" aria-hidden="true" />
              </ExternalAction>
              {isReady(business.maps.placeUrl) ? null : (
                <p className="contact-card__note">
                  Opens Google Maps directions to SeasonOne, Charni Road, Mumbai.
                </p>
              )}
            </article>

            <article className="contact-card" data-reveal data-delay="100">
              <div className="contact-card__head">
                <span className="contact-card__icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <h2 className="contact-card__title">Call</h2>
              </div>
              {phoneUrl ? (
                <>
                  <p className="contact-card__value">{phoneDisplay}</p>
                  <ExternalAction href={phoneUrl} external={false}>
                    <Phone size={15} aria-hidden="true" />
                    <span>Call SeasonOne</span>
                    <ArrowUpRight size={15} className="contact-action__arrow" aria-hidden="true" />
                  </ExternalAction>
                </>
              ) : (
                <>
                  <p className="contact-card__value">
                    Phone number
                    <span className="contact-card__pending">
                      The verified phone number is being confirmed.
                    </span>
                  </p>
                  <span className="contact-action contact-action--disabled" aria-disabled="true">
                    <Phone size={15} aria-hidden="true" />
                    <span>Call — number pending</span>
                  </span>
                </>
              )}
            </article>

            <article className="contact-card" data-reveal data-delay="200">
              <div className="contact-card__head">
                <span className="contact-card__icon">
                  <MessageCircle size={18} aria-hidden="true" />
                </span>
                <h2 className="contact-card__title">WhatsApp</h2>
              </div>
              <p className="contact-card__value">
                Message the café with your enquiry ready to send.
              </p>
              <ExternalAction href={whatsappUrl} variant="whatsapp">
                <MessageCircle size={15} aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} className="contact-action__arrow" aria-hidden="true" />
              </ExternalAction>
              <p className="contact-card__note">
                {whatsappDirect
                  ? 'Opens a direct chat with SeasonOne on WhatsApp.'
                  : 'The official WhatsApp number is being confirmed. This opens WhatsApp with your message ready to send.'}
              </p>
            </article>

            <article className="contact-card" data-reveal data-delay="300">
              <div className="contact-card__head">
                <span className="contact-card__icon">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <h2 className="contact-card__title">Opening hours</h2>
              </div>
              {hours.length > 0 ? (
                <ul className="hours-list">
                  {hours.map((entry) => (
                    <li key={`${entry.days}-${entry.time}`}>
                      <span>{entry.days}</span>
                      <strong>{entry.time}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="contact-card__value">
                  Business hours
                  <span className="contact-card__pending">
                    Opening hours are being confirmed with the café.
                  </span>
                </p>
              )}
              <p className="contact-card__note">
                Confirmed hours will be listed here as soon as they are approved.
              </p>
            </article>
          </div>
        </div>

        <footer className="visit-foot" data-reveal>
          <p className="display display--md">
            Charni Road&apos;s entertainment café. <span className="text-red">Come hang out.</span>
          </p>
          <MagneticButton to="/bunker" state={{ from: '/visit' }} className="btn btn--ghost">
            Explore the bunker
            <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
          </MagneticButton>
        </footer>
      </div>
    </PageTransition>
  )
}

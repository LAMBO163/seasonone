import { ArrowUpRight, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'
import { business } from '../data/siteContent.js'
import {
  getAddressLines,
  getDirectionsUrl,
  getHours,
  getPhoneUrl,
  getWhatsAppUrl,
  isReady,
  isWhatsAppDirect,
} from '../lib/contact.js'

/** Homepage visit / contact section. Uses the same verified data as the Visit page. */
export default function HomeVisit() {
  const addressLines = getAddressLines()
  const phoneUrl = getPhoneUrl()
  const phoneDisplay = isReady(business.phone.display) ? business.phone.display : null
  const hours = getHours()
  const directionsUrl = getDirectionsUrl()
  const direct = isWhatsAppDirect()
  const whatsappUrl = getWhatsAppUrl('Hi SeasonOne! I would like to plan a visit or ask about a booking.')

  return (
    <section className="home-section home-visit" aria-labelledby="home-visit-title">
      <div className="home-section__inner">
        <header className="home-section__head">
          <div>
            <span className="eyebrow" data-reveal>
              Visit SeasonOne
            </span>
            <h2 id="home-visit-title" className="display display--xl" data-reveal data-delay="100">
              Find your <span className="text-red">flex.</span>
            </h2>
          </div>
          <p className="lede" data-reveal data-delay="200">
            SeasonOne is an entertainment café in Charni Road, Mumbai. Come for OTT on screen,
            food and drinks, games and the upper-level bunker.
          </p>
        </header>

        <div className="home-visit__grid">
          <article className="home-visit__card" data-reveal>
            <h3 className="home-visit__title">
              <MapPin size={20} aria-hidden="true" />
              Find SeasonOne
            </h3>
            {addressLines.length > 0 ? (
              <address className="home-visit__area">
                {addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            ) : (
              <p className="home-visit__area">
                {business.area}
                <span className="home-visit__pending">
                  The full street address is being confirmed with the café.
                </span>
              </p>
            )}
            <ul className="visit-facts" aria-label="What you will find at SeasonOne">
              <li>OTT entertainment</li>
              <li>Upper-level bunker</li>
              <li>4 bean-bag spaces</li>
              <li>Chess · Ludo · UNO</li>
              <li>Food &amp; beverages</li>
            </ul>
            <div className="home-visit__actions">
              <a
                className="contact-action contact-action--primary"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>Get directions</span>
                <ArrowUpRight size={15} className="contact-action__arrow" aria-hidden="true" />
              </a>
              <MagneticButton to="/visit" state={{ from: '/' }} className="btn btn--ghost">
                Visit page
              </MagneticButton>
            </div>
          </article>

          <article className="home-visit__card" data-reveal data-delay="100">
            <h3 className="home-visit__title">
              <MessageCircle size={20} aria-hidden="true" />
              Talk to us
            </h3>
            <ul className="home-visit__rows">
              <li className="home-visit__row">
                <span>WhatsApp</span>
                <strong>{direct ? 'Direct chat available' : 'Number pending confirmation'}</strong>
              </li>
              <li className="home-visit__row">
                <span>Phone</span>
                <strong>{phoneUrl ? phoneDisplay : 'Number pending confirmation'}</strong>
              </li>
              <li className="home-visit__row">
                <span>Opening hours</span>
                <strong>
                  {hours.length > 0
                    ? hours.map((entry) => `${entry.days} ${entry.time}`).join(' · ')
                    : 'Hours pending confirmation'}
                </strong>
              </li>
            </ul>
            <div className="home-visit__actions">
              <a
                className="contact-action contact-action--whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} className="contact-action__arrow" aria-hidden="true" />
              </a>
              {phoneUrl ? (
                <a className="contact-action" href={phoneUrl}>
                  <Phone size={15} aria-hidden="true" />
                  <span>Call SeasonOne</span>
                </a>
              ) : null}
            </div>
            <p className="contact-card__note">
              {direct
                ? 'Opens a chat with SeasonOne on WhatsApp.'
                : 'The official WhatsApp number is being confirmed. This opens WhatsApp with your message ready to send.'}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

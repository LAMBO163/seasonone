import { BadgePercent, CalendarClock } from 'lucide-react'
import TiltCard from './TiltCard.jsx'
import ProgressButton from './ProgressButton.jsx'
import { formatDate, getWhatsAppUrl, isWhatsAppDirect } from '../lib/contact.js'

/**
 * Offer card with a ticket-style cut, validity date and WhatsApp enquiry action.
 * The progress button drives a real operation: opening WhatsApp and copying the
 * prepared message. It never claims a booking has been confirmed.
 */
export default function OfferCard({ offer, sample = false }) {
  const validUntil = formatDate(offer.validUntil)
  const direct = isWhatsAppDirect()
  const message = `Hi SeasonOne! I'd like to know more about the offer: ${offer.title}.`

  async function handleEnquiry(setProgress) {
    // Open WhatsApp synchronously inside the click so popup blockers allow it.
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setProgress(55)
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message)
      }
    } catch {
      // Clipboard is optional; WhatsApp still opens.
    }
    setProgress(85)
  }

  return (
    <TiltCard className="offer-card-scene" maxTilt={6}>
      <article className={`offer-card ${sample ? 'is-sample' : ''}`}>
        {sample ? (
          <span className="offer-card__sample" aria-hidden="true">
            Sample preview
          </span>
        ) : null}

        <div className="offer-card__top">
          <span className="offer-card__badge">
            <BadgePercent size={14} aria-hidden="true" />
            {offer.badge || 'Offer'}
          </span>
          {validUntil ? (
            <span className="offer-card__valid">
              <CalendarClock size={13} aria-hidden="true" />
              Valid till {validUntil}
            </span>
          ) : null}
        </div>

        <h3 className="offer-card__title">{offer.title}</h3>
        <p className="offer-card__desc">{offer.description}</p>
        {offer.code ? (
          <p className="offer-card__code">
            <span>Code</span> <strong>{offer.code}</strong>
          </p>
        ) : null}
        {offer.terms ? <p className="offer-card__terms">{offer.terms}</p> : null}

        <div className="offer-card__foot">
          <ProgressButton
            label="Enquire on WhatsApp"
            pendingLabel="Opening WhatsApp…"
            successLabel="WhatsApp opened"
            onAction={handleEnquiry}
            className="offer-card__cta"
          />
          <p className="offer-card__note">
            {direct
              ? 'Opens a chat with SeasonOne on WhatsApp. Enquiry only — not a confirmed booking.'
              : 'Opens WhatsApp with this message ready to send. Enquiry only — not a confirmed booking.'}
          </p>
        </div>
      </article>
    </TiltCard>
  )
}

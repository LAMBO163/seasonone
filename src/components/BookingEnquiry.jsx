import { useMemo, useRef, useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import ProgressButton from './ProgressButton.jsx'
import { booking } from '../data/booking.js'
import { formatDate, getWhatsAppUrl, isWhatsAppDirect } from '../lib/contact.js'

const EMPTY_FIELDS = {
  name: '',
  phone: '',
  date: '',
  guests: '',
  requirements: '',
}

function todayIso() {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

/**
 * Booking enquiry form. Building the enquiry and opening WhatsApp is a real
 * action, so the progress button only reports what actually happened
 * ("WhatsApp opened"). It never claims a reservation is confirmed.
 */
export default function BookingEnquiry({ eventType, onEventTypeChange }) {
  const [fields, setFields] = useState(EMPTY_FIELDS)
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)
  const formRef = useRef(null)
  const minDate = useMemo(() => todayIso(), [])
  const direct = isWhatsAppDirect()

  function setField(key) {
    return (event) => {
      const value = event.target.value
      setFields((previous) => ({ ...previous, [key]: value }))
      if (errors[key]) {
        setErrors((previous) => ({ ...previous, [key]: undefined }))
      }
    }
  }

  function handleTypeChange(event) {
    onEventTypeChange(event.target.value)
    if (errors.eventType) {
      setErrors((previous) => ({ ...previous, eventType: undefined }))
    }
  }

  function validate() {
    const next = {}
    if (fields.name.trim().length < 2) next.name = 'Enter your name.'
    const digits = fields.phone.replace(/[^\d]/g, '')
    if (digits.length < 7 || digits.length > 15) {
      next.phone = 'Enter a phone number with 7 to 15 digits.'
    }
    if (!eventType) next.eventType = 'Choose the type of event.'
    if (!fields.date) next.date = 'Choose a preferred date.'
    else if (fields.date < minDate) next.date = 'Choose today or a later date.'
    const guests = Number(fields.guests)
    if (!fields.guests || !Number.isFinite(guests) || !Number.isInteger(guests) || guests < 1) {
      next.guests = 'Enter the number of guests (1 or more).'
    }
    return next
  }

  function focusFirstError(next) {
    const targets = [
      ['name', 'booking-name'],
      ['phone', 'booking-phone'],
      ['eventType', 'booking-event-type'],
      ['date', 'booking-date'],
      ['guests', 'booking-guests'],
    ]
    const first = targets.find(([key]) => next[key])
    if (first) document.getElementById(first[1])?.focus()
  }

  function handleBeforeAction() {
    const next = validate()
    setErrors(next)
    if (Object.keys(next).some((key) => next[key])) {
      focusFirstError(next)
      return false
    }
    return true
  }

  function buildMessage() {
    const lines = [
      booking.intro,
      '',
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      `Type of event: ${eventType}`,
      `Preferred date: ${formatDate(fields.date) || fields.date}`,
      `Number of guests: ${fields.guests.trim()}`,
    ]
    const extra = fields.requirements.trim()
    if (extra) lines.push(`Additional requirements: ${extra}`)
    lines.push('', 'This is an enquiry, not a confirmed booking.')
    return lines.join('\n')
  }

  async function handleAction(setProgress) {
    const message = buildMessage()
    // Open WhatsApp synchronously inside the click so pop-up blockers allow it.
    const win = window.open(getWhatsAppUrl(message), '_blank')
    if (!win) throw new Error('WhatsApp window blocked')
    try {
      win.opener = null
    } catch {
      // Cross-window opener access can fail; WhatsApp is already open.
    }
    setProgress(55)
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message)
      }
    } catch {
      // Clipboard is optional; WhatsApp still opens with the message.
    }
    setProgress(90)
    setOpened(true)
  }

  return (
    <div className="home-section__inner booking">
      <div className="booking__intro">
        <span className="eyebrow" data-reveal>
          Book an enquiry
        </span>
        <h2 id="booking-title" className="display display--xl" data-reveal data-delay="100">
          Tell us about <span className="text-red">your plan.</span>
        </h2>
        <p className="lede" data-reveal data-delay="150">
          Private party, upper BUNKER screening or a group gathering — send the details and the
          SeasonOne team can check what is possible for your date.
        </p>
        <ul className="booking__points" data-reveal data-delay="200">
          <li>An enquiry is not a confirmed reservation.</li>
          <li>No payment is taken on this website.</li>
          <li>
            Availability, food arrangements and combos are confirmed by the café on WhatsApp.
          </li>
        </ul>
        <p className="booking__config-note" data-reveal data-delay="250">
          {direct
            ? 'Your enquiry opens in a WhatsApp chat with SeasonOne, ready to send.'
            : 'The official WhatsApp number is still being confirmed. Your enquiry opens in WhatsApp ready to send — pick the SeasonOne chat and send it.'}
        </p>
      </div>

      <div className="booking__card" data-reveal data-delay="100">
        <form
          ref={formRef}
          className="booking__form"
          noValidate
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="booking__grid">
            <div className={`field ${errors.name ? 'has-error' : ''}`}>
              <label className="field__label" htmlFor="booking-name">
                Name <em aria-hidden="true">*</em>
              </label>
              <input
                id="booking-name"
                className="field__control"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={fields.name}
                onChange={setField('name')}
                aria-required="true"
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'booking-name-error' : undefined}
              />
              {errors.name ? (
                <p className="field__error" id="booking-name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className={`field ${errors.phone ? 'has-error' : ''}`}>
              <label className="field__label" htmlFor="booking-phone">
                Phone number <em aria-hidden="true">*</em>
              </label>
              <input
                id="booking-phone"
                className="field__control"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Your phone number"
                value={fields.phone}
                onChange={setField('phone')}
                aria-required="true"
                aria-invalid={errors.phone ? 'true' : undefined}
                aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
              />
              {errors.phone ? (
                <p className="field__error" id="booking-phone-error">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div className={`field field--type ${errors.eventType ? 'has-error' : ''}`}>
              <label className="field__label" htmlFor="booking-event-type">
                Type of event <em aria-hidden="true">*</em>
              </label>
              <div className="field__select-wrap">
                <select
                  id="booking-event-type"
                  className="field__control field__select"
                  value={eventType}
                  onChange={handleTypeChange}
                  aria-required="true"
                  aria-invalid={errors.eventType ? 'true' : undefined}
                  aria-describedby={errors.eventType ? 'booking-event-type-error' : undefined}
                >
                  <option value="" disabled>
                    Choose an event type
                  </option>
                  {booking.types.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="field__chevron" aria-hidden="true" />
              </div>
              {errors.eventType ? (
                <p className="field__error" id="booking-event-type-error">
                  {errors.eventType}
                </p>
              ) : null}
            </div>

            <div className={`field ${errors.date ? 'has-error' : ''}`}>
              <label className="field__label" htmlFor="booking-date">
                Preferred date <em aria-hidden="true">*</em>
              </label>
              <input
                id="booking-date"
                className="field__control"
                type="date"
                min={minDate}
                value={fields.date}
                onChange={setField('date')}
                aria-required="true"
                aria-invalid={errors.date ? 'true' : undefined}
                aria-describedby={errors.date ? 'booking-date-error' : undefined}
              />
              {errors.date ? (
                <p className="field__error" id="booking-date-error">
                  {errors.date}
                </p>
              ) : null}
            </div>

            <div className={`field ${errors.guests ? 'has-error' : ''}`}>
              <label className="field__label" htmlFor="booking-guests">
                Number of guests <em aria-hidden="true">*</em>
              </label>
              <input
                id="booking-guests"
                className="field__control"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                placeholder="e.g. 8"
                value={fields.guests}
                onChange={setField('guests')}
                aria-required="true"
                aria-invalid={errors.guests ? 'true' : undefined}
                aria-describedby={errors.guests ? 'booking-guests-error' : undefined}
              />
              {errors.guests ? (
                <p className="field__error" id="booking-guests-error">
                  {errors.guests}
                </p>
              ) : null}
            </div>

            <div className="field field--full">
              <label className="field__label" htmlFor="booking-requirements">
                Additional requirements
              </label>
              <textarea
                id="booking-requirements"
                className="field__control field__textarea"
                rows={4}
                placeholder="Food or combo preferences, timing, occasion details…"
                value={fields.requirements}
                onChange={setField('requirements')}
              />
            </div>
          </div>

          <div className="booking__submit">
            <ProgressButton
              label="Send enquiry on WhatsApp"
              pendingLabel="Opening WhatsApp…"
              successLabel="WhatsApp opened"
              errorLabel="Could not open WhatsApp. Check pop-ups and try again."
              onBeforeAction={handleBeforeAction}
              onAction={handleAction}
            />
            <p className="booking__note">
              <strong>Enquiry only — not a confirmed booking.</strong>{' '}
              {direct
                ? 'Opens a WhatsApp chat with SeasonOne and copies your details. The café will confirm availability and details with you.'
                : 'Opens WhatsApp with your enquiry ready to send and copies your details. The café will confirm availability and details with you.'}
            </p>
            {opened ? (
              <p className="booking__status" role="status">
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp opened in a new tab. Send
                the message there to finish your enquiry.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  )
}

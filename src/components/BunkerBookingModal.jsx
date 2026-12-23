import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronDown, MessageCircle, X } from 'lucide-react'
import { bunkerBooking } from '../data/bunkerBooking.js'
import { formatDate, getWhatsAppUrl, isWhatsAppDirect } from '../lib/contact.js'

function todayIso() {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const FIELD_ORDER = [
  ['name', 'bk-name'],
  ['phone', 'bk-phone'],
  ['experience', 'bk-experience'],
  ['date', 'bk-date'],
  ['timeSlot', 'bk-time-slot'],
  ['guests', 'bk-guests'],
]

/**
 * Booking modal for the Bunker page.
 * Step 1 is the form with inline validation. Step 2 summarises the request
 * and opens WhatsApp with the details pre-filled. A request is not a confirmed
 * booking until SeasonOne replies in WhatsApp.
 */
export default function BunkerBookingModal({ initialExperience, onClose }) {
  const [fields, setFields] = useState({
    name: '',
    phone: '',
    experience: initialExperience || bunkerBooking.defaultExperience,
    date: '',
    timeSlot: '',
    guests: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form')
  const [waOpened, setWaOpened] = useState(false)
  const [closing, setClosing] = useState(false)
  const closingRef = useRef(false)
  const closeTimerRef = useRef(0)
  const nameRef = useRef(null)
  const minDate = useMemo(() => todayIso(), [])
  const direct = isWhatsAppDirect()

  // Close with the shared fade/scale exit animation. With reduced motion the
  // modal closes at once.
  const requestClose = useCallback(() => {
    if (closingRef.current) return
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onClose()
      return
    }
    closingRef.current = true
    setClosing(true)
    closeTimerRef.current = window.setTimeout(() => onClose(), 220)
  }, [onClose])

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') requestClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const page = document.querySelector('.page')
    const previousOverflow = page ? page.style.overflow : ''
    if (page) page.style.overflow = 'hidden'
    const timer = window.setTimeout(() => nameRef.current?.focus(), 40)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (page) page.style.overflow = previousOverflow
      window.clearTimeout(timer)
    }
  }, [requestClose])

  function setField(key) {
    return (event) => {
      const { value } = event.target
      setFields((previous) => ({ ...previous, [key]: value }))
      if (errors[key]) {
        setErrors((previous) => ({ ...previous, [key]: undefined }))
      }
    }
  }

  function validate() {
    const next = {}
    if (fields.name.trim().length < 2) next.name = 'Enter your full name.'
    const digits = fields.phone.replace(/[^\d]/g, '')
    if (digits.length < 7 || digits.length > 15) {
      next.phone = 'Enter a valid phone or WhatsApp number.'
    }
    if (!bunkerBooking.experiences.some((item) => item.value === fields.experience)) {
      next.experience = 'Choose an experience type.'
    }
    if (!fields.date) next.date = 'Choose a preferred date.'
    else if (fields.date < minDate) next.date = 'Choose today or a later date.'
    if (!fields.timeSlot) next.timeSlot = 'Choose a time slot.'
    const guests = Number(fields.guests)
    if (!fields.guests || !Number.isFinite(guests) || !Number.isInteger(guests) || guests < 1) {
      next.guests = 'Enter the number of guests (1 or more).'
    }
    return next
  }

  function focusFirstError(next) {
    const first = FIELD_ORDER.find(([key]) => next[key])
    if (first) document.getElementById(first[1])?.focus()
  }

  function handleSubmit(event) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).some((key) => next[key])) {
      focusFirstError(next)
      return
    }
    setWaOpened(false)
    setStep('review')
  }

  function buildMessage() {
    const lines = [
      bunkerBooking.intro,
      '',
      `Name: ${fields.name.trim()}`,
      `Phone / WhatsApp: ${fields.phone.trim()}`,
      `Experience: ${fields.experience}`,
      `Preferred date: ${formatDate(fields.date) || fields.date}`,
      `Time slot: ${fields.timeSlot}`,
      `Number of guests: ${fields.guests.trim()}`,
    ]
    const extra = fields.notes.trim()
    if (extra) lines.push(`Special requests: ${extra}`)
    lines.push('', 'Sent from the SeasonOne Bunker page.')
    return lines.join('\n')
  }

  const summary = [
    ['Name', fields.name.trim()],
    ['Phone / WhatsApp', fields.phone.trim()],
    ['Experience', fields.experience],
    ['Preferred date', formatDate(fields.date) || fields.date],
    ['Time slot', fields.timeSlot],
    ['Number of guests', fields.guests.trim()],
  ]
  const notes = fields.notes.trim()
  if (notes) summary.push(['Special requests', notes])

  const modal = (
    <div
      className={`bk-modal${closing ? ' is-closing' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <div className="bk-modal__panel" role="dialog" aria-modal="true" aria-labelledby="bk-title">
        <button
          type="button"
          className="bk-modal__close"
          onClick={requestClose}
          aria-label="Close booking form"
        >
          <X size={20} aria-hidden="true" />
        </button>

        {step === 'form' ? (
          <>
            <div className="bk-modal__head">
              <span className="eyebrow">Book your space</span>
              <h2 id="bk-title" className="display display--lg">
                Book at <span className="text-red">SeasonOne.</span>
              </h2>
              <p className="bk-modal__sub">
                Fill in your details, review the request and send it on WhatsApp.
              </p>
            </div>

            <form className="bk-form" noValidate onSubmit={handleSubmit}>
              <div className="bk-form__grid">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-name">
                    Full name <em aria-hidden="true">*</em>
                  </label>
                  <input
                    ref={nameRef}
                    id="bk-name"
                    className="field__control"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={fields.name}
                    onChange={setField('name')}
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'bk-name-error' : undefined}
                  />
                  {errors.name ? (
                    <p className="field__error" id="bk-name-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-phone">
                    Phone / WhatsApp number <em aria-hidden="true">*</em>
                  </label>
                  <input
                    id="bk-phone"
                    className="field__control"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Your phone or WhatsApp number"
                    value={fields.phone}
                    onChange={setField('phone')}
                    aria-required="true"
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'bk-phone-error' : undefined}
                  />
                  {errors.phone ? (
                    <p className="field__error" id="bk-phone-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div className={`field field--full ${errors.experience ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-experience">
                    Experience type <em aria-hidden="true">*</em>
                  </label>
                  <div className="field__select-wrap">
                    <select
                      id="bk-experience"
                      className="field__control field__select"
                      value={fields.experience}
                      onChange={setField('experience')}
                      aria-required="true"
                      aria-invalid={errors.experience ? 'true' : undefined}
                      aria-describedby={errors.experience ? 'bk-experience-error' : undefined}
                    >
                      <option value="" disabled>
                        Choose an experience
                      </option>
                      {bunkerBooking.experiences.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="field__chevron" aria-hidden="true" />
                  </div>
                  {errors.experience ? (
                    <p className="field__error" id="bk-experience-error">
                      {errors.experience}
                    </p>
                  ) : null}
                </div>

                <div className={`field ${errors.date ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-date">
                    Preferred date <em aria-hidden="true">*</em>
                  </label>
                  <input
                    id="bk-date"
                    className="field__control"
                    type="date"
                    min={minDate}
                    value={fields.date}
                    onChange={setField('date')}
                    aria-required="true"
                    aria-invalid={errors.date ? 'true' : undefined}
                    aria-describedby={errors.date ? 'bk-date-error' : undefined}
                  />
                  {errors.date ? (
                    <p className="field__error" id="bk-date-error">
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div className={`field ${errors.timeSlot ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-time-slot">
                    Time slot <em aria-hidden="true">*</em>
                  </label>
                  <div className="field__select-wrap">
                    <select
                      id="bk-time-slot"
                      className="field__control field__select"
                      value={fields.timeSlot}
                      onChange={setField('timeSlot')}
                      aria-required="true"
                      aria-invalid={errors.timeSlot ? 'true' : undefined}
                      aria-describedby={errors.timeSlot ? 'bk-time-slot-error' : undefined}
                    >
                      <option value="" disabled>
                        Choose a time slot
                      </option>
                      {bunkerBooking.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="field__chevron" aria-hidden="true" />
                  </div>
                  {errors.timeSlot ? (
                    <p className="field__error" id="bk-time-slot-error">
                      {errors.timeSlot}
                    </p>
                  ) : null}
                </div>

                <div className={`field ${errors.guests ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="bk-guests">
                    Number of guests <em aria-hidden="true">*</em>
                  </label>
                  <input
                    id="bk-guests"
                    className="field__control"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    placeholder="e.g. 4"
                    value={fields.guests}
                    onChange={setField('guests')}
                    aria-required="true"
                    aria-invalid={errors.guests ? 'true' : undefined}
                    aria-describedby={errors.guests ? 'bk-guests-error' : undefined}
                  />
                  {errors.guests ? (
                    <p className="field__error" id="bk-guests-error">
                      {errors.guests}
                    </p>
                  ) : null}
                </div>

                <div className="field field--full">
                  <label className="field__label" htmlFor="bk-notes">
                    Special requests / notes
                  </label>
                  <textarea
                    id="bk-notes"
                    className="field__control field__textarea"
                    rows={3}
                    placeholder="e.g. movie title, birthday décor, food preferences"
                    value={fields.notes}
                    onChange={setField('notes')}
                  />
                </div>
              </div>

              <div className="bk-form__actions">
                <button type="submit" className="btn btn--primary btn--lg">
                  Review request
                  <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
                </button>
                <button type="button" className="btn btn--ghost btn--lg" onClick={requestClose}>
                  Cancel
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="bk-modal__head">
              <span className="eyebrow">Step 2 · Review</span>
              <h2 id="bk-title" className="display display--lg">
                Your booking <span className="text-red">request.</span>
              </h2>
              <p className="bk-modal__sub">
                Check your details, then send the request on WhatsApp. SeasonOne will confirm
                availability in chat.
              </p>
            </div>

            <dl className="bk-summary">
              {summary.map(([term, value]) => (
                <div className="bk-summary__row" key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="bk-form__actions">
              <a
                className="btn btn--primary btn--lg bk-wa"
                href={getWhatsAppUrl(buildMessage())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setWaOpened(true)}
              >
                Confirm via WhatsApp
                <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
              </a>
              <button type="button" className="btn btn--ghost btn--lg" onClick={() => setStep('form')}>
                Edit details
              </button>
            </div>

            {waOpened ? (
              <p className="bk-modal__status" role="status">
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp opened in a new tab. Send the message there to finish your request.</span>
              </p>
            ) : null}

            <p className="bk-modal__note">
              {direct
                ? 'Opens a WhatsApp chat with SeasonOne, with your details ready to send. This is a request — the café confirms availability in chat.'
                : 'The official WhatsApp number is still being confirmed. Your request opens in WhatsApp ready to send — pick the SeasonOne chat and send it. This is a request — the café confirms availability in chat.'}
            </p>
          </>
        )}
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}

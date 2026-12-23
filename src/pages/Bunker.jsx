import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import TiltCard from '../components/TiltCard.jsx'
import BunkerBookingModal from '../components/BunkerBookingModal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { images } from '../data/siteContent.js'
import { bunkerBooking } from '../data/bunkerBooking.js'
import { getWhatsAppUrl } from '../lib/contact.js'

// Only the games confirmed by the café. Do not add more without confirmation.
const games = [
  {
    id: 'chess',
    name: 'Chess',
    tag: 'Strategy',
    description: 'The classic game of kings, pawns and long think. Quiet focus for two.',
    image: '/images/bunker/chess.webp',
    alt: 'Classic wooden chess board at SeasonOne',
  },
  {
    id: 'ludo',
    name: 'Ludo',
    tag: 'Race',
    description: 'Roll the dice, chase the home stretch and blame the dice when it goes wrong.',
    image: '/images/bunker/ludo.webp',
    alt: 'Wooden Ludo board game at SeasonOne',
  },
  {
    id: 'uno',
    name: 'UNO',
    tag: 'Party',
    description: 'Match colours, stack the draw cards and see which friendships survive a +4.',
    image: '/images/bunker/uno.webp',
    alt: 'UNO card game and iced coffee at SeasonOne',
  },
]

const seats = [1, 2, 3, 4]

const jumps = [
  { label: 'Private Theater', id: 'bunker-theater' },
  { label: 'Saturday Rave', id: 'bunker-party' },
  { label: 'Friends Dining', id: 'bunker-friends' },
  { label: 'Normal Dining', id: 'bunker-normal' },
  { label: 'Board Games', id: 'bunker-games' },
]

const spaces = [
  {
    id: 'bunker-theater',
    label: '01 · Private screening',
    title: 'Private',
    accent: 'Theater.',
    image: 'experienceScreen',
    reverse: false,
    bullets: [
      'Dedicated cozy screening setup with large screen & OTT access (Netflix, Prime, Hotstar & more)',
      'Ideal for couples, small groups, movie marathons, and binge nights',
      'Comfortable bean-bag & lounge seating with moody ambient lighting',
      'Add-on food & beverage combos served right to your seat',
    ],
    cta: 'Book Private Theater',
    bookingType: 'Private Theater',
  },
  {
    id: 'bunker-party',
    label: '02 · Weekly nightlife',
    title: 'Saturday Night',
    accent: 'Rave.',
    subhead: 'EVERY SATURDAY · 8 PM ONWARDS · THE BUNKER',
    description:
      'Turn up the volume every Saturday at SeasonOne. Transform into a full underground rave experience on the upper-level Bunker with live DJs, dark room laser visuals, heavy bass, and pure energy.',
    image: 'raveBunker',
    reverse: true,
    bullets: [
      'Live DJ sets, heavy bass & electronic/dubstep dance music',
      'Underground laser show, haze, and reactive visual screen',
      'Rave-exclusive mocktails, party snacks & group platters',
      'High-energy crowd, neon ambient lighting, and non-stop rave vibes',
    ],
    cta: 'BOOK YOUR SPOT — RSVP ON WHATSAPP',
    ctaHref: getWhatsAppUrl(
      "Hey SeasonOne! I want to book a spot/table for this Saturday's Rave Night at the Bunker.",
    ),
  },
  {
    id: 'bunker-friends',
    label: '03 · Group hangouts',
    title: 'Friends',
    accent: 'Dining.',
    image: 'experienceFood',
    reverse: false,
    bullets: [
      'Spacious table & bean-bag setups built for squads and long catch-ups',
      'Shareable snacks, burgers, loaded nachos, fries, and cold drinks',
      'Full access to the board game shelf (Chess, Ludo, UNO) while you eat',
      'Chill music and screen vibe designed for unhurried hangouts',
    ],
    cta: 'Reserve Group Table',
    bookingType: 'Friends Dining',
  },
  {
    id: 'bunker-normal',
    label: '04 · Walk-in & casual',
    title: 'Normal',
    accent: 'Dining.',
    image: 'homeHangout',
    reverse: true,
    bullets: [
      'Relaxed everyday café seating for solo visits, work-from-café, or casual dates',
      'Full menu of coffees, shakes, mocktails, quick bites & main dishes',
      'Cozy dark-lounge atmosphere with Wi-Fi and comfortable seating',
      'Walk-ins welcome or reserve a table ahead of time',
    ],
    cta: 'Book a Table',
    bookingType: 'Normal Dining',
  },
]

export default function Bunker() {
  const reduceMotion = useReducedMotion()
  const rafRef = useRef(0)
  const timerRef = useRef(0)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingType, setBookingType] = useState(bunkerBooking.defaultExperience)

  useEffect(
    () => () => {
      window.cancelAnimationFrame(rafRef.current)
      window.clearTimeout(timerRef.current)
    },
    [],
  )

  const openBooking = useCallback((type) => {
    setBookingType(type || bunkerBooking.defaultExperience)
    setBookingOpen(true)
  }, [])

  const closeBooking = useCallback(() => setBookingOpen(false), [])

  // Smooth scroll inside the page scroller, with the header offset applied.
  function jumpTo(id) {
    const target = document.getElementById(id)
    if (!target) return
    const scroller = target.closest('.page')
    window.cancelAnimationFrame(rafRef.current)
    window.clearTimeout(timerRef.current)
    if (!scroller) {
      target.scrollIntoView()
      return
    }
    const offset = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0
    const max = scroller.scrollHeight - scroller.clientHeight
    const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - offset
    const to = Math.min(Math.max(top, 0), max)
    const from = scroller.scrollTop
    const distance = to - from
    if (reduceMotion || Math.abs(distance) < 2) {
      scroller.scrollTop = to
      return
    }
    const duration = Math.min(850, Math.max(380, Math.abs(distance) * 0.4))
    const start = performance.now()
    function step(now) {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      scroller.scrollTop = from + distance * eased
      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        rafRef.current = 0
        window.clearTimeout(timerRef.current)
      }
    }
    rafRef.current = window.requestAnimationFrame(step)
    // Safety net if animation frames pause (for example in a background tab).
    timerRef.current = window.setTimeout(() => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
        scroller.scrollTop = to
      }
    }, duration + 150)
  }

  return (
    <PageTransition className="bunker-page">
      <div className="page__inner bunker">
        <header className="bunker-head">
          <div className="bunker-head__title">
            <span className="eyebrow" data-reveal>
              03 · The Bunker &amp; Spaces
            </span>
            <h1 className="display display--xl" data-reveal data-delay="100">
              The <span className="text-red">Bunker</span>
            </h1>
          </div>
          <p className="lede" data-reveal data-delay="200">
            More than just seating — pick your vibe. From private OTT screenings and birthday
            parties to casual coffee dates and group hangouts, book your space at SeasonOne.
          </p>
        </header>

        <nav className="bunker-jumps" aria-label="Jump to a space" data-reveal data-delay="300">
          {jumps.map((item) => (
            <a
              key={item.id}
              className="bunker-jump"
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                jumpTo(item.id)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {spaces.map((space) => (
          <section
            key={space.id}
            id={space.id}
            className={`exp-block bunker-anchor bunker-exp${space.reverse ? ' exp-block--reverse' : ''}`}
            aria-labelledby={`${space.id}-title`}
          >
            <div className="exp-block__media" data-reveal={space.reverse ? 'right' : 'left'}>
              <PhotoSlot
                photo={images[space.image]}
                className={`exp-photo exp-photo--main${space.id === 'bunker-party' ? ' exp-photo--rave' : ''}`}
                sizes="(max-width: 900px) 92vw, 46vw"
              />
            </div>

            <div className="exp-block__copy">
              <span className="eyebrow" data-reveal>
                {space.label}
              </span>
              <h2
                id={`${space.id}-title`}
                className="display display--lg"
                data-reveal
                data-delay="100"
              >
                {space.title} <span className="text-red">{space.accent}</span>
              </h2>
              {space.subhead ? (
                <p className="bunker-subhead" data-reveal data-delay="150">
                  {space.subhead}
                </p>
              ) : null}
              {space.description ? (
                <p className="body-copy bunker-desc" data-reveal data-delay="180">
                  {space.description}
                </p>
              ) : null}
              <ul className="exp-list bunker-list">
                {space.bullets.map((bullet, index) => (
                  <li key={bullet} data-reveal data-delay={200 + index * 100}>
                    {bullet}
                  </li>
                ))}
              </ul>
              {space.ctaHref ? (
                <a
                  className="btn btn--primary btn--lg"
                  href={space.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-reveal
                  data-delay="300"
                >
                  {space.cta}
                  <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  data-reveal
                  data-delay="300"
                  onClick={() => openBooking(space.bookingType)}
                >
                  {space.cta}
                  <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        ))}

        <section
          id="bunker-beans"
          className="bunker-top bunker-anchor"
          aria-label="Bunker seating"
        >
          <div className="bunker-media" data-reveal="left">
            <PhotoSlot
              photo={images.bunkerSeating}
              tone="cocoa"
              className="bunker-photo bunker-photo--main"
              sizes="(max-width: 900px) 92vw, 55vw"
            />
          </div>

          <div className="bunker-seats">
            <span className="eyebrow" data-reveal>
              Seating
            </span>
            <h2 className="display display--md" data-reveal data-delay="100">
              Four bean-bag <span className="text-red">spaces.</span>
            </h2>
            <ul className="bean-list" aria-label="Four bean-bag seating spaces">
              {seats.map((seat, index) => (
                <li className="bean" key={seat} data-reveal data-delay={index * 100}>
                  <span className="bean__art" aria-hidden="true">
                    <span className="bean__body" />
                    <span className="bean__dent" />
                    <span className="bean__shadow" />
                  </span>
                  <span className="bean__num">0{seat}</span>
                  <span className="bean__label">Bean-bag space</span>
                </li>
              ))}
            </ul>
            <p className="body-copy" data-reveal data-delay="200">
              The upper-level bunker has four bean-bag seating spaces. Pick one, sink in and
              settle the group around the games.
            </p>
          </div>
        </section>

        <section
          id="bunker-games"
          className="bunker-games bunker-anchor"
          aria-labelledby="bunker-games-title"
        >
          <div className="bunker-games__head">
            <span className="eyebrow" data-reveal>
              Games on the shelf
            </span>
            <h2 id="bunker-games-title" className="display display--lg" data-reveal data-delay="100">
              Pick a game. <span className="text-red">Start a rivalry.</span>
            </h2>
          </div>

          <div className="games-grid">
            {games.map((game, index) => (
              <div key={game.id} className="card-reveal" data-reveal data-delay={index * 100}>
                <TiltCard className="game-card-scene" maxTilt={7}>
                  <article className={`game-card game-card--${game.id}`}>
                    <div className="game-card__art">
                      <img
                        className="game-card__img"
                        src={game.image}
                        alt={game.alt}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />
                      <span className="game-card__shade" aria-hidden="true" />
                    </div>
                    <div className="game-card__body">
                      <span className="game-card__tag">{game.tag}</span>
                      <h3 className="game-card__title">{game.name}</h3>
                      <p className="game-card__desc">{game.description}</p>
                    </div>
                  </article>
                </TiltCard>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bunker-bookbar" role="region" aria-label="Book a space">
        <span className="bunker-bookbar__text">Book your space</span>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => openBooking(bunkerBooking.defaultExperience)}
        >
          Book Now
          <ArrowUpRight className="btn__icon" size={16} aria-hidden="true" />
        </button>
      </div>

      {bookingOpen ? (
        <BunkerBookingModal initialExperience={bookingType} onClose={closeBooking} />
      ) : null}
    </PageTransition>
  )
}

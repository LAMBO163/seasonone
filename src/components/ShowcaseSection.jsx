import { useRef } from 'react'
import { motion, useTransform } from 'motion/react'
import { ArrowUpRight, GlassWater, UtensilsCrossed } from 'lucide-react'
import PhotoSlot from './PhotoSlot.jsx'
import MagneticButton from './MagneticButton.jsx'
import useScrollProgress from '../hooks/useScrollProgress.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

const FNB_ICONS = {
  food: UtensilsCrossed,
  drink: GlassWater,
}

/** Renders heading text with *accent* words in SeasonOne red. */
function AccentHeading({ text }) {
  return text.split('*').map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-red">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

/**
 * One editorial homepage showcase section.
 * Alternating media / copy layout, scroll-linked image zoom, and the shared
 * scroll-reveal classes used across every page. Missing photos use the
 * labelled PhotoSlot placeholder.
 */
export default function ShowcaseSection({ item, index, onEnquire }) {
  const mediaRef = useRef(null)
  const progress = useScrollProgress(mediaRef)
  const reduce = useReducedMotion()
  // Keep the scroll zoom small so edge-to-edge client photos are not cropped.
  const zoom = useTransform(progress, [0, 1], reduce ? [1, 1] : [1.02, 1])
  const FnbIcon = FNB_ICONS[item.fnbIcon] || UtensilsCrossed
  const reverse = index % 2 === 1

  return (
    <section
      className={`showcase ${reverse ? 'showcase--reverse' : ''}`}
      aria-labelledby={`showcase-${item.id}`}
    >
      <div className="showcase__inner home-section__inner">
        <figure ref={mediaRef} className="showcase__media" data-reveal="zoom">
          <div className={`showcase__frame ${item.photo?.src ? 'showcase__frame--photo' : ''}`}>
            <motion.div className="showcase__zoom" style={{ scale: zoom }}>
              <PhotoSlot
                photo={item.photo}
                tone={item.tone}
                className="showcase__photo"
                sizes="(max-width: 959px) 92vw, 52vw"
              />
            </motion.div>
          </div>
          <span className="showcase__watermark" aria-hidden="true">
            {item.number}
          </span>
        </figure>

        <div className="showcase__copy">
          <p className="showcase__label" data-reveal>
            {item.label}
          </p>

          <h2
            id={`showcase-${item.id}`}
            className="display showcase__title"
            data-reveal
            data-delay="100"
          >
            <AccentHeading text={item.heading} />
          </h2>

          <p className="showcase__support" data-reveal data-delay="150">
            {item.support}
          </p>

          <p className="body-copy showcase__desc" data-reveal data-delay="200">
            {item.description}
          </p>

          <p className="showcase__list-label" data-reveal data-delay="250">
            {item.listLabel}
          </p>

          <ul className="showcase__list">
            {item.items.map((entry, entryIndex) => (
              <li
                key={entry}
                data-reveal
                data-delay={200 + Math.min(entryIndex, 3) * 100}
              >
                {entry}
              </li>
            ))}
          </ul>

          <p className="showcase__fnb" data-reveal data-delay="300">
            <FnbIcon size={17} aria-hidden="true" />
            <span>{item.fnb}</span>
          </p>

          <div className="showcase__cta" data-reveal data-delay="400">
            {item.cta.kind === 'menu' ? (
              <MagneticButton
                to="/menu"
                state={{ from: '/', intent: 'explore-menu' }}
                className="btn btn--primary btn--lg"
              >
                {item.cta.label}
                <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
              </MagneticButton>
            ) : (
              <MagneticButton
                onClick={() => onEnquire(item.cta.bookingType)}
                className="btn btn--primary btn--lg"
              >
                {item.cta.label}
                <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

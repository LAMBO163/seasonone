import { Camera } from 'lucide-react'

/**
 * PhotoSlot renders a real client photograph when `photo.src` is set.
 * While the real photo is missing it renders an art-directed, clearly labelled
 * placeholder — never a stock or AI image passed off as SeasonOne.
 *
 * props:
 *   photo    entry from src/data/siteContent.js (images.*)
 *   priority true for above-the-fold images (eager + high fetch priority)
 *   tone     optional placeholder colour override: hero | red | amber | cocoa | espresso
 *   tag      true (label + hint), 'compact' (small label), or false
 */
export default function PhotoSlot({
  photo,
  className = '',
  priority = false,
  tone,
  tag = true,
  sizes,
  children,
}) {
  if (photo?.src) {
    return (
      <div className={`photo-slot photo-slot--filled ${className}`}>
        <img
          className="photo-slot__img"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes}
          alt={photo.alt || ''}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          draggable="false"
        />
        {children}
      </div>
    )
  }

  const resolvedTone = tone || photo?.tone || 'espresso'
  const label = photo?.label || 'SeasonOne photograph'
  const hint = photo?.hint || 'Client photo pending'
  const compact = tag === 'compact'

  return (
    <div
      className={`photo-slot photo-slot--placeholder photo-slot--${resolvedTone} ${className}`}
      role="img"
      aria-label={`Photo placeholder: ${label}. ${hint}.`}
    >
      <span className="photo-slot__glow" aria-hidden="true" />
      <span className="photo-slot__beam" aria-hidden="true" />
      <span className="photo-slot__beam photo-slot__beam--two" aria-hidden="true" />
      <span className="photo-slot__word" aria-hidden="true">
        SeasonOne
      </span>
      <span className="photo-slot__bars" aria-hidden="true" />
      <span className="photo-slot__grain" aria-hidden="true" />
      {tag ? (
        <span
          className={`photo-slot__tag ${compact ? 'photo-slot__tag--compact' : ''}`}
          aria-hidden="true"
        >
          <Camera size={compact ? 10 : 12} strokeWidth={2.2} />
          <span className="photo-slot__tag-text">
            <strong>{compact ? 'Photo pending' : label}</strong>
            {!compact && <small>{hint}</small>}
          </span>
        </span>
      ) : null}
      {children}
    </div>
  )
}

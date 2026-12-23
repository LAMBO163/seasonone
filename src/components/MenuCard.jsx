import { Plus, SlidersHorizontal } from 'lucide-react'
import PhotoSlot from './PhotoSlot.jsx'
import FavouriteHeart from './FavouriteHeart.jsx'
import { formatPrice } from '../lib/contact.js'
import { getDishPhoto } from '../lib/menu.js'

/**
 * Dish card for the SeasonOne ordering menu.
 * Shows the real photo or a labelled placeholder, veg / non-veg dot,
 * Bestseller / Chef's Pick tag, price, quick ADD and a Customise shortcut.
 */
export default function MenuCard({
  item,
  currency = 'INR',
  isFavourite = false,
  onToggleFavourite,
  onAdd,
  onOpen,
}) {
  const price = formatPrice(item.price, currency)
  const photo = getDishPhoto(item)
  const hasAddons = Array.isArray(item.addons) && item.addons.length > 0
  const isFramed =
    item.category === 'combos' ||
    item.category === 'burgers' ||
    item.category === 'fries' ||
    item.category === 'pizzas'

  return (
    <article className={`dish-card${isFramed ? ' dish-card--framed' : ''}`}>
      <div className="dish-card__media">
        <button
          type="button"
          className="dish-card__media-hit"
          onClick={() => onOpen(item)}
          aria-label={`View ${item.name}`}
        >
          <PhotoSlot
            photo={photo}
            tag={false}
            className="dish-card__photo"
            sizes="(max-width: 640px) 46vw, (max-width: 1300px) 30vw, 260px"
          />
        </button>

        {isFramed ? <span className="dish-card__shade" aria-hidden="true" /> : null}

        {item.badge ? (
          <span className="dish-card__badges">
            <span className="dish-card__tag">{item.badge}</span>
          </span>
        ) : null}

        <FavouriteHeart
          active={isFavourite}
          onToggle={() => onToggleFavourite(item.id)}
          name={item.name}
          className="dish-card__heart"
        />
      </div>

      <div className="dish-card__body">
        <div className="dish-card__title-row">
          <span
            className={`mm-dot ${item.veg ? 'is-veg' : 'is-nonveg'}`}
            role="img"
            aria-label={item.veg ? 'Veg' : 'Non-veg'}
          />
          <h3 className="dish-card__name-wrap">
            <button
              type="button"
              className="dish-card__name-btn"
              onClick={() => onOpen(item)}
            >
              {item.name}
            </button>
          </h3>
        </div>

        {item.description ? <p className="dish-card__desc">{item.description}</p> : null}

        <div className="dish-card__foot">
          <span className="dish-card__price">{price || 'Price at café'}</span>
          <div className="dish-card__actions">
            {hasAddons ? (
              <button
                type="button"
                className="dish-card__customise"
                onClick={() => onOpen(item)}
                aria-label={`Customise ${item.name}`}
                title="Customise & add-ons"
              >
                <SlidersHorizontal size={15} aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="button"
              className="dish-card__add"
              onClick={() => onOpen(item)}
              aria-label={`Customise and add ${item.name} to tray`}
            >
              Add
              <Plus size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

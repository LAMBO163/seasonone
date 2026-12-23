import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Minus, Plus, X } from 'lucide-react'
import MenuModal from './MenuModal.jsx'
import PhotoSlot from './PhotoSlot.jsx'
import { formatPrice } from '../lib/contact.js'
import { getDishPhoto } from '../lib/menu.js'

/**
 * "Make it yours" customisation modal: portion size, optional add-ons,
 * sauces & dips, quantity and a live total. Adding puts the full selection
 * into the order tray.
 */
export default function MenuQuickView({
  item,
  categoryLabel = 'Menu',
  catalogue = {},
  sauces = {},
  currency = 'INR',
  onAdd,
  onClose,
}) {
  const [size, setSize] = useState('regular')
  const [selectedAddons, setSelectedAddons] = useState([])
  const [selectedSauces, setSelectedSauces] = useState([])
  const [qty, setQty] = useState(1)

  const addons = useMemo(
    () => ['extraCheese', 'cheeseDip', 'periPeri'].map((id) => catalogue[id]).filter(Boolean),
    [catalogue],
  )
  const sauceList = useMemo(() => Object.values(sauces), [sauces])
  const photo = getDishPhoto(item)

  const largePrice = item.category === 'fries' ? 49 : 79
  const portionOptions = useMemo(
    () => [
      { id: 'regular', name: 'Regular Size', label: 'Regular', price: 0 },
      {
        id: 'large',
        name: 'Make it Large / Shareable',
        label: 'Large',
        price: largePrice,
      },
    ],
    [largePrice],
  )

  const selectedSize = portionOptions.find((option) => option.id === size) || portionOptions[0]
  const chosenAddons = useMemo(
    () => addons.filter((addon) => selectedAddons.includes(addon.id)),
    [addons, selectedAddons],
  )
  const chosenSauces = useMemo(
    () => sauceList.filter((sauce) => selectedSauces.includes(sauce.id)),
    [sauceList, selectedSauces],
  )
  const unitPrice =
    Number(item.price) +
    Number(selectedSize.price) +
    chosenAddons.reduce((sum, addon) => sum + Number(addon.price), 0) +
    chosenSauces.reduce((sum, sauce) => sum + Number(sauce.price), 0)
  const total = unitPrice * qty

  function toggleAddon(id) {
    setSelectedAddons((previous) =>
      previous.includes(id) ? previous.filter((entry) => entry !== id) : [...previous, id],
    )
  }

  function toggleSauce(id) {
    setSelectedSauces((previous) =>
      previous.includes(id) ? previous.filter((entry) => entry !== id) : [...previous, id],
    )
  }

  return (
    <MenuModal labelledBy="mm-quick-title" onClose={onClose} variant="center">
      {(requestClose) => (
        <>
          <button
            type="button"
            className="mm-modal__close"
            onClick={requestClose}
            aria-label="Close dish details"
            autoFocus
          >
            <X size={19} aria-hidden="true" />
          </button>

          <div className="mm-quick">
            <div className="mm-quick__media">
              <PhotoSlot
                photo={photo}
                tag={false}
                className="mm-quick__photo"
                sizes="(max-width: 720px) 92vw, 420px"
              />
              {item.badge ? (
                <span className="mm-quick__badge dish-card__tag">{item.badge}</span>
              ) : null}
            </div>

            <div className="mm-quick__body">
              <div className="mm-quick__meta">
                <span
                  className={`mm-dot ${item.veg ? 'is-veg' : 'is-nonveg'}`}
                  role="img"
                  aria-label={item.veg ? 'Veg' : 'Non-veg'}
                />
                <span className="eyebrow">{categoryLabel}</span>
              </div>

              <h2 id="mm-quick-title" className="display display--md mm-quick__title">
                {item.name}
              </h2>

              {item.description ? <p className="mm-quick__desc">{item.description}</p> : null}

              {item.ingredients?.length > 0 ? (
                <div className="mm-quick__ingredients">
                  <span className="mm-mini-label">Ingredients</span>
                  <ul>
                    {item.ingredients.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mm-custom">
                <span className="mm-mini-label">
                  Make it yours <span>optional</span>
                </span>

                <fieldset className="mm-portions">
                  <legend className="mm-mini-label">Portion size</legend>
                  <div className="mm-portions__list">
                    {portionOptions.map((option) => {
                      const checked = size === option.id
                      return (
                        <label
                          key={option.id}
                          className={`mm-portion${checked ? ' is-checked' : ''}`}
                        >
                          <input
                            type="radio"
                            name="mm-portion"
                            value={option.id}
                            checked={checked}
                            onChange={() => setSize(option.id)}
                          />
                          <span className="mm-portion__dot" aria-hidden="true" />
                          <span className="mm-portion__name">{option.name}</span>
                          <span className="mm-portion__price">
                            {option.price > 0
                              ? `+${formatPrice(option.price, currency)}`
                              : 'Base price'}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset className="mm-addons">
                  <legend className="mm-mini-label">Optional add-ons</legend>
                  <div className="mm-addons__list">
                    {addons.map((addon) => {
                      const checked = selectedAddons.includes(addon.id)
                      return (
                        <label
                          key={addon.id}
                          className={`mm-addon${checked ? ' is-checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                          />
                          <span className="mm-addon__box" aria-hidden="true">
                            <Check size={13} />
                          </span>
                          <span className="mm-addon__name">{addon.name}</span>
                          <span className="mm-addon__price">
                            +{formatPrice(addon.price, currency)}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                {sauceList.length > 0 ? (
                  <fieldset className="mm-sauces">
                    <legend className="mm-mini-label">
                      Choose your sauces &amp; dips <span>pick any</span>
                    </legend>
                    <div className="mm-sauces__list">
                      {sauceList.map((sauce) => {
                        const checked = selectedSauces.includes(sauce.id)
                        return (
                          <label
                            key={sauce.id}
                            className={`mm-sauce${checked ? ' is-checked' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSauce(sauce.id)}
                            />
                            <span className="mm-sauce__box" aria-hidden="true">
                              <Check size={12} />
                            </span>
                            <span className="mm-sauce__name">{sauce.name}</span>
                            <span className="mm-sauce__price">
                              +{formatPrice(sauce.price, currency)}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>
                ) : null}
              </div>

              <div className="mm-quick__foot">
                <div className="mm-qty" role="group" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.min(20, value + 1))}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn--primary mm-quick__add"
                  onClick={(event) => {
                    onAdd(item, {
                      size: selectedSize,
                      addons: chosenAddons,
                      sauces: chosenSauces,
                      qty,
                      originEl: event.currentTarget,
                    })
                    requestClose()
                  }}
                >
                  Add to tray <span className="mm-quick__dash">—</span>
                  <span className="mm-quick__total">{formatPrice(total, currency)}</span>
                  <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </MenuModal>
  )
}

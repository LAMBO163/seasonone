import { useState } from 'react'
import { ArrowUpRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import MenuModal from './MenuModal.jsx'
import PhotoSlot from './PhotoSlot.jsx'
import { formatPrice, getWhatsAppUrl, isWhatsAppDirect } from '../lib/contact.js'
import { lineUnitPrice } from '../lib/menu.js'

/**
 * Order tray drawer: quantities, remove, live subtotal and a WhatsApp order
 * summary. Sending opens WhatsApp with the order text; it is an order request
 * until SeasonOne confirms availability and payment in chat.
 */
export default function OrderTray({
  lines,
  subtotal,
  count,
  currency = 'INR',
  onQty,
  onRemove,
  onClose,
}) {
  const [waOpened, setWaOpened] = useState(false)
  const direct = isWhatsAppDirect()

  function buildMessage() {
    const out = ['Hi SeasonOne! I would like to order from the menu (Charni Road).', '']
    lines.forEach((line) => {
      const sizeLabel = line.size?.label ? ` (${line.size.label})` : ''
      const extras = [
        ...(line.addons || []).map((addon) => `+${addon.name}`),
        ...(line.sauces || []).map((sauce) => `+${sauce.name}`),
      ]
      const extrasLabel = extras.length > 0 ? ` [${extras.join(', ')}]` : ''
      out.push(
        `${line.qty}x ${line.name}${sizeLabel}${extrasLabel} - ${formatPrice(lineUnitPrice(line) * line.qty, currency)}`,
      )
    })
    out.push('', `Subtotal: ${formatPrice(subtotal, currency)}`)
    out.push(
      '',
      'This is an order request, not a confirmed order. Please confirm availability, table / bean-bag / screening preference and payment in chat.',
    )
    return out.join('\n')
  }

  return (
    <MenuModal labelledBy="mm-tray-title" onClose={onClose} variant="drawer">
      {(requestClose) => (
        <div className="mm-tray">
          <header className="mm-tray__head">
            <div>
              <span className="eyebrow">Your order</span>
              <h2 id="mm-tray-title" className="display display--md">
                Your <span className="text-red">tray.</span>
              </h2>
            </div>
            <button
              type="button"
              className="mm-tray__close"
              onClick={requestClose}
              aria-label="Close tray"
            >
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          {lines.length === 0 ? (
            <div className="mm-tray__empty">
              <span className="mm-tray__empty-icon">
                <ShoppingBag size={22} aria-hidden="true" />
              </span>
              <p>Your tray is empty. Add a dish and it will appear here.</p>
              <button type="button" className="btn btn--surface" onClick={requestClose}>
                Browse the menu
              </button>
            </div>
          ) : (
            <>
              <div className="mm-tray__body">
                {lines.map((line) => {
                  const photo = line.image
                    ? {
                        src: line.image,
                        alt: line.imageAlt || line.name,
                        tone: 'amber',
                      }
                    : {
                        src: null,
                        tone: 'amber',
                        label: line.name,
                        hint: 'Dish photo pending',
                      }
                  return (
                    <article className="mm-tray__item" key={line.key}>
                      <PhotoSlot photo={photo} tag={false} className="mm-tray__thumb" />
                      <div className="mm-tray__info">
                        <h3 className="mm-tray__name">
                          <span
                            className={`mm-dot ${line.veg ? 'is-veg' : 'is-nonveg'}`}
                            role="img"
                            aria-label={line.veg ? 'Veg' : 'Non-veg'}
                          />
                          {line.name}
                        </h3>
                        {line.size ? (
                          <p className="mm-tray__size">
                            <span>Size:</span> {line.size.name}
                          </p>
                        ) : null}
                        {line.addons?.length > 0 ? (
                          <p className="mm-tray__addons">
                            <span>Add-ons:</span>{' '}
                            {line.addons.map((addon) => addon.name).join(', ')}
                          </p>
                        ) : null}
                        {line.sauces?.length > 0 ? (
                          <p className="mm-tray__sauces">
                            <span>Sauces &amp; dips:</span>{' '}
                            {line.sauces.map((sauce) => sauce.name).join(', ')}
                          </p>
                        ) : null}
                        <p className="mm-tray__unit">
                          {formatPrice(lineUnitPrice(line), currency)} each
                        </p>
                      </div>

                      <div className="mm-tray__side">
                        <span className="mm-tray__price">
                          {formatPrice(lineUnitPrice(line) * line.qty, currency)}
                        </span>
                        <div className="mm-qty" role="group" aria-label={`Quantity for ${line.name}`}>
                          <button
                            type="button"
                            onClick={() => onQty(line.key, -1)}
                            disabled={line.qty <= 1}
                            aria-label={`Decrease ${line.name} quantity`}
                          >
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => onQty(line.key, 1)}
                            aria-label={`Increase ${line.name} quantity`}
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="mm-tray__remove"
                          onClick={() => onRemove(line.key)}
                          aria-label={`Remove ${line.name} from tray`}
                        >
                          <Trash2 size={12} aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>

              <footer className="mm-tray__foot">
                <div className="mm-tray__row">
                  <span>
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                  <span className="mm-tray__subtotal">
                    Subtotal <strong>{formatPrice(subtotal, currency)}</strong>
                  </span>
                </div>

                <a
                  className="btn btn--primary btn--lg mm-tray__checkout"
                  href={getWhatsAppUrl(buildMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setWaOpened(true)}
                >
                  Send order on WhatsApp
                  <ArrowUpRight className="btn__icon" size={18} aria-hidden="true" />
                </a>

                {waOpened ? (
                  <p className="mm-tray__status" role="status">
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>
                      WhatsApp opened in a new tab. Send the message there to place your order
                      request.
                    </span>
                  </p>
                ) : null}

                <p className="mm-tray__note">
                  {direct
                    ? 'Opens a WhatsApp chat with SeasonOne with your order summary ready to send. '
                    : 'The official WhatsApp number is still being confirmed. Your order opens in WhatsApp ready to send — pick the SeasonOne chat. '}
                  This is an order request, not a confirmed order. Please confirm availability and
                  payment in chat.
                </p>
              </footer>
            </>
          )}
        </div>
      )}
    </MenuModal>
  )
}

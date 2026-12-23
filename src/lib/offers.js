/**
 * An offer is active only inside its validity window and not explicitly
 * disabled. Shared by the Offers page and the homepage offers section.
 */
export function isOfferActive(offer, now = new Date()) {
  if (!offer || offer.active === false) return false
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()

  if (offer.validFrom) {
    const start = new Date(`${offer.validFrom}T00:00:00`).getTime()
    if (!Number.isNaN(start) && start > todayStart) return false
  }
  if (offer.validUntil) {
    const end = new Date(`${offer.validUntil}T23:59:59`).getTime()
    if (!Number.isNaN(end) && end < todayStart) return false
  }
  return true
}

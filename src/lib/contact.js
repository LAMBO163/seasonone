import { business, PENDING } from '../data/siteContent.js'

const PLACEHOLDER_MARKERS = ['PENDING', 'REQUIRED', 'TBD']

/** True only when a value is real, non-empty and not a placeholder marker. */
export function isReady(value) {
  if (value === null || value === undefined) return false
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'string') {
    const text = value.trim()
    if (!text) return false
    const upper = text.toUpperCase()
    if (PLACEHOLDER_MARKERS.some((marker) => upper.includes(marker))) return false
    if (Object.values(PENDING).includes(text)) return false
    return true
  }
  return true
}

function digits(value) {
  return String(value || '').replace(/[^\d]/g, '')
}

/** Official WhatsApp number, only when a verified number is configured. */
export function getWhatsAppNumber() {
  const number = digits(business.whatsapp.number)
  return number.length >= 8 ? number : null
}

/**
 * WhatsApp link with a prefilled message.
 * With a verified number it opens the café chat directly.
 * Without one it opens WhatsApp's contact picker with the message ready to send
 * (never a made-up number).
 */
export function getWhatsAppUrl(message = '') {
  const text = encodeURIComponent(message)
  const number = getWhatsAppNumber()
  if (number) return `https://wa.me/${number}${text ? `?text=${text}` : ''}`
  return `https://wa.me/?text=${text}`
}

export function isWhatsAppDirect() {
  return Boolean(getWhatsAppNumber())
}

export function getPhoneUrl() {
  const tel = business.phone.tel
  if (!isReady(tel)) return null
  const clean = String(tel).replace(/[^\d+]/g, '')
  return clean ? `tel:${clean}` : null
}

export function getAddressLines() {
  return isReady(business.address.lines) ? business.address.lines : []
}

export function getHours() {
  return isReady(business.hours.entries) ? business.hours.entries : []
}

export function getDirectionsUrl() {
  if (isReady(business.maps.placeUrl)) return business.maps.placeUrl
  const destination = encodeURIComponent(business.maps.directionsQuery || 'SeasonOne, Charni Road, Mumbai')
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`
}

export function getMapsSearchUrl() {
  if (isReady(business.maps.placeUrl)) return business.maps.placeUrl
  const query = encodeURIComponent('SeasonOne Charni Road Mumbai')
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}

/** Indian rupee formatting, e.g. 149 -> ₹149 */
export function formatPrice(price, currency = 'INR') {
  if (price === null || price === undefined || Number.isNaN(Number(price))) return null
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(Number(price))
  } catch {
    return `₹${Number(price)}`
  }
}

/** Format an ISO date (YYYY-MM-DD) as "31 Mar 2027". */
export function formatDate(isoDate) {
  if (!isoDate) return null
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

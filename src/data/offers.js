import { PENDING } from './siteContent.js'

/**
 * VERIFIED OFFERS — empty until the café sends approved, currently valid offers.
 *
 * Add only offers the café has verified. Expired entries are also filtered out
 * automatically in the Offers page, but do not publish unverified offers at all.
 *
 * offers: [{
 *   id: 'offer-001',
 *   title: 'Offer title',
 *   description: 'What the offer includes, exactly as approved.',
 *   badge: 'Optional short label',
 *   validFrom: '2026-12-01',     // optional, ISO date
 *   validUntil: '2027-01-31',    // ISO date, required for time-limited offers
 *   terms: 'Optional terms',
 *   code: 'Optional code',
 *   image: null,                 // optional public path
 * }]
 */
export const offersData = {
  status: PENDING.offers,
  offers: [],
}

/**
 * PREVIEW-ONLY sample offers.
 * Shown ONLY when /offers?preview=1 is opened, with a visible preview ribbon.
 * One expired sample is included on purpose to prove expired offers are hidden.
 */
export const sampleOffers = [
  {
    id: 'sample-offer-01',
    title: 'Sample Offer One',
    description: 'Sample row to review the offer card, skeleton handoff and enquiry button. Not a real SeasonOne promotion.',
    badge: 'Sample',
    validUntil: '2027-03-31',
    terms: 'Preview data only. Not a real offer.',
    image: null,
  },
  {
    id: 'sample-offer-02',
    title: 'Sample Offer Two',
    description: 'Another sample row for layout review. Replace with a café-verified promotion before launch.',
    badge: 'Sample',
    validUntil: '2027-06-30',
    terms: 'Preview data only. Not a real offer.',
    image: null,
  },
  {
    id: 'sample-offer-03',
    title: 'Sample Offer Three',
    description: 'Sample group offer row to check text wrapping and button placement.',
    badge: 'Sample',
    validUntil: '2027-12-31',
    terms: 'Preview data only. Not a real offer.',
    image: null,
  },
  {
    id: 'sample-offer-expired',
    title: 'Expired Sample (must not render)',
    description: 'This expired sample proves that out-of-date offers are filtered out.',
    badge: 'Expired',
    validUntil: '2025-01-01',
    terms: 'Expired.',
    image: null,
  },
]

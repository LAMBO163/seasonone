import { PENDING } from './siteContent.js'

/**
 * Booking enquiry configuration.
 *
 * Enquiries are sent as a pre-filled WhatsApp message. They are never shown as
 * confirmed bookings and no payment is taken on the website.
 *
 * OWNER FLAG — WHATSAPP NUMBER PENDING
 * Until `business.whatsapp.number` in siteContent.js is set to the verified
 * SeasonOne number, the enquiry button opens WhatsApp with the message ready to
 * send and the visitor picks the chat. Once the number is verified, the same
 * button opens a direct chat with SeasonOne automatically.
 */
export const booking = {
  status: PENDING.booking,
  intro: 'Hi SeasonOne! I would like to make a booking enquiry.',
  types: [
    { value: 'Birthday party', label: 'Birthday party' },
    { value: 'Private celebration', label: 'Private celebration' },
    { value: 'Private screening', label: 'Private screening' },
    { value: 'Upper BUNKER booking', label: 'Upper BUNKER booking' },
    { value: 'Group gathering', label: 'Group gathering' },
    { value: 'Other', label: 'Other' },
  ],
  // Preset chosen by the CTA buttons in the three homepage sections.
  presets: {
    privateParty: 'Private celebration',
    upperBunker: 'Upper BUNKER booking',
  },
}

/**
 * SeasonOne — editable business content and asset registry.
 *
 * Only facts confirmed by the café belong in this file.
 * Anything not yet confirmed stays as a clearly marked placeholder and is never
 * rendered to visitors as a real value. See ASSETS.md and README.md.
 */

export const PENDING = {
  headline: 'CLIENT_HEADLINE_PENDING',
  address: 'ADDRESS_PENDING',
  phone: 'CONTACT_NUMBER_PENDING',
  whatsapp: 'WHATSAPP_NUMBER_PENDING',
  hours: 'OPENING_HOURS_PENDING',
  menu: 'VERIFIED_MENU_REQUIRED',
  offers: 'VERIFIED_OFFERS_REQUIRED',
  booking: 'BOOKING_CONFIG_PENDING_WHATSAPP_NUMBER',
}

export const site = {
  brand: 'SeasonOne',
  tagline: 'NETFLIX + COLLEGE + CHILL',
  promise: 'Not just a café. Your own entertainment space.',
  vibes: ['Watch', 'Play', 'Eat', 'Relax', 'Hang out'],
  city: 'Charni Road',
  region: 'Mumbai',
  /**
   * HOMEPAGE HEADLINE — waiting for client approval.
   * While this is null, the hero shows the approved brand name + tagline.
   * To publish the approved headline, set:
   *   headline: 'YOUR CLIENT-APPROVED HEADLINE',
   * A line break can be written with "\n". Use *asterisks* to mark a red word:
   *   headline: 'YOUR *ENTERTAINMENT* SPACE'
   */
  headline: null,
  headlineStatus: PENDING.headline,
}

/**
 * Business details.
 * Replace each pending value, then the matching action switches on automatically.
 */
export const business = {
  area: 'Charni Road, Mumbai',
  address: {
    status: PENDING.address,
    // Example once verified: ['Shop No. 1, Building Name', 'Road / Landmark', 'Charni Road, Mumbai, Maharashtra']
    lines: [],
  },
  phone: {
    status: PENDING.phone,
    // Example once verified: { display: '+91 98XXX XXXXX', tel: '+9198XXXXXXXX' }
    display: null,
    tel: null,
  },
  whatsapp: {
    status: PENDING.whatsapp,
    // Country code + number, digits only. Example once verified: '9198XXXXXXXX'
    number: null,
  },
  hours: {
    status: PENDING.hours,
    // Example once verified: [{ days: 'Mon – Sun', time: '11:00 – 23:00' }]
    entries: [],
  },
  // Google Maps searches for the café name inside the confirmed locality.
  // Replace with the verified Google Maps place URL once the exact address is confirmed.
  maps: {
    placeUrl: null,
    directionsQuery: 'SeasonOne, Charni Road, Mumbai',
  },
}

/**
 * Photograph registry.
 * Real client photos are missing today, so every entry has src: null.
 * To publish a real photo:
 *   1. Put the optimised .webp / .avif file in public/images/<folder>/
 *   2. Set src to that public path (for example '/images/hero/home-hero.webp')
 * PhotoSlot renders the real photo when src is set, and a clearly marked
 * "photo pending" placeholder while src is null. Never paste stock or
 * AI-generated images here as if they were SeasonOne photographs.
 */
export const images = {
  heroHome: {
    // Client-provided homepage photograph (added 18 Dec 2026).
    src: '/images/hero/home-hero.webp',
    path: '/images/hero/home-hero.webp',
    tone: 'hero',
    alt: 'Three friends laughing and sharing drinks on a leather booth inside SeasonOne',
    label: 'Homepage hero photograph',
    hint: 'Client party close-up · portrait / wide',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  // Homepage showcase sections all use client photos: the celebrations section
  // reuses the hero photo (friends laughing together at SeasonOne), the screenings
  // section uses the couple-with-drinks photo and the hangout section uses the
  // four-mocktails photo.
  homeCelebration: {
    src: '/images/hero/home-hero.webp',
    path: '/images/hero/home-hero.webp',
    tone: 'espresso',
    alt: 'Friends laughing together over drinks in a leather booth at SeasonOne',
    label: 'Private celebrations at SeasonOne',
    hint: 'Reuses the client party photo · dedicated party photo welcome',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  homeScreening: {
    // Client-provided photo: couple holding drinks in front of the screen (added 18 Dec 2026).
    src: '/images/bunker/home-screening.webp',
    path: '/images/bunker/home-screening.webp',
    tone: 'red',
    alt: 'Two people holding iced drinks in front of a screen at SeasonOne',
    label: 'Private screening at SeasonOne',
    hint: 'Couple holding drinks in front of the screen',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  homeHangout: {
    // Client-provided photo: four mocktails on a wooden table (updated 23 Dec 2026).
    src: '/images/food/seasonone-mocktails.jpg',
    path: '/images/food/seasonone-mocktails.jpg',
    tone: 'amber',
    alt: 'Four mocktails — Blue Curacao, Mojito, Watermelon and Green Apple — on a wooden table at SeasonOne',
    label: 'Drinks at SeasonOne',
    hint: 'Four mocktails on a wooden table',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  raveBunker: {
    // Client-provided photo: Saturday Night Rave at the upper Bunker (added 23 Dec 2026).
    src: '/images/bunker/saturday-rave-bunker.jpg',
    path: '/images/bunker/saturday-rave-bunker.jpg',
    tone: 'red',
    alt: 'Crowd raving in the dark upper-level Bunker at SeasonOne during Saturday Night Rave with live DJ and robot skull LED screen',
    label: 'Saturday Night Rave at SeasonOne',
    hint: 'Saturday Night Rave at the Bunker',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  experienceScreen: {
    // Client-provided photo: OTT TV screen on a brick wall (added 22 Dec 2026).
    src: '/images/interior/experience-screen.webp',
    path: '/images/interior/experience-screen.webp',
    tone: 'red',
    alt: 'OTT movie screen mounted on a brick wall with speakers at SeasonOne',
    label: 'OTT screen at SeasonOne',
    hint: 'TV screen on a brick wall',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  experienceFriends: {
    // Client-provided photo: friends on bean bags watching a projector under the SeasonOne neon sign (added 22 Dec 2026).
    src: '/images/interior/experience-friends.webp',
    path: '/images/interior/experience-friends.webp',
    tone: 'cocoa',
    alt: 'Friends on bean bags watching a movie on a projector under the SeasonOne neon sign',
    label: 'Movie night at SeasonOne',
    hint: 'Friends on bean bags watching a projector',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  experienceSnacks: {
    // Client-provided photo: popcorn, two iced drinks and a remote on a table in front of a screen (added 22 Dec 2026).
    src: '/images/food/experience-snacks.webp',
    path: '/images/food/experience-snacks.webp',
    tone: 'amber',
    alt: 'A bowl of popcorn, two iced drinks and a remote control on a table in front of a screen at SeasonOne',
    label: 'Snacks at SeasonOne',
    hint: 'Popcorn, drinks and a remote in front of a screen',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  experienceFood: {
    // Client-provided photo: burger, nachos, fries, pizza and two drinks on a wooden table (added 22 Dec 2026).
    src: '/images/food/experience-food.webp',
    path: '/images/food/experience-food.webp',
    tone: 'amber',
    alt: 'A burger, nachos, fries, pizza and two drinks on a wooden table at SeasonOne',
    label: 'Food & beverages at SeasonOne',
    hint: 'Burger, nachos, fries, pizza and drinks on a table',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  bunkerInterior: {
    src: null,
    path: '/images/bunker/bunker-interior.webp',
    tone: 'espresso',
    alt: 'The upper-level bunker with four bean-bag seating spaces',
    label: 'Upper bunker interior',
    hint: 'Wide shot showing the four bean-bag spaces',
    status: 'CLIENT_PHOTO_REQUIRED',
  },
  bunkerSeating: {
    // Client-provided photo: bean bags, games table and loft bunker above the screening area (added 22 Dec 2026).
    src: '/images/bunker/bunker-seating.webp',
    path: '/images/bunker/bunker-seating.webp',
    tone: 'cocoa',
    alt: 'Bean bags around a table with chess, Ludo and UNO, with the loft bunker and a projector screen at SeasonOne',
    label: 'Bean-bag seating and games at SeasonOne',
    hint: 'Bean bags, games table and loft bunker',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  bunkerGames: {
    src: null,
    path: '/images/bunker/bunker-games.webp',
    tone: 'red',
    alt: 'Board games ready to play in the SeasonOne upper bunker',
    label: 'Games in the bunker',
    hint: 'Chess, Ludo and UNO setup',
    status: 'CLIENT_PHOTO_REQUIRED',
  },
  visitExterior: {
    // Client-provided photo: SeasonOne café exterior in Charni Road, Mumbai (added 22 Dec 2026).
    src: '/images/interior/seasonone-exterior.jpg',
    path: '/images/interior/seasonone-exterior.jpg',
    tone: 'red',
    alt: 'SeasonOne entertainment café exterior in Charni Road, Mumbai',
    label: 'Café exterior',
    hint: 'Day and night shots both welcome',
    status: 'CLIENT_PHOTO_PROVIDED',
  },
  visitInterior: {
    src: null,
    path: '/images/interior/visit-interior.webp',
    tone: 'amber',
    alt: 'Inside the SeasonOne café',
    label: 'Café interior',
    hint: 'Main seating area',
    status: 'CLIENT_PHOTO_REQUIRED',
  },
}

export default { site, business, images }

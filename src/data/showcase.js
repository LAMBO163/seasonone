import { images } from './siteContent.js'
import { booking } from './booking.js'

/**
 * Homepage showcase sections.
 *
 * Copy uses only confirmed facts (entertainment café, OTT entertainment,
 * upper-level bunker with four bean-bag spaces, board games, food & beverages).
 * Booking availability, combos and prices are never promised — visitors are
 * invited to enquire.
 *
 * Headings use *asterisks* to mark the red highlight words.
 */
export const showcaseSections = [
  {
    id: 'private-celebrations',
    number: '01',
    label: '01 / Private celebrations',
    heading: 'YOUR PARTY. YOUR PEOPLE. *YOUR BUNKER.*',
    support:
      'Birthdays, special occasions, celebrations or just an excuse to get everyone together — make SeasonOne your private party destination.',
    description:
      'Planning a celebration? You can enquire about booking SeasonOne for birthday parties, private celebrations, special occasions, group parties and personal gatherings. Share your plan and the team can tell you what is possible for your date.',
    listLabel: 'Enquire about booking for',
    items: [
      'Birthday parties',
      'Private celebrations',
      'Special occasions',
      'Group parties',
      'Personal gatherings',
    ],
    fnbIcon: 'food',
    fnb: 'Food and beverage arrangements and available party combos can be discussed with the team when you enquire.',
    cta: { label: 'Book a private party', kind: 'enquire', bookingType: booking.presets.privateParty },
    photo: images.homeCelebration,
    tone: 'espresso',
  },
  {
    id: 'private-screenings',
    number: '02',
    label: '02 / Private screenings',
    heading: 'YOUR OWN *PRIVATE THEATRE* EXPERIENCE.',
    support: 'Big screen. Your favourite people. Your own private experience.',
    description:
      'The upper BUNKER is a space you can enquire about reserving for a private group screening or a private theatre-style experience. Upstairs, the bunker has four bean-bag spaces and board games. Enquire about reserving the upper BUNKER for:',
    listLabel: 'Enquire about reserving the upper BUNKER for',
    items: [
      'Private movie screenings',
      'Watching content together',
      'Special group experiences',
      "Friends' movie nights",
      'Private entertainment sessions',
    ],
    fnbIcon: 'drink',
    fnb: 'Food and beverage options and available combos can be enquired about alongside your booking.',
    cta: {
      label: 'Enquire about the upper bunker',
      kind: 'enquire',
      bookingType: booking.presets.upperBunker,
    },
    photo: images.homeScreening,
    tone: 'red',
  },
  {
    id: 'group-experiences',
    number: '03',
    label: '03 / Group experiences',
    heading: 'GOOD FOOD. GREAT COMPANY. *ENDLESS CHILL.*',
    support: 'Some plans are better when everyone shows up.',
    description:
      'SeasonOne is a place where friends, college groups and small gatherings can spend quality time together. You can enquire about available group combos and food arrangements for your plan.',
    listLabel: 'Made for',
    items: [
      'Group hangouts',
      'Casual gatherings',
      'Time with friends',
      'Games and entertainment',
      'Food and beverage experiences',
      'Group food combos, where available',
    ],
    fnbIcon: 'food',
    fnb: 'Ask the team about available group combos and food arrangements for your gathering.',
    cta: { label: 'Explore the menu', kind: 'menu' },
    photo: images.homeHangout,
    tone: 'amber',
  },
]

export default showcaseSections

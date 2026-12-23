/**
 * Bunker page booking configuration.
 *
 * The four experience types match the CTA buttons on the Bunker page.
 * The modal form builds a WhatsApp message; it is a booking request only and
 * never shows a reservation as confirmed.
 */
export const bunkerBooking = {
  intro: 'Hi SeasonOne! I would like to book a space.',
  defaultExperience: 'Private Theater',
  experiences: [
    { value: 'Private Theater', label: 'Private Theater' },
    { value: 'Party Booking', label: 'Party Booking' },
    { value: 'Friends Dining', label: 'Friends Dining' },
    { value: 'Normal Dining', label: 'Normal Dining' },
  ],
  timeSlots: ['12:00 PM', '3:00 PM', '6:00 PM', '9:00 PM'],
}

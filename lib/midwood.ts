/** Verified Midwood content, used by the Midwood site.
 * Sources and unresolved facts: research/midwood-brand-foundation.md.
 * Profile details require verification before publication.
 */
export const midwood = {
  name: 'Midwood Barbers',
  location: {
    name: 'Charlotte',
    neighborhood: 'Plaza Midwood / NoDa',
    address: ['2915 The Plaza, Suite A', 'Charlotte, NC 28205'],
    phone: '(980) 237-1222',
    telephoneHref: 'tel:+19802371222',
  },
  website: 'https://midwoodbarbers.com/',
  booking: {
    provider: 'Booksy',
    url: 'https://booksy.com/en-us/211291_midwood-barbers_barber-shop_26844_charlotte',
    directory: 'https://linktr.ee/midwoodbarbers',
    note: 'Book ahead. Call for same-day availability.',
  },
  // Public business listings corroborate this email; confirm with the shop before launch.
  email: 'midwoodbarbers@gmail.com',
  instagram: 'https://www.instagram.com/midwoodbarbers/',
  experience: {
    poolTable: true,
    complimentaryBeer: true,
    childrenWelcome: true,
  },
  awards: [
    {name: 'Charlotte Observer Gold', detail: '2024–2026'},
    {name: 'Best in the Nest', detail: 'First place, five years'},
  ],
} as const;

// Display names from the official booking directory; roles, biographies, photos
// and individual booking URLs must be verified before profile pages are published.
export const midwoodBarberNames = [
  'Luan', 'Andrew Claybrook', 'Chann Som', 'Eric (Eazy)', 'Howard (Ho)',
  'Jay (Get Faded By Jay)', 'Jamal (JamalCuts)', 'Joey The Barber',
  'José (Brazil)', 'Elijah', 'Joe (JoeBad)',
] as const;

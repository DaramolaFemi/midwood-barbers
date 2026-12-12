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
  // Public directory listing; confirm mailbox ownership before launch.
  email: 'midwoodbarbers@gmail.com',
  instagram: 'https://www.instagram.com/midwoodbarbers/',
  facebook: 'https://www.facebook.com/share/1BEN2i1DQt/',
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

// Roster from the official booking directory.
export const midwoodBarberNames = [
  'Joey The Barber', 'Luan', 'Andrew Claybrook', 'Chann Som',
  'Eric (Eazy)', 'Howard (Ho)', 'Jay (Get Faded By Jay)', 'Jamal (JamalCuts)',
  'José (Brazil)', 'Elijah', 'Joe (JoeBad)',
] as const;

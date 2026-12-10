import {locations} from './data';

const bookingFor=(slug:string)=>locations.find(location=>location.slug===slug)!.booking;
export const shopExperiences = {
  wilmington: {
    edition:'The original shop', title:'Our first shop.', year:'2019', short:'The city shop',
    story:'Hayden Mingus opened the Wilmington shop in 2019 after a visit to the West Coast. He wanted a relaxed place for a haircut, a conversation and a hot-towel neck shave.',
    book:bookingFor('wilmington'),
    reviews:'https://reviews.birdeye.com/queen-street-barbershop-170237492499597',
    image:'/images/queen-street/gallery/shop-10.webp',
    imageAlt:'Sunlit Wilmington shop interior with a leather sofa, barber pole and vintage decor', imageCaption:'Inside the original shop',
    serviceNote:'From pompadours and flat tops to skin fades, beard trims and straight-razor shaves.',
    extra:[{name:'Haircut & beard trim',description:'A haircut and beard tidy in one appointment.'},{name:'Straight razor clean-up',description:'A razor finish for clean edges; confirm the exact service with your barber.'}],
    hours:'Open seven days a week, by appointment.',
    additional:[{name:'Caitlyn',specialty:'Short hair specialist',booking:'https://book.squareup.com/appointments/dacb1510-86d6-4f68-9612-641538439eb7/location/MVT273RKYRM34/services'},{name:'Handsome Paul',specialty:'Haircuts and traditional shaves',booking:'https://square.site/book/HS005WYBAMYJQ/handsome-paul'}]
  },
  'surf-city': {
    edition:'The coastal shop',title:'Back in our hometown.',year:'2024',short:'The hometown shop',
    story:'Hayden and Devin grew up surfing off the pier and working for local businesses. Opening Queen Street in Surf City brought them back to the town they knew as kids.',
    book:bookingFor('surf-city'),
    reviews:'https://reviews.birdeye.com/queen-street-barbershop-at-surf-city-171818902777231',
    image:'/images/queen-street/restored/brand/hero-shop.webp',
    imageAlt:'A barber working at Queen Street’s Surf City shop',imageCaption:'Behind the chair in Surf City',
    serviceNote:'Haircuts, beard trims and hot-towel shaves for the face or head.',
    extra:[{name:'Haircut & beard shaping',description:'A combined cut and beard service; available with selected barbers.'},{name:'Deluxe beard shaping',description:'Hot lather, towel and straight razor with selected barbers.'},{name:'Kick Back and Relax',description:'Devin Patane’s combination of haircut, beard service or shave, and skin care. Confirm current details in his booking menu.'}],
    hours:'By appointment, including Sundays. Confirm current opening hours with the shop.',
    additional:[]
  }
} as const;
export const coreMenu=[
 {name:'Haircuts',description:'Choose your preferred length and style with your barber.'},
 {name:'Skin fades',description:'Close, blended sides and clean transitions.'},
 {name:'Scissor cuts',description:'Shear work for shape, texture and longer styles.'},
 {name:'Beard trims',description:'Shape and tidy your beard with your chosen barber.'},
 {name:'Hot towel shaves',description:'Traditional shaving and hot-towel service.'},
 {name:'Kids’ cuts',description:'Haircuts for younger customers; select the suitable service when booking.'}
] as const;

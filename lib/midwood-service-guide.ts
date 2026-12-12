// Editorial grouping of service offerings found on Midwood's official site and named
// Booksy profiles. These are observed examples, not a live rate card. Booksy controls prices.
type Example={barber:string;price:string;time:string};
type Offering={name:string;description:string;examples:Example[]};
type Chapter={id:string;number:string;name:string;short:string;intro:string;photo:string;alt:string;position:string;offerings:Offering[]};
export const serviceChapters:Chapter[]=[
 {id:'haircuts',number:'I',name:'Men’s haircuts',short:'Haircuts',intro:'A familiar cut, a fresh fade or a change of style. Find a barber whose work suits you.',photo:'gallery-09.webp',alt:'A barber finishing a haircut with a straight razor at the neckline',position:'50% 54%',offerings:[
 {name:'Classic haircut',description:'A cut tailored to your hair and preferred style.',examples:[{barber:'Howard (Ho)',price:'$40',time:'45 min'},{barber:'Andrew Claybrook',price:'$45',time:'40 min'}]},
 {name:'Skin fade',description:'A close fade down to the skin with a blended transition.',examples:[{barber:'Andrew Claybrook',price:'$50',time:'40 min'},{barber:'Joey The Barber',price:'$40',time:'45 min'}]},
 {name:'Scissor cut',description:'A shear-focused haircut for shape and length.',examples:[{barber:'Howard (Ho)',price:'$40',time:'60 min'}]},
 {name:'Even all over',description:'An even-length clipper cut.',examples:[{barber:'Joey The Barber',price:'$35',time:'30 min'}]}]},
 {id:'beards',number:'II',name:'Beard grooming',short:'Beards',intro:'Keep the shape you like, or define a new one with a trim and line-up.',photo:'gallery-10.webp',alt:'A finished haircut and neatly shaped full beard at Midwood',position:'58% 48%',offerings:[
 {name:'Beard trim & shaping',description:'Trim, shape and define the beard.',examples:[{barber:'Howard (Ho)',price:'$25',time:'30 min'},{barber:'Andrew Claybrook',price:'$30',time:'20 min'}]},
 {name:'Beard wash, cut & straightening',description:'A longer appointment for beard grooming and straightening.',examples:[{barber:'Joey The Barber',price:'$40',time:'45 min'}]}]},
 {id:'shaves',number:'III',name:'Traditional shaves',short:'Shaves',intro:'Old-school barbering with a focus on the finishing details.',photo:'gallery-13.webp',alt:'A barber refining a client’s neckline with a straight razor',position:'60% 49%',offerings:[
 {name:'Hot towel face shave',description:'A traditional face shave with a hot towel.',examples:[{barber:'José (Brazil)',price:'$40+',time:'30 min'}]},
 {name:'Straight-razor head shave & beard trim',description:'A razor head shave paired with beard grooming.',examples:[{barber:'Joey The Barber',price:'$50',time:'45 min'}]}]},
 {id:'combinations',number:'IV',name:'Hair & beard',short:'Combinations',intro:'Bring your haircut and beard grooming together in a single appointment.',photo:'gallery-12.webp',alt:'A finished short haircut with a neatly shaped beard',position:'57% 46%',offerings:[
 {name:'Haircut & beard trim',description:'A haircut with beard shaping and a tidy finish.',examples:[{barber:'Howard (Ho)',price:'$50',time:'60 min'},{barber:'Andrew Claybrook',price:'$55',time:'40 min'}]},
 {name:'Skin fade & beard trim',description:'A skin fade with beard trim and line-up.',examples:[{barber:'Andrew Claybrook',price:'$60',time:'40 min'}]},
 {name:'Haircut & face shave',description:'A haircut paired with a traditional face shave.',examples:[{barber:'Joey The Barber',price:'$65',time:'60 min'}]}]},
 {id:'kids',number:'V',name:'Kids’ haircuts',short:'Kids',intro:'Kids are welcome at Midwood. Check your selected barber’s age guidelines when booking.',photo:'gallery-05.webp',alt:'Barbers and customers at their stations inside Midwood Barbers',position:'53% 60%',offerings:[
 {name:'Kids’ cut & style',description:'Haircuts for younger clients. These examples list ages 12 and under or under 12.',examples:[{barber:'Joey The Barber',price:'$35',time:'30 min'},{barber:'José (Brazil)',price:'$35',time:'45 min'}]}]}
];
export const faqGroups=[
 {id:'appointments',number:'I',name:'Appointments',questions:[
 {q:'How do I book an appointment?',a:'Open Meet the Barbers, choose a barber and follow their Booksy link. Select the service and an available time, then complete your booking on Booksy.'},
 {q:'Do you take walk-ins?',a:'Appointments are recommended. If you would like to come in without one, call (980) 237-1222 to check same-day availability.'},
 {q:'Can I choose a specific barber?',a:'Yes. Midwood’s booking directory links to individual barber profiles, where you can browse services and available times.'},
 {q:'How do I reschedule or cancel?',a:'Open your booking in Booksy and follow the available cancellation or rescheduling options. Check the selected barber’s terms for any notice requirements or fees.'}]},
 {id:'grooming',number:'II',name:'Services & pricing',questions:[
 {q:'What services does Midwood offer?',a:'Traditional men’s haircuts, fades, beard grooming and shaves. Individual barbers also list combinations, scissor cuts and children’s haircuts. See our service guide for examples.'},
 {q:'How much will my haircut cost?',a:'Rates vary by barber and service. The service guide shows example listings, but your chosen barber’s Booksy profile is the place to confirm the current price.'},
 {q:'How long does an appointment take?',a:'It depends on the barber and service. Select your preferred service on Booksy to see its current appointment length.'},
 {q:'Can I book a haircut and beard trim together?',a:'Yes, several Midwood barbers list combined haircut and beard appointments on Booksy.'},
 {q:'Do you cut children’s hair?',a:'Yes. Children are welcome. Check the chosen barber’s booking profile for the service and applicable age range.'}]},
 {id:'shop',number:'III',name:'The shop',questions:[
 {q:'Where is Midwood Barbers located?',a:'2915 The Plaza, Suite A, Charlotte, NC 28205, serving the Plaza Midwood and NoDa neighborhoods.'},
 {q:'What are your opening hours?',a:'Individual barbers have different schedules. Check the booking directory for availability or call the shop before visiting.'},
 {q:'Is there anything to do while I wait?',a:'Midwood’s original website describes a pool table and complimentary beer for customers of legal drinking age. It also mentions Cut Up Comedy nights. Contact the shop for current event details.'},
 {q:'Is parking available?',a:'Parking and accessibility are listed on individual Midwood Booksy profiles. Call the shop if you have particular access requirements.'},
 {q:'How can I contact the shop?',a:'Call Midwood Barbers at (980) 237-1222 for questions about your visit, services or same-day availability.'}]}
];

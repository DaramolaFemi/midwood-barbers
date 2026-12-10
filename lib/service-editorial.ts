export const photoRoot='/images/queen-street/restored/edited/';
export const serviceGroups=[
 {id:'haircuts',number:'I',title:'Haircuts',subtitle:'Clippers & scissors',image:'/images/queen-street/services/haircuts.webp',alt:'Clipper haircut at Queen Street',items:[
 {name:'Haircut',description:'Regular short or medium-length cuts, shaped and finished to your preference.'},
 {name:'Skin fade',description:'A close fade blended into the length on top.'},
 {name:'Classic taper',description:'A gradual transition around the neckline and sides.'},
 {name:'Scissor cut',description:'Shear work for texture, length and shape.'},
 {name:'Long or transformation haircut',description:'For a substantial change in length or a longer style; choose a barber who offers it.'},
 {name:'Kids’ haircut',description:'Haircuts for younger clients. Check the booking menu for age-specific options.'}]},
 {id:'beards',number:'II',title:'Beards',subtitle:'Shape & finish',image:'/images/queen-street/services/beards.webp',alt:'Beard grooming at Queen Street',items:[
 {name:'Beard trim / shaping',description:'Trim and shape your beard using clippers or trimmers.'},
 {name:'Haircut and beard trim',description:'A combined appointment for hair and beard.'},
 {name:'Beard shaping with razor',description:'A straight-razor finish with selected barbers.'}]},
 {id:'shaves',number:'III',title:'Shaves',subtitle:'Hot towel & straight razor',image:'/images/queen-street/services/shaves.webp',alt:'Straight razor neck shave at Queen Street',items:[
 {name:'Traditional hot-towel shave',description:'Hot lather, towels and straight-razor shaving; confirm face or head service with your barber.'},
 {name:'Straight razor clean-up',description:'A razor finish around the edges where offered.'}]}
] as const;
export const reviewSources={
 wilmington:{name:'Wilmington',rating:'4.9',url:'https://reviews.birdeye.com/queen-street-barbershop-170237492499597',google:'https://www.google.com/maps/search/?api=1&query=Queen+Street+Barbershop+615+S+16th+St+Wilmington+NC'},
 surf:{name:'Surf City',rating:'5.0',url:'https://reviews.birdeye.com/queen-street-barbershop-at-surf-city-171818902777231',google:'https://www.google.com/maps/search/?api=1&query=Queen+Street+Barbershop+108+Charlie+Medlin+Dr+Surf+City+NC'}
} as const;
export const customerNotes=[
 {shop:'Wilmington',text:'A customer who switched from another shop praised Caitlyn for getting their fade symmetrical on the first visit.',author:'Customer review summary',source:'BestProsInTown',url:'https://www.bestprosintown.com/nc/wilmington/queen-street-barbershop-/',quote:false},
 {shop:'Wilmington',text:'A newcomer to Wilmington appreciated that Kiersten listened to their request for a mid fade and cut it as asked.',author:'Customer review summary',source:'BestProsInTown',url:'https://www.bestprosintown.com/nc/wilmington/queen-street-barbershop-/',quote:false},
 {shop:'Surf City',text:"This haircut ties as the best haircut I've ever had",author:'Robert Heavner',source:'Google via Birdeye · excerpt',url:reviewSources.surf.url,quote:true},
 {shop:'Surf City',text:'Greg did a great job on the cut',author:'Randa Stock',source:'Google via Birdeye · excerpt',url:reviewSources.surf.url,quote:true}
] as const;

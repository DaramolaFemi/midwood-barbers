// Service categories and photography: https://midwoodbarbers.com/services and /photos.
// Roster, schedules and booking links: https://linktr.ee/midwoodbarbers (reviewed Dec 11, 2026).
export const bookLinks:Record<string,string>={
 'Chann Som':'https://booksy.com/en-us/1834814_clipperman-chann_barber-shop_26844_charlotte',
 'Andrew Claybrook':'https://booksy.com/en-us/499958_andrew-claybrook_barber-shop_26844_charlotte',
 'Jay (Get Faded By Jay)':'https://booksy.com/en-us/294694_getfaded-byjay_barber-shop_26844_charlotte',
 'Eric (Eazy)':'https://booksy.com/en-us/457167_eric-eazy-huynh_barber-shop_26844_charlotte',
 'Howard (Ho)':'https://booksy.com/en-us/1293449_ho-blendz-howard-midwood-barbers_barber-shop_26844_charlotte',
 'Jamal (JamalCuts)':'https://booksy.com/en-us/1569214_jamalscuts_barber-shop_26844_charlotte',
 'Joey The Barber':'https://booksy.com/en-us/67526_joey-the-barber-midwood-barbers_barber-shop_26844_charlotte',
 'José (Brazil)':'https://booksy.com/en-us/213103_brazil-the-barber-jose_barber-shop_26844_charlotte',
 'Luan':'https://booksy.com/en-us/1220087_barber-luan_barber-shop_26844_charlotte',
 'Joe (JoeBad)':'https://booksy.com/en-us/106591_joe-bad-midwood-barbers_barber-shop_26844_charlotte',
 'Elijah':'https://booksy.com/en-us/1799020_elijah-at-midwood_barber-shop_26844_charlotte',
};

const official='https://isteam.wsimg.com/ip/8c920b25-055e-473b-8f95-6c1b7d5b40bf/';
export const serviceItems=[
 {title:'Men’s haircuts',description:'Classic cuts, fades, tapers and line-ups.',image:official+'f28dbad9-304b-46c8-badd-938d602ee304.jpeg/:/rs=w:900,cg:true,m',fallback:'/images/midwood/editorial/craft.webp',alt:'A barber working on a haircut at Midwood',caption:'Tapers, fades and cuts'},
 {title:'Beard trims',description:'Traditional beard grooming and shaping.',image:official+'508a50f5-f155-4f43-8f0d-1ba50bcb8f6f.jpeg/:/rs=w:900,cg:true,m',fallback:'/images/midwood/editorial/clubhouse.webp',alt:'A barber working on a client’s grooming at Midwood',caption:'Grooming at Midwood'},
 {title:'Traditional shaves',description:'Hot towel and neck shaves.',image:official+'7b2af163-fdd1-43ef-aad2-2f20185f55fa.jpeg/:/rs=w:900,cg:true,m',fallback:'/images/midwood/editorial/clubhouse.webp',alt:'A Midwood barber preparing a hot towel shave',caption:'Hot towel shaves'}
] as const;
export const barberDays:Record<string,string>={
 'Luan':'Tue – Fri','Andrew Claybrook':'Tue – Sat','Chann Som':'Tue – Sat','Eric (Eazy)':'Tue, Wed, Fri, Sat','Howard (Ho)':'Tue – Sat','Jay (Get Faded By Jay)':'Tue – Sat','Jamal (JamalCuts)':'Tue – Sat','Joey The Barber':'Tue – Sat','José (Brazil)':'Mon – Sat','Elijah':'Tue & Sat','Joe (JoeBad)':'Tue – Sat'
};

import {bookLinks} from './midwood-directory';
import {midwood} from './midwood';

export const googleReviews='https://www.google.com/maps/place/Midwood+Barbers/data=!4m2!3m1!1s0x88541fd2251d4197:0xaf69d98b28a7b536';
export const shopBooksy=midwood.booking.url;
export const reviews=[
 {quote:'Great shop, great people, and reliable cuts.',name:'Patrick Freeman',source:'Google',detail:'Shop review',url:googleReviews},
 {quote:'Joey is the nicest guy. Amazing barber. Awesome environment at the shop.',name:'Booksy customer',source:'Booksy',detail:'Joey The Barber',url:bookLinks['Joey The Barber']},
 {quote:'Haircut is amazing too. Can’t recommend him enough',name:'Joseph',source:'Booksy',detail:'Men’s haircut · Chann',url:bookLinks['Chann Som']},
 {quote:'Great atmosphere, great team, great job.',name:'A. Dude',source:'Google',detail:'Shop review',url:googleReviews},
 {quote:'Howard is 10/10! Great barber!',name:'Colby',source:'Booksy',detail:'Haircut & beard · Howard',url:bookLinks['Howard (Ho)']},
 {quote:'Great cut. Joey is a master of his craft.',name:'Booksy customer',source:'Booksy',detail:'Beard grooming · Joey',url:bookLinks['Joey The Barber']},
 {quote:'Consistently great cut every time.',name:'Sami',source:'Booksy',detail:'Haircut & beard · Andrew',url:bookLinks['Andrew Claybrook']},
 {quote:'Very cool shop. Great haircut.',name:'Matthew',source:'Booksy',detail:'Haircut · Jamal',url:bookLinks['Jamal (JamalCuts)']},
] as const;

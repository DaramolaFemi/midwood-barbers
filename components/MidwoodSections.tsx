import Link from 'next/link';
import BookingButton from './BookingButton';
import {midwood,midwoodBarberNames} from '@/lib/midwood';

const images='/images/midwood/editorial/';
const bookLinks:Record<string,string>={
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
// Content adapted from https://midwoodbarbers.com/about, /services and /photos.
const services=[
 {name:'Men’s haircuts',detail:'Classic cuts, fades, tapers and line-ups.'},
 {name:'Beard trims',detail:'Beard grooming and shaping.'},
 {name:'Traditional shaves',detail:'Hot towel and neck shaves.'}
];
export {default as AwardsSection} from './AwardsDisplay';
export function AboutSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="about" className={'mw-about mw-section mw-about-editorial'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-about-grid">
   <div className="mw-about-copy">
    <Heading data-mw-reveal="editorial">More than<br/><span className="mw-heading-accent">a haircut.</span></Heading>
    <p>Midwood Barbers brings traditional gentlemen’s grooming to Charlotte, NC. Serving Plaza Midwood and NoDa, our barbershop combines old-school craftsmanship with the comfort of a neighborhood clubhouse.</p>
    {standalone&&<p>Relax before or after your haircut with a game of pool and a complimentary beer for guests of legal drinking age. Children are welcome, too. Whether you’re here for a fresh cut or a break from the day, we’d love to see you.</p>}
    {!standalone&&<Link href="/our-story" className="mw-text-link">Get to know us <span aria-hidden="true">+</span></Link>}
   </div>
   <div className="mw-about-art" data-mw-reveal="photo">
    <div className="mw-about-art-backing" aria-hidden="true"/>
    <figure className="mw-about-photo">
     <img src={images+'clubhouse.webp'} alt="Barbers cutting hair inside Midwood Barbers in Charlotte, North Carolina" width={1170} height={655} loading="lazy" decoding="async"/>
     <figcaption><span>Inside Midwood Barbers</span><span>Charlotte, NC</span></figcaption>
    </figure>
   </div>
  </div>
  {standalone&&<div className="mw-story-extra"><figure data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" decoding="async" alt="Skateboarder outside the Midwood Barbers storefront on The Plaza"/><figcaption>The Plaza · Outside the shop</figcaption></figure><div><h2>Rooted in the neighborhood.</h2><p>Our aim is to give the NoDa and Plaza Midwood community a comfortable place to enjoy traditional barber services, spend time with friends and unwind.</p><Link className="mw-text-link" href="/contact">Find the shop <span aria-hidden="true">+</span></Link></div></div>}
 </section>;
}
export function ServicesSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="services" className={'mw-services mw-section mw-services-editorial'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-craft-layout">
   <div className="mw-craft-intro">
    <Heading data-mw-reveal="editorial">The craft<span>.</span></Heading>
    <p>Specializing in quality men’s grooming, Midwood Barbers offers haircuts, beard trims and shaves in a friendly, relaxed Charlotte barbershop.</p>
    <figure className="mw-craft-photo" data-mw-reveal="photo"><img src={images+'craft.webp'} alt="Men receiving haircuts from the Midwood Barbers team in Charlotte" width={1170} height={844} loading="lazy" decoding="async"/><figcaption>Behind the chair at Midwood</figcaption></figure>
   </div>
   <div className="mw-craft-menu">
    <p className="mw-craft-menu-label">Traditional barber services</p>
    <ul className="mw-craft-list">{services.map(s=><li key={s.name}><div><h3>{s.name}</h3><p>{s.detail}</p></div><Link href="/barbers" aria-label={'Choose a barber for '+s.name}>Book <span aria-hidden="true">+</span></Link></li>)}</ul>
    <p className="mw-craft-note">Check your chosen barber’s booking profile for current services, pricing and availability.</p>
    {standalone?<><p className="mw-craft-event">Enjoy a complimentary beer during your visit, or join us for one of our Cut Up Comedy nights.</p><BookingButton href="/barbers"/></>:<Link href="/services" className="mw-text-link mw-craft-all">Explore our services <span aria-hidden="true">+</span></Link>}
   </div>
  </div>
 </section>;
}
export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const names=standalone?midwoodBarberNames:midwoodBarberNames.slice(0,6);
 return <section id="barbers" className={'mw-barbers mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>BEHIND THE CHAIR</span><span>THE PEOPLE</span></div>
  <div className="mw-barber-top"><div><Heading data-mw-reveal="editorial">Meet the<br/><span className="mw-heading-accent">barbers.</span></Heading><p>Choose a barber and book directly.</p></div><figure data-mw-reveal="photo"><img src={images+'craft.webp'} alt="A busy day with the Midwood barber team" width={1170} height={844} loading="lazy" decoding="async"/><figcaption>AT WORK · MIDWOOD BARBERS</figcaption></figure></div>
  <div className="mw-roster" aria-label="Barber booking directory">{names.map(name=><a key={name} href={bookLinks[name]||midwood.booking.directory}><span>{name}</span><small>{bookLinks[name]?'BOOK':'DIRECTORY'} <b aria-hidden="true">+</b></small></a>)}</div>
  <div className="mw-roster-end"><span>Appointments and availability via individual booking profiles.</span>{!standalone&&<Link href="/barbers" className="mw-text-link">Meet the full team <span aria-hidden="true">+</span></Link>}</div>
 </section>;
}
export function GallerySection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="gallery" className={'mw-gallery mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>THE NEIGHBORHOOD</span><span>CHARLOTTE / NC</span></div>
  <Heading data-mw-reveal="editorial">Inside <span className="mw-heading-accent">Midwood.</span></Heading>
  <div className="mw-gallery-grid"><figure className="mw-gallery-street" data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" alt="Skater outside Midwood Barbers with its red and blue striped awning"/><figcaption>OUT FRONT</figcaption></figure><div className="mw-gallery-aside"><div className="mw-gallery-quote"><span>FROM THE STREET<br/>TO THE SEAT.</span><div aria-hidden="true" className="mw-gallery-stripe"/></div><figure data-mw-reveal="photo"><img src={images+'clubhouse.webp'} width={1170} height={655} loading="lazy" alt="Barbers and their clients inside the shop"/><figcaption>ON THE FLOOR</figcaption></figure></div></div>
  <div className="mw-gallery-end"><a href={midwood.instagram} className="mw-text-link">More on Instagram <span aria-hidden="true">+</span></a>{!standalone&&<Link href="/gallery" className="mw-text-link">See the gallery <span aria-hidden="true">+</span></Link>}</div>
 </section>;
}
export function VisitSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="visit" className={'mw-visit mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>COME FIND US</span><span>28205 / CHARLOTTE</span></div>
  <div className="mw-visit-grid"><div><Heading data-mw-reveal="editorial">2915<br/><span className="mw-heading-accent">The Plaza.</span></Heading></div><div className="mw-visit-card"><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a><p>Book ahead, or call to check same-day availability.</p><a href="https://www.google.com/maps/search/?api=1&query=Midwood+Barbers+2915+The+Plaza+Charlotte+NC" className="mw-text-link">Get directions <span aria-hidden="true">+</span></a><BookingButton href="/barbers" label="Book an appointment"/></div></div>
 </section>;
}

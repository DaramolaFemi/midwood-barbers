import Link from 'next/link';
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
const services=[{name:'Haircuts',detail:'Classic cuts, fades and styles.'},{name:'Beard grooming',detail:'Trim, shape and clean up.'},{name:'Traditional shaves',detail:'Time-honored barbering.'}];
export function AwardsSection(){
 return <section className="mw-awards" aria-label="Awards and recognition" data-mw-zone="">
  <div className="mw-awards-label"><i/> LOCAL RECOGNITION</div>
  <div className="mw-awards-main"><strong data-mw-reveal="editorial">3<span>×</span></strong><div><b>GOLD WINNER</b><span>CHARLOTTE OBSERVER</span><span>2024 / 2025 / 2026</span></div></div>
  <div className="mw-awards-nest"><span>BEST IN THE NEST</span><b>First place.<br/>Five years.</b></div>
 </section>;
}
export function AboutSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="about" className={'mw-about mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>THE SHOP</span><span>PLAZA MIDWOOD / NODA</span></div>
  <div className="mw-about-grid">
   <figure className="mw-about-photo" data-mw-reveal="photo"><img src={images+'clubhouse.webp'} alt="Barbers working with clients inside Midwood Barbers" width={1170} height={655} loading="lazy" decoding="async"/><figcaption>INSIDE THE SHOP · CHARLOTTE</figcaption></figure>
   <div className="mw-about-copy"><span className="mw-kicker">A place of your own.</span><Heading data-mw-reveal="editorial">The cut.<br/><em>The company.</em></Heading><p>Old-school barbering meets the neighborhood clubhouse. Come for a fresh cut, stay for the conversation, a game of pool or a complimentary beer for guests of legal drinking age. Kids are welcome, too.</p>{!standalone&&<Link href="/our-story" className="mw-text-link">Get to know us <span aria-hidden="true">+</span></Link>}</div>
  </div>
  {standalone&&<div className="mw-story-extra"><figure data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" alt="Skateboarder outside the Midwood Barbers storefront"/><figcaption>THE PLAZA · OUTSIDE THE SHOP</figcaption></figure><div><h2>Rooted in the neighborhood.</h2><p>Plaza Midwood and NoDa are at the heart of the shop’s identity. A welcoming room, an independent spirit and a team committed to their craft.</p><Link className="mw-text-link" href="/contact">Find the shop <span aria-hidden="true">+</span></Link></div></div>}
 </section>;
}
export function ServicesSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="services" className={'mw-services mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>THE CRAFT</span><span>TRADITIONAL BARBERING</span></div>
  <div className="mw-service-grid">
   <div className="mw-service-intro"><Heading data-mw-reveal="editorial">Good things<br/>take <em>craft.</em></Heading><p>From a fresh fade to a traditional shave, choose the service and the barber that suit you.</p><a className="mw-text-link" href={midwood.booking.directory}>View appointments <span aria-hidden="true">+</span></a></div>
   <div className="mw-service-menu">{services.map(s=><div key={s.name} className="mw-service-row"><div><h3>{s.name}</h3><p>{s.detail}</p></div><a href={midwood.booking.directory} aria-label={'Find appointments for '+s.name}>Book <span aria-hidden="true">+</span></a></div>)}<p className="mw-service-note">Individual barbers set their services, prices and availability. Check their booking profiles for current details.</p></div>
  </div>
 </section>;
}
export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const names=standalone?midwoodBarberNames:midwoodBarberNames.slice(0,6);
 return <section id="barbers" className={'mw-barbers mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>BEHIND THE CHAIR</span><span>THE PEOPLE</span></div>
  <div className="mw-barber-top"><div><Heading data-mw-reveal="editorial">Different hands.<br/><em>One shop.</em></Heading><p>Find your barber, not just your haircut.</p></div><figure data-mw-reveal="photo"><img src={images+'craft.webp'} alt="A busy day with the Midwood barber team" width={1170} height={844} loading="lazy" decoding="async"/><figcaption>AT WORK · MIDWOOD BARBERS</figcaption></figure></div>
  <div className="mw-roster" aria-label="Barber booking directory">{names.map(name=><a key={name} href={bookLinks[name]||midwood.booking.directory}><span>{name}</span><small>{bookLinks[name]?'BOOK':'DIRECTORY'} <b aria-hidden="true">+</b></small></a>)}</div>
  <div className="mw-roster-end"><span>Appointments and availability via individual booking profiles.</span>{!standalone&&<Link href="/barbers" className="mw-text-link">Meet the full team <span aria-hidden="true">+</span></Link>}</div>
 </section>;
}
export function GallerySection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="gallery" className={'mw-gallery mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>THE NEIGHBORHOOD</span><span>CHARLOTTE / NC</span></div>
  <Heading data-mw-reveal="editorial">In our <em>element.</em></Heading>
  <div className="mw-gallery-grid"><figure className="mw-gallery-street" data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" alt="Skater outside Midwood Barbers with its red and blue striped awning"/><figcaption>OUT FRONT</figcaption></figure><div className="mw-gallery-aside"><div className="mw-gallery-quote"><span>FROM THE STREET<br/>TO THE SEAT.</span><div aria-hidden="true" className="mw-gallery-stripe"/></div><figure data-mw-reveal="photo"><img src={images+'clubhouse.webp'} width={1170} height={655} loading="lazy" alt="Barbers and their clients inside the shop"/><figcaption>ON THE FLOOR</figcaption></figure></div></div>
  <div className="mw-gallery-end"><a href={midwood.instagram} className="mw-text-link">More on Instagram <span aria-hidden="true">+</span></a>{!standalone&&<Link href="/gallery" className="mw-text-link">See the gallery <span aria-hidden="true">+</span></Link>}</div>
 </section>;
}
export function VisitSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="visit" className={'mw-visit mw-section'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-section-label"><span>COME FIND US</span><span>28205 / CHARLOTTE</span></div>
  <div className="mw-visit-grid"><div><span className="mw-kicker">YOUR CHAIR IS HERE.</span><Heading data-mw-reveal="editorial">2915<br/><em>The Plaza.</em></Heading></div><div className="mw-visit-card"><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a><p>Book ahead, or call to check same-day availability.</p><a href="https://www.google.com/maps/search/?api=1&query=Midwood+Barbers+2915+The+Plaza+Charlotte+NC" className="mw-text-link">Get directions <span aria-hidden="true">+</span></a><Link className="mw-visit-book" href="/barbers">Book your visit <span aria-hidden="true">+</span></Link></div></div>
 </section>;
}

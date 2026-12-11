import Link from 'next/link';
import BookingButton from './BookingButton';
import {midwood} from '@/lib/midwood';

const images='/images/midwood/editorial/';
export {default as AwardsSection} from './AwardsDisplay';
export function AboutSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="about" className={'mw-about mw-section mw-about-editorial'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-about-grid">
   <Heading className="mw-about-headline" data-mw-reveal="editorial">More than <span className="mw-heading-accent">a haircut.</span></Heading>
   <div className="mw-about-art" data-mw-reveal="photo">
    <figure className="mw-about-photo">
     <img src={images+'clubhouse.webp'} alt="Barbers working with clients inside Midwood Barbers on The Plaza in Charlotte, North Carolina" width={1170} height={655} loading="lazy" decoding="async"/>
     <figcaption>Inside Midwood Barbers, Charlotte.</figcaption>
    </figure>
   </div>
   <div className="mw-about-copy">
    <p className="mw-about-lede">Old-school grooming. A place to feel at home.</p>
    <p>At Midwood Barbers, traditional men’s grooming meets a relaxed neighborhood clubhouse. Serving Plaza Midwood and NoDa in Charlotte, NC, we welcome you to enjoy a game of pool or a complimentary beer for guests of legal drinking age. Kids are welcome, too.</p>
    {!standalone&&<Link href="/our-story" className="mw-text-link">Get to know us <span aria-hidden="true">+</span></Link>}
    {standalone&&<Link href="/barbers" className="mw-text-link">Meet our barbers <span aria-hidden="true">+</span></Link>}
   </div>
  </div>
  {standalone&&<div className="mw-story-extra"><figure data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" decoding="async" alt="Skateboarder outside the Midwood Barbers storefront on The Plaza"/><figcaption>The Plaza · Outside the shop</figcaption></figure><div><h2>Rooted in the neighborhood.</h2><p>Our aim is to give the NoDa and Plaza Midwood community a comfortable place to enjoy traditional barber services, spend time with friends and unwind.</p><Link className="mw-text-link" href="/contact">Find the shop <span aria-hidden="true">+</span></Link></div></div>}
 </section>;
}
export {ServicesSection,BarbersSection} from './MidwoodInteractiveSections';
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

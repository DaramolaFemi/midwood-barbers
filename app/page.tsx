import HomeHero from '@/components/HomeHero';
import {midwood} from '@/lib/midwood';

export default function Home(){
 return <div className="mw-home">
  <HomeHero/>
  <div className="mw-award-rail"><span>CHARLOTTE’S BEST</span><span>2026 WINNER</span><span>THE CHARLOTTE OBSERVER</span></div>
  <section id="about" className="mw-editorial mw-about" data-qs-zone="">
   <p className="mw-kicker">The shop / Charlotte, NC</p>
   <div><h2 data-qs-reveal="editorial">More than<br/>a haircut.</h2><p>Traditional barbering with the atmosphere of a neighbourhood clubhouse. A place for good conversation, great cuts and a little time for yourself.</p><a className="mw-text-link" href="#visit">Come find us</a></div>
  </section>
  <section id="services" className="mw-editorial mw-services" data-qs-zone="">
   <p className="mw-kicker">The craft</p>
   <div><h2 data-qs-reveal="editorial">In good<br/>hands.</h2><div className="mw-service-lines"><p>Haircuts</p><p>Beard grooming</p><p>Traditional shaves</p></div><a className="mw-text-link" href={midwood.booking.url}>Explore services &amp; availability</a></div>
  </section>
  <section id="barbers" className="mw-editorial mw-barbers" data-qs-zone="">
   <p className="mw-kicker">Behind the chair</p>
   <div><h2 data-qs-reveal="editorial">Meet your<br/>barber.</h2><p>Find a barber and choose a time that works for you.</p><a className="mw-text-link" href={midwood.booking.directory}>Explore the team</a></div>
  </section>
  <section id="visit" className="mw-editorial mw-visit" data-qs-zone="">
   <p className="mw-kicker">Find us</p>
   <div><h2 data-qs-reveal="editorial">2915<br/>The Plaza.</h2><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><p><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></p><a className="mw-text-link" href={midwood.booking.url}>Book your visit</a></div>
  </section>
 </div>;
}

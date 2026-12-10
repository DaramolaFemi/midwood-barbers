import {midwood} from '@/lib/midwood';

export function AboutSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?"h1":"h2";
 return (<section id="about" className="mw-editorial mw-about" data-mw-zone="">
   <p className="mw-kicker">The shop / Charlotte, NC</p>
   <div><Heading data-mw-reveal="editorial">More than<br/>a haircut.</Heading><p>Traditional barbering with the atmosphere of a neighbourhood clubhouse. A place for good conversation, great cuts and a little time for yourself.</p><a className="mw-text-link" href="/contact">Come find us</a></div>
  </section>);
}

export function ServicesSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?"h1":"h2";
 return (<section id="services" className="mw-editorial mw-services" data-mw-zone="">
   <p className="mw-kicker">The craft</p>
   <div><Heading data-mw-reveal="editorial">In good<br/>hands.</Heading><div className="mw-service-lines"><p>Haircuts</p><p>Beard grooming</p><p>Traditional shaves</p></div><a className="mw-text-link" href={midwood.booking.url}>Explore services &amp; availability</a></div>
  </section>);
}

export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?"h1":"h2";
 return (<section id="barbers" className="mw-editorial mw-barbers" data-mw-zone="">
   <p className="mw-kicker">Behind the chair</p>
   <div><Heading data-mw-reveal="editorial">Meet your<br/>barber.</Heading><p>Find a barber and choose a time that works for you.</p><a className="mw-text-link" href={midwood.booking.directory}>Explore the team</a></div>
  </section>);
}

export function VisitSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?"h1":"h2";
 return (<section id="visit" className="mw-editorial mw-visit" data-mw-zone="">
   <p className="mw-kicker">Find us</p>
   <div><Heading data-mw-reveal="editorial">2915<br/>The Plaza.</Heading><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><p><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></p><a className="mw-text-link" href={midwood.booking.url}>Book your visit</a></div>
  </section>);
}

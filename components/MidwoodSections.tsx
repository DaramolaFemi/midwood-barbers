import Link from 'next/link';

const images='/images/midwood/editorial/';
export {default as AwardsSection} from './AwardsDisplay';
export function AboutSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="about" className={'mw-about mw-section mw-about-editorial'+(standalone?' mw-standalone':'')} data-mw-zone="">
  <div className="mw-about-grid">
   <Heading className="mw-about-headline" data-mw-reveal="editorial">More than <span className="mw-heading-accent">a haircut.</span></Heading>
   <div className="mw-about-art" data-mw-reveal="photo">
    <figure className="mw-about-photo">
     <img src={images+(standalone?'clubhouse.webp':'about-shop.webp')} alt="Barbers working with clients inside Midwood Barbers on The Plaza in Charlotte, North Carolina" width={standalone?1170:1248} height={standalone?655:1214} loading="lazy" decoding="async"/>
     <figcaption>Inside Midwood Barbers, Charlotte.</figcaption>
    </figure>
   </div>
   <div className="mw-about-copy">
    <p className="mw-about-lede"><span>Old-school grooming.</span><span>A place to feel at home.</span></p>
    <p>At Midwood Barbers, traditional men’s grooming meets a relaxed neighborhood clubhouse. Serving Plaza Midwood and NoDa in Charlotte, NC, we welcome you to enjoy a game of pool or a complimentary beer for guests of legal drinking age. Kids are welcome, too.</p>
    {!standalone&&<Link href="/our-story" className="mw-text-link">Get to know us <span aria-hidden="true">+</span></Link>}
    {standalone&&<Link href="/barbers" className="mw-text-link">Meet our barbers <span aria-hidden="true">+</span></Link>}
   </div>
  </div>
  {standalone&&<div className="mw-story-extra"><figure data-mw-reveal="photo"><img src={images+'street.webp'} width={1017} height={1250} loading="lazy" decoding="async" alt="Skateboarder outside the Midwood Barbers storefront on The Plaza"/><figcaption>The Plaza · Outside the shop</figcaption></figure><div><h2>Rooted in the neighborhood.</h2><p>Our aim is to give the NoDa and Plaza Midwood community a comfortable place to enjoy traditional barber services, spend time with friends and unwind.</p><Link className="mw-text-link" href="/contact">Find the shop <span aria-hidden="true">+</span></Link></div></div>}
 </section>;
}
export {ServicesSection,BarbersSection} from './MidwoodInteractiveSections';
export {GallerySection,VisitSection} from './MidwoodExperience';

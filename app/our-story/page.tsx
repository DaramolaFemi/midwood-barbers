import type {Metadata} from 'next';
import Link from 'next/link';
import BookingButton from '@/components/BookingButton';

export const metadata:Metadata={
 title:'About Our Charlotte Barbershop',
 description:'Get to know Midwood Barbers, a traditional gentlemen’s barbershop serving Plaza Midwood and NoDa in Charlotte, NC. Enjoy old-school grooming, pool and a welcoming neighborhood atmosphere.'
};
const imageRoot='/images/midwood/editorial/';

export default function Page(){
 return <article className="mw-story-edition">
  <section className="mw-story-opening" data-mw-zone="" aria-labelledby="mw-story-title">
   <div className="mw-story-opening-inner">
    <div className="mw-story-opening-copy">
     <p className="mw-story-overline">About Midwood Barbers / Charlotte, NC</p>
     <h1 id="mw-story-title" data-mw-reveal="editorial">More than<br/><span>a haircut.</span></h1>
     <p className="mw-story-intro">Old-world barbering for the modern gentleman. A neighborhood place to sit back, relax and enjoy the craft of grooming.</p>
     <Link href="/barbers" className="mw-story-inline">Meet the barbers <span aria-hidden="true">+</span></Link>
    </div>
    <figure className="mw-story-opening-photo" data-mw-reveal="photo">
     <img src={imageRoot+'street.webp'} alt="A skateboarder outside the Midwood Barbers storefront on The Plaza" width={1017} height={1250} fetchPriority="high" decoding="async"/>
     <figcaption><span>Midwood Barbers</span><span>2915 The Plaza</span></figcaption>
    </figure>
   </div>
  </section>
  <section className="mw-story-chapter" data-mw-zone="">
   <div className="mw-story-chapter-head"><span className="mw-story-chapter-number" aria-hidden="true">I.</span><h2 data-mw-reveal="editorial">Rooted in the <em>neighborhood.</em></h2></div>
   <div className="mw-story-chapter-grid">
    <figure className="mw-story-room" data-mw-reveal="photo"><img src={imageRoot+'clubhouse.webp'} alt="Customers and barbers inside the Midwood Barbers clubhouse" width={1170} height={655} loading="lazy" decoding="async"/><figcaption>Inside the shop, Charlotte.</figcaption></figure>
    <div className="mw-story-chapter-copy"><p className="mw-story-lede">A barbershop with the spirit of a gentlemen’s club.</p><p>Serving the Plaza Midwood and NoDa communities, Midwood brings traditional barber services into a comfortable, friendly space. Our aim is to give the neighborhood a place to enjoy good grooming and take a break from everyday life.</p><Link href="/contact" className="mw-story-inline">Find our shop <span aria-hidden="true">+</span></Link></div>
   </div>
  </section>
  <section className="mw-story-club" data-mw-zone="">
   <div className="mw-story-club-inner">
    <div className="mw-story-club-copy"><span className="mw-story-chapter-number" aria-hidden="true">II.</span><h2 data-mw-reveal="editorial">Make yourself <em>at home.</em></h2><p>Come for a haircut, or simply enjoy a moment away from the day. There’s room to relax before or after your appointment.</p>
     <ul className="mw-story-amenities"><li><strong>Pool table</strong><span>Play a game while you wait.</span></li><li><strong>Complimentary beer</strong><span>For guests of legal drinking age.</span></li><li><strong>Kids welcome</strong><span>Children are welcome at Midwood.</span></li></ul>
    </div>
    <figure className="mw-story-club-photo" data-mw-reveal="photo"><img src={imageRoot+'craft.webp'} alt="The Midwood team serving clients on the shop floor" width={1170} height={844} loading="lazy" decoding="async"/><figcaption>Behind the chair.</figcaption></figure>
   </div>
  </section>
  <section className="mw-story-close" data-mw-zone=""><div><p className="mw-story-overline">Traditional men’s grooming in Charlotte</p><h2 data-mw-reveal="editorial">The art of <em>grooming.</em></h2><p>From haircuts and beard trims to traditional shaves, discover the services offered by our barbers.</p></div><div className="mw-story-close-actions"><BookingButton href="/barbers"/><Link href="/services" className="mw-story-inline">Explore services <span aria-hidden="true">+</span></Link></div></section>
 </article>;
}

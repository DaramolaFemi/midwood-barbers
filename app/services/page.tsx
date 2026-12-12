import type {Metadata} from 'next';
import Link from 'next/link';
import BookingButton from '@/components/BookingButton';
import {midwood} from '@/lib/midwood';
import {bookLinks} from '@/lib/midwood-directory';
import {serviceChapters} from '@/lib/midwood-service-guide';
export const metadata:Metadata={title:'Haircuts, Beard Trims & Traditional Shaves in Charlotte, NC',description:'Explore the Midwood Barbers service menu: classic haircuts, skin fades, beard grooming, traditional shaves, haircut and beard combinations and kids’ cuts. Browse individual Booksy listings and book your barber.'};
const photos='/images/midwood/editorial/';
export default function ServicesPage(){
 return <article className="mw-service-guide" aria-labelledby="mw-service-title">
  <section className="mw-guide-cover" data-mw-zone="">
   <div className="mw-guide-cover-inner">
    <div className="mw-guide-mast"><span>MIDWOOD BARBERS / SERVICE MENU</span><span>CHARLOTTE, NC</span></div>
    <div className="mw-guide-cover-grid">
     <div className="mw-guide-cover-copy"><h1 id="mw-service-title">THE<br/>CRAFT<span>.</span></h1><p className="mw-guide-deck">Old-school grooming. Done with care.</p><p>Haircuts, fades, beard work and traditional shaves in the heart of Plaza Midwood.</p><div className="mw-guide-cover-actions"><a href="#haircuts" className="mw-guide-primary">Explore the menu <span aria-hidden="true">+</span></a><Link href="/barbers" className="mw-guide-text">Choose your barber <span aria-hidden="true">+</span></Link></div></div>
     <figure className="mw-guide-cover-photo" data-mw-reveal="photo"><div className="mw-guide-cover-optic"><img src={photos+'gallery-09.webp'} width={1254} height={1254} alt="A Midwood barber finishing a men’s haircut with a straight razor neck shave" fetchPriority="high" decoding="async"/></div><figcaption><span>THE FINISHING TOUCH.</span><span>2915 THE PLAZA</span></figcaption></figure>
    </div>
   </div>
  </section>
  <div className="mw-guide-index-wrap"><nav className="mw-guide-index" aria-label="Service menu chapters">{serviceChapters.map(chapter=><a key={chapter.id} href={'#'+chapter.id}><span>{chapter.number}.</span>{chapter.short}</a>)}</nav></div>
  <div className="mw-guide-menu">
   <div className="mw-guide-note"><strong>Your barber. Your service.</strong><p>Examples below come from individual Booksy listings. Prices and appointment lengths are not fixed shop-wide rates. Confirm the latest details on your barber’s profile before booking.</p></div>
   {serviceChapters.map((chapter,index)=><section key={chapter.id} id={chapter.id} className="mw-guide-chapter" data-mw-zone="" aria-labelledby={'title-'+chapter.id}>
    <header className="mw-guide-chapter-heading"><span className="mw-guide-number" aria-hidden="true">{chapter.number}.</span><div><h2 id={'title-'+chapter.id} data-mw-reveal="editorial">{chapter.name}<span>.</span></h2><p>{chapter.intro}</p></div></header>
    <div className="mw-guide-chapter-grid">
     {index!==0&&<figure className="mw-guide-chapter-photo" data-mw-reveal="photo"><img src={photos+chapter.photo} alt={chapter.alt} loading="lazy" decoding="async" style={{objectPosition:chapter.position}}/><figcaption>THE MIDWOOD EXPERIENCE / {chapter.number}</figcaption></figure>}
     <div className={'mw-guide-offerings'+(index===0?' mw-guide-offerings-wide':'')}>
      {chapter.offerings.map(item=><div className="mw-guide-offering" key={item.name}><h3>{item.name}</h3><p>{item.description}</p><div className="mw-guide-examples">{item.examples.map(example=><a className="mw-guide-example" key={example.barber} href={bookLinks[example.barber]}><span className="mw-guide-example-name">{example.barber}</span><span className="mw-guide-example-rate"><strong>{example.price}</strong><small>{example.time}</small></span><span className="mw-guide-example-book">Book <b aria-hidden="true">+</b></span></a>)}</div></div>)}
     </div>
    </div>
   </section>)}
  </div>
  <section className="mw-guide-end" data-mw-zone=""><div className="mw-guide-end-inner"><div><span className="mw-guide-kicker">Before you visit</span><h2>Find your chair<span>.</span></h2><p>Come for the cut. Enjoy the clubhouse atmosphere, a game of pool or a complimentary beer if you are of legal drinking age.</p></div><div className="mw-guide-end-actions"><BookingButton href="/barbers"/><Link href="/faq" className="mw-guide-text">Questions before your visit <span aria-hidden="true">+</span></Link><a href={midwood.booking.directory} className="mw-guide-text">All barber booking profiles <span aria-hidden="true">+</span></a></div></div></section>
 </article>;
}

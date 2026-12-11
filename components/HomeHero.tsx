import Link from 'next/link';
import {midwood} from '@/lib/midwood';

export default function HomeHero(){
 return <section className="mw-hero" aria-labelledby="mw-hero-title">
  <div className="mw-mast">
   <div className="mw-mast-meta"><span>THE PLAZA / CHARLOTTE, NC</span><span className="mw-mast-edition"><i/> INDEPENDENT BARBERING</span></div>
   <h1 id="mw-hero-title"><span>MIDWOOD</span><span>BARBERS<span className="mw-title-period">.</span></span></h1>
  </div>
  <div className="mw-hero-frame">
   <div className="mw-hero-media"><picture><source media="(max-width: 720px)" srcSet="/images/midwood/hero/mobile.webp"/><img src="/images/midwood/hero/desktop.webp" alt="" width={1536} height={864} fetchPriority="high" decoding="async"/></picture></div>
   <div className="mw-hero-shadow"/>
   <div className="mw-hero-award">
    <span className="mw-award-kicker"><i/> CHARLOTTE’S BEST</span>
    <p>Award-winning<br/>barbershop.</p>
    <div className="mw-award-foot"><span>THE CHARLOTTE<br/>OBSERVER</span><strong>2026</strong></div>
   </div>
   <div className="mw-hero-corner" aria-hidden="true"><span>THE ART OF</span><span>THE EVERYDAY.</span></div>
   <div className="mw-frame-edge" aria-hidden="true"/>
  </div>
  <div className="mw-hero-ticket">
   <div className="mw-ticket-copy"><span className="mw-kicker">2915 THE PLAZA</span><p>Good cuts. Good company.</p></div>
   <Link href="/barbers" className="mw-ticket-action"><span>Find your barber</span><span className="mw-ticket-small">BOOK A CHAIR</span><span className="mw-ticket-mark" aria-hidden="true">+</span></Link>
  </div>
 </section>;
}

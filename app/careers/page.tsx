import type {Metadata} from 'next';
import Link from 'next/link';
import {midwood} from '@/lib/midwood';

export const metadata:Metadata={
 title:'Barber Careers in Charlotte, NC',
 description:'Interested in barbering at Midwood Barbers in Charlotte? Get to know our traditional grooming craft, Plaza Midwood and NoDa community, and how to introduce yourself to the shop.',
};
const photos='/images/midwood/editorial/';
const emailSubject='Career inquiry | Midwood Barbers';
const emailBody='Hello Midwood Barbers,\n\nI would like to ask about possible barbering opportunities at your shop.\n\nName:\nBarbering experience:\nNorth Carolina license status:\nPortfolio or Instagram:\nPreferred contact:\n\nA little about me:\n\nThank you.';
const inquiry='mailto:'+midwood.email+'?subject='+encodeURIComponent(emailSubject)+'&body='+encodeURIComponent(emailBody);

export default function CareersPage(){
 return <article className="mw-career" aria-labelledby="mw-career-title">
  <section className="mw-career-poster" data-mw-zone="">
   <div className="mw-career-poster-inner">
    <div className="mw-career-mast"><span><i aria-hidden="true"/> MIDWOOD BARBERS / CAREERS</span><span>CHARLOTTE, NC</span></div>
    <div className="mw-career-hero-grid">
     <div className="mw-career-poster-copy">
      <p className="mw-career-eyebrow">For the people behind the chair.</p>
      <h1 id="mw-career-title"><span>MAKE</span><span>YOUR</span><span>MARK<span className="mw-career-stop">.</span></span></h1>
      <p className="mw-career-deck">Good grooming takes skill. A good barbershop takes people who care about their craft and their community.</p>
      <a className="mw-career-cta" href="#career-inquiry">Introduce yourself <span aria-hidden="true">+</span></a>
     </div>
     <div className="mw-career-poster-art">
      <figure className="mw-career-lead-photo"><div className="mw-career-photo-reveal" data-mw-reveal="career-print"><img src={photos+'gallery-01.webp'} alt="Barbers working with clients inside Midwood Barbers in Charlotte" width={1280} height={930} fetchPriority="high" decoding="async"/></div><figcaption><span>THE PEOPLE BEHIND THE CRAFT.</span><span>THE PLAZA / CLT</span></figcaption></figure>
      <div className="mw-career-poster-tag" aria-hidden="true"><span>GOOD WORK.</span><span>GOOD COMPANY.</span></div>
     </div>
    </div>
    <div className="mw-career-poster-foot"><span>OLD-SCHOOL CRAFT. NEIGHBORHOOD SOUL.</span><span>2915 THE PLAZA</span></div>
   </div>
  </section>
  <section className="mw-career-culture" data-mw-zone="">
   <div className="mw-career-culture-inner">
    <div className="mw-career-culture-head"><p className="mw-career-index">01 / The shop</p><h2 data-mw-reveal="editorial">A craft.<br/> <em>A community.</em></h2><p>Midwood is a neighborhood barbershop serving Plaza Midwood and NoDa. Traditional grooming and a relaxed clubhouse atmosphere are at the heart of what we do.</p></div>
    <div className="mw-career-contact-sheet">
     <figure className="mw-career-room"><div data-mw-reveal="career-print"><img src={photos+'gallery-05.webp'} alt="Wide view of the Midwood Barbers shop floor with barbers and clients at their stations" width={1280} height={739} loading="lazy" decoding="async"/></div><figcaption><span>INSIDE THE SHOP</span><span>01</span></figcaption></figure>
     <figure className="mw-career-street"><div data-mw-reveal="career-print"><img src={photos+'plaza-storefront.webp'} alt="Midwood Barbers storefront at 2915 The Plaza with its red, white and blue awning" width={1111} height={1179} loading="lazy" decoding="async"/></div><figcaption><span>THE NEIGHBORHOOD</span><span>02</span></figcaption></figure>
     <div className="mw-career-sheet-note"><span>From the street<br/>to the seat.</span><Link href="/our-story">Get to know Midwood <b aria-hidden="true">+</b></Link></div>
    </div>
    <div className="mw-career-values"><div><h3>Respect the craft.</h3><p>Classic haircuts, fades, beard grooming and traditional shaves.</p></div><div><h3>Make people feel welcome.</h3><p>A comfortable shop with a friendly atmosphere, where children are welcome too.</p></div><div><h3>Know your neighborhood.</h3><p>Good service starts with the people who walk through the door.</p></div></div>
   </div>
  </section>
  <section className="mw-career-inquiry" id="career-inquiry" data-mw-zone="" aria-labelledby="mw-career-inquiry-title">
   <div className="mw-career-inquiry-inner">
    <div className="mw-career-inquiry-copy"><p className="mw-career-index">02 / Start a conversation</p><h2 id="mw-career-inquiry-title" data-mw-reveal="editorial">Show us<br/>your <em>work.</em></h2><p>Interested in working at Midwood? Introduce yourself, share a little about your experience and let the shop know what you bring to the chair.</p><p className="mw-career-status">General career inquiries only. Contact the shop to confirm current opportunities.</p></div>
    <div className="mw-career-letter" data-mw-reveal="career-print">
     <div className="mw-career-letter-head"><span>YOUR INTRODUCTION</span><span>TO / MIDWOOD</span></div>
     <h3>Tell us about yourself.</h3>
     <ol><li><span>Your name and contact details</span></li><li><span>Your barbering experience</span></li><li><span>Your North Carolina barber license status</span></li><li><span>A portfolio or link to your work</span></li></ol>
     <a href={inquiry} className="mw-career-send">Write an introduction <span aria-hidden="true">+</span></a>
     <a className="mw-career-call" href={midwood.location.telephoneHref}>Prefer to call? {midwood.location.phone}</a>
     <p className="mw-career-mail-note">Opens your email app with a draft. Nothing is sent automatically.</p>
    </div>
   </div>
  </section>
 </article>;
}

'use client';
import {useRef,type PointerEvent} from 'react';
import Link from 'next/link';
import BookingButton from './BookingButton';

export default function HomeHero(){
 const art=useRef<HTMLDivElement>(null);
 function move(event:PointerEvent<HTMLDivElement>){
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const bounds=event.currentTarget.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const x=(event.clientX-bounds.left)/bounds.width-.5;
  const y=(event.clientY-bounds.top)/bounds.height-.5;
  art.current?.style.setProperty('--mw-art-x',String(x));
  art.current?.style.setProperty('--mw-art-y',String(y));
 }
 function reset(){
  art.current?.style.setProperty('--mw-art-x','0');
  art.current?.style.setProperty('--mw-art-y','0');
 }
 return <section className="mw-home-editorial" aria-labelledby="mw-hero-title">
  <div className="mw-ed-layout">
   <div className="mw-ed-copy">
    <div className="mw-ed-kicker mw-ed-enter"><span className="mw-ed-stripes" aria-hidden="true"/><span>THE PLAZA / CHARLOTTE, NC</span></div>
    <h1 id="mw-hero-title" className="mw-ed-wordmark"><span className="mw-ed-line"><span>MIDWOOD</span></span><span className="mw-ed-line mw-ed-line-metal"><span>BARBERS<span className="mw-ed-period">.</span></span></span></h1>
    <div className="mw-ed-description mw-ed-enter">
     <span className="mw-ed-rule" aria-hidden="true"/>
     <p>Old-school craft.<br/><em>Neighborhood soul.</em></p>
     <span className="mw-ed-description-note">Award-winning barbering.<br/>A place to make yourself at home.</span>
    </div>
    <div className="mw-ed-actions mw-ed-enter"><BookingButton href="/barbers"/><Link href="/our-story" className="mw-ed-story">The Midwood story <span aria-hidden="true">+</span></Link></div>
   </div>
   <div className="mw-ed-art" ref={art} onPointerMove={move} onPointerLeave={reset}>
    <div className="mw-ed-backplate" aria-hidden="true"/>
    <figure className="mw-ed-street">
     <img src="/images/midwood/editorial/street.webp" alt="A skateboarder outside the Midwood Barbers storefront on The Plaza" width={1017} height={1250} fetchPriority="high" decoding="async"/>
     <figcaption><span>OUTSIDE THE SHOP</span><span>2915 THE PLAZA</span></figcaption>
    </figure>
    <div className="mw-ed-inset-wrap">
     <figure className="mw-ed-inset"><img src="/images/midwood/editorial/craft.webp" alt="The Midwood team at work with customers" width={1170} height={844} decoding="async"/><figcaption>BEHIND THE CHAIR.</figcaption></figure>
    </div>
    <div className="mw-ed-seal"><span>CHARLOTTE OBSERVER</span><strong>GOLD</strong><span>2024 / 2025 / 2026</span></div>
    <span className="mw-ed-art-index" aria-hidden="true">MIDWOOD / NC</span>
   </div>
  </div>
  <div className="mw-ed-bottom"><span><i aria-hidden="true"/> IN THE NEIGHBORHOOD. AT HOME IN THE CHAIR.</span><a href="#about">Discover Midwood <span aria-hidden="true">↓</span></a></div>
 </section>
}

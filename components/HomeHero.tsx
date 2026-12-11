import BookingButton from './BookingButton';

export default function HomeHero(){
 return <section className="mw-hero mw-hero-revision" aria-labelledby="mw-hero-title" data-mw-zone="">
  <div className="mw-hero-frame">
   <div className="mw-hero-media"><picture><source media="(max-width: 720px)" srcSet="/images/midwood/hero/mobile.webp"/><img src="/images/midwood/hero/desktop.webp" alt="" width={1536} height={864} fetchPriority="high" decoding="async"/></picture></div>
   <div className="mw-hero-optics" aria-hidden="true"><span className="mw-hero-light"/><span className="mw-hero-reflection"/></div>
   <div className="mw-hero-shadow" aria-hidden="true"/>
   <div className="mw-hero-composition">
    <h1 id="mw-hero-title"><span className="mw-title-line"><span className="mw-hero-foil">MIDWOOD</span></span><span className="mw-title-line mw-title-second">BARBERS<span aria-hidden="true">.</span></span></h1>
    <p className="mw-hero-positioning">Award-winning barbershop</p>
    <div className="mw-hero-actions"><BookingButton href="/barbers"/><span className="mw-hero-recognition">Charlotte’s Best<br/><b>2026 winner</b></span></div>
   </div>
  </div>
 </section>;
}

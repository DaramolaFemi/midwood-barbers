import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {midwood} from '@/lib/midwood';

export default function HomeHero(){
 const desktop='/images/midwood/hero/desktop.webp';
 const mobile='/images/midwood/hero/mobile.webp';
 const hasDesktop=existsSync(join(process.cwd(),'public',desktop.slice(1)));
 const hasMobile=existsSync(join(process.cwd(),'public',mobile.slice(1)));
 return (
  <section className="mw-hero" aria-labelledby="mw-hero-title">
   <div className="mw-hero-media" aria-hidden="true">
    {hasDesktop || hasMobile ? <picture>
      {hasMobile && <source media="(max-width: 720px)" srcSet={mobile}/>}
      <img src={hasDesktop?desktop:mobile} alt="" width={hasDesktop?1536:864} height={hasDesktop?864:1536} fetchPriority="high" decoding="async"/>
    </picture> : <div className="mw-hero-fallback"/>}
   </div>
   <div className="mw-hero-shade" aria-hidden="true"/>
   <div className="mw-hero-content">
    <div className="mw-hero-overline"><span className="mw-award-mark" aria-hidden="true"/>Charlotte’s Best · 2026 winner</div>
    <h1 id="mw-hero-title"><span>AWARD-</span><span>WINNING</span><span>BARBERSHOP.</span></h1>
    <p className="mw-hero-location">Midwood Barbers <span aria-hidden="true">/</span> Charlotte, NC</p>
    <a className="mw-cta mw-hero-cta" href={midwood.booking.url}>Book your chair <span aria-hidden="true">↗</span></a>
   </div>
   <div className="mw-hero-index" aria-hidden="true"><span>2915 THE PLAZA</span><span>CHARLOTTE, NC</span></div>
  </section>
 );
}

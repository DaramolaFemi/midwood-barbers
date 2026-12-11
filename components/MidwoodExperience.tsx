'use client';
import {useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import Link from 'next/link';
import {midwood} from '@/lib/midwood';
import {serviceItems} from '@/lib/midwood-directory';

const local='/images/midwood/editorial/';
const gallery=[
 {src:local+'street.webp',alt:'Skateboarder outside Midwood Barbers on The Plaza',label:'Out front',fallback:local+'street.webp'},
 {src:serviceItems[0].image,alt:serviceItems[0].alt,label:'The cut',fallback:serviceItems[0].fallback},
 {src:local+'clubhouse.webp',alt:'Barbers and customers inside Midwood Barbers',label:'The clubhouse',fallback:local+'clubhouse.webp'},
 {src:serviceItems[1].image,alt:serviceItems[1].alt,label:'The details',fallback:serviceItems[1].fallback},
 {src:local+'craft.webp',alt:'A busy day on the shop floor at Midwood Barbers',label:'On the floor',fallback:local+'craft.webp'},
 {src:serviceItems[2].image,alt:serviceItems[2].alt,label:'The tradition',fallback:serviceItems[2].fallback}
];
export function GallerySection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [active,setActive]=useState(2);
 const [failed,setFailed]=useState<number[]>([]);
 const drag=useRef<{id:number;x:number;y:number}|null>(null);
 const ignoreClick=useRef(false);
 const count=gallery.length;
 function step(n:number){setActive(current=>(current+n+count)%count);}
 function offset(index:number){return (index-active+count+Math.floor(count/2))%count-Math.floor(count/2)}
 function down(event:PointerEvent<HTMLDivElement>){if(event.button!==0)return;drag.current={id:event.pointerId,x:event.clientX,y:event.clientY};ignoreClick.current=false}
 function up(event:PointerEvent<HTMLDivElement>){
  if(drag.current?.id!==event.pointerId)return;
  const dx=event.clientX-drag.current.x,dy=event.clientY-drag.current.y;
  drag.current=null;
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2){ignoreClick.current=true;step(dx<0?1:-1);}
 }
 return <section id="gallery" className="mw-section mw-arc-gallery" data-mw-zone="">
  <div className="mw-arc-head">
   <Heading data-mw-reveal="editorial">Inside <span>Midwood.</span></Heading>
   <p>A look inside our neighborhood barbershop, from the street to the seat.</p>
  </div>
  <div className="mw-arc-scene" aria-label="Midwood photography carousel" aria-roledescription="carousel" onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{drag.current=null}} onPointerLeave={()=>{drag.current=null}} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();step(event.key==='ArrowLeft'?-1:1)}}}>
   <div className="mw-arc-stage">
    {gallery.map((item,index)=>{
     const pos=offset(index),distance=Math.abs(pos),isActive=index===active;
     return <button type="button" className="mw-arc-print" key={item.src} style={{'--offset':pos,'--distance':distance,'--rise':distance*distance,'--tilt':pos*-17,'--depth':distance===0?0:-distance*48,zIndex:10-distance} as CSSProperties} aria-label={(failed.includes(index)?'Inside Midwood':item.label)+', photograph '+(index+1)+' of '+count} aria-pressed={isActive} tabIndex={distance>2?-1:0} onClick={()=>{if(ignoreClick.current){ignoreClick.current=false;return}setActive(index)}}>
      <img src={failed.includes(index)?item.fallback:item.src} alt={failed.includes(index)?'Midwood Barbers shop photograph':item.alt} loading="lazy" decoding="async" draggable={false} onError={()=>setFailed(current=>current.includes(index)?current:[...current,index])}/>
      <span className="mw-arc-print-edge" aria-hidden="true"/>
     </button>
    })}
   </div>
  </div>
  <div className="mw-arc-caption">
   <button type="button" className="mw-arc-nav" onClick={()=>step(-1)} aria-label="Previous photograph"><span className="mw-arc-chevron mw-arc-chevron-prev" aria-hidden="true"/></button>
   <div aria-live="polite"><span className="mw-arc-count">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><strong>{failed.includes(active)?'Inside the shop':gallery[active].label}</strong></div>
   <button type="button" className="mw-arc-nav" onClick={()=>step(1)} aria-label="Next photograph"><span className="mw-arc-chevron" aria-hidden="true"/></button>
  </div>
  <div className="mw-arc-links"><a href={midwood.instagram} className="mw-text-link">More on Instagram <span aria-hidden="true">+</span></a>{!standalone&&<Link href="/gallery" className="mw-text-link">Explore the gallery <span aria-hidden="true">+</span></Link>}</div>
 </section>;
}
const directions='https://www.google.com/maps/search/?api=1&query=Midwood+Barbers+2915+The+Plaza+Charlotte+NC';
export function VisitSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="visit" className="mw-section mw-plaza" data-mw-zone="">
  <div className="mw-plaza-inner">
   <div className="mw-plaza-photo" data-mw-reveal="photo">
    <figure><img src={local+'street.webp'} alt="Midwood Barbers storefront at 2915 The Plaza, Charlotte" width={1017} height={1250} loading="lazy" decoding="async"/><figcaption>Our shop on The Plaza</figcaption></figure>
   </div>
   <div className="mw-plaza-information">
    <div className="mw-plaza-kicker"><span className="mw-plaza-mark" aria-hidden="true"/>Find us in Charlotte, NC</div>
    <Heading data-mw-reveal="editorial"><span>2915</span> The Plaza.</Heading>
    <address>2915 The Plaza, Suite A<br/>Charlotte, NC 28205</address>
    <p>Book ahead or call before you walk in. We look forward to seeing you.</p>
    <div className="mw-plaza-actions"><a href={directions} className="mw-plaza-directions">Get directions <span aria-hidden="true">+</span></a><a href={midwood.location.telephoneHref} className="mw-plaza-phone">{midwood.location.phone}</a></div>
    {standalone&&<Link href="/barbers" className="mw-text-link">Choose a barber <span aria-hidden="true">+</span></Link>}
   </div>
  </div>
 </section>;
}

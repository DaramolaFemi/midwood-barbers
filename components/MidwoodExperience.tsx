'use client';
import {useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import Link from 'next/link';
import GalleryPhotoViewer from './GalleryPhotoViewer';
import {midwood} from '@/lib/midwood';
import {serviceItems} from '@/lib/midwood-directory';

const local='/images/midwood/editorial/';
const gallery=[
 {src:serviceItems[1].image,alt:serviceItems[1].alt,label:'The details',fallback:serviceItems[1].fallback},
 {src:serviceItems[2].image,alt:serviceItems[2].alt,label:'The tradition',fallback:serviceItems[2].fallback},
 {src:local+"gallery-01.webp",alt:"Barbers working on a busy shop floor at Midwood Barbers in Charlotte",label:"On the floor",fallback:local+'craft.webp'},
 {src:local+"mens-haircut.webp",alt:"Barber in a green shirt and blue apron trimming a client's hair",label:"The craft",fallback:local+'craft.webp'},
 {src:local+"gallery-03.webp",alt:"Barber with glasses carefully grooming a client in a colorful cape",label:"Behind the chair",fallback:local+'craft.webp'},
 {src:local+"gallery-04.webp",alt:"Close-up of a neatly finished men's fade and slicked-back hair",label:"The finished cut",fallback:local+'craft.webp'},
 {src:local+"gallery-05.webp",alt:"Wide view of Midwood Barbers with customers and barbers at their stations",label:"The shop at work",fallback:local+'craft.webp'},
 {src:local+"about-shop.webp",alt:"Wide view down the center aisle of Midwood Barbers with white and black barber chairs",label:"Inside Midwood",fallback:local+'craft.webp'},
 {src:local+"gallery-07.webp",alt:"Smiling barber adjusting a client's neck strip at Midwood",label:"In good company",fallback:local+'craft.webp'},
 {src:local+"gallery-08.webp",alt:"Barber in a pink cap using clippers on a bearded client",label:"Precision",fallback:local+'craft.webp'},
 {src:local+"gallery-09.webp",alt:"Close-up of a traditional straight-razor neck shave",label:"The final detail",fallback:local+'craft.webp'},
 {src:local+"gallery-10.webp",alt:"A finished tapered haircut and shaped red beard on a client wearing glasses",label:"Hair and beard",fallback:local+'craft.webp'},
 {src:local+"gallery-11.webp",alt:"Close-up of a precise hairline and fade on a client in a barber chair",label:"Clean lines",fallback:local+'craft.webp'},
 {src:local+"gallery-12.webp",alt:"Finished short haircut and neatly shaped full beard",label:"The finish",fallback:local+'craft.webp'},
 {src:local+"gallery-13.webp",alt:"Barber using a red straight razor to refine a client's neckline",label:"Straight-razor detail",fallback:local+'craft.webp'},
 {src:local+"gallery-14.webp",alt:"Side profile of a client with a short fade and defined beard",label:"Precision grooming",fallback:local+'craft.webp'},
 {src:local+"gallery-15.webp",alt:"Close-up of a textured haircut with a smooth taper around the ear",label:"The taper",fallback:local+'craft.webp'},
 {src:local+"gallery-16.webp",alt:"Bearded barber working on a client's haircut beneath a ring light",label:"Behind the chair",fallback:local+'craft.webp'},
 {src:local+"gallery-17.webp",alt:"Barber in a blue cap speaking with a seated client at Midwood",label:"The Midwood experience",fallback:local+'craft.webp'}
];
export function GallerySection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [position,setPosition]=useState(2);
 const [viewerIndex,setViewerIndex]=useState<number|null>(null);
 const [failed,setFailed]=useState<number[]>([]);
 const drag=useRef<{id:number;x:number;y:number}|null>(null);
 const ignoreClick=useRef(false);
 const count=gallery.length;
 // Keep a continuous cursor so ordinary card movement and circular wrap are distinct.
 const active=((position%count)+count)%count;
 function relativeOffset(index:number,cursor:number){
  const center=((cursor%count)+count)%count,half=Math.floor(count/2);
  return ((index-center+half+count)%count)-half;
 }
 function step(n:number){setPosition(current=>current+n);}
 function select(index:number){setPosition(current=>current+relativeOffset(index,current));}
 function offset(index:number){return relativeOffset(index,position);}
 function down(event:PointerEvent<HTMLDivElement>){if(event.button!==0)return;drag.current={id:event.pointerId,x:event.clientX,y:event.clientY};ignoreClick.current=false}
 function up(event:PointerEvent<HTMLDivElement>){
  if(drag.current?.id!==event.pointerId)return;
  const dx=event.clientX-drag.current.x,dy=event.clientY-drag.current.y;
  drag.current=null;
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2){ignoreClick.current=true;step(dx<0?1:-1);}
 }
 return <section id="gallery" className={"mw-section mw-arc-gallery"+(standalone?" mw-gallery-edition":"")} data-mw-zone="">
  <div className="mw-arc-head">
   <Heading data-mw-reveal="editorial">Inside <span>Midwood.</span></Heading>
   <p>{standalone?"A closer look at the work, the people and the place.":"A look inside our neighborhood barbershop, from the street to the seat."}</p>
  </div>
  {standalone&&<div className="mw-directory-editorial mw-gallery-editorial"><div className="mw-directory-story" data-mw-reveal="editorial"><span className="mw-directory-eyebrow">A record of the craft / Charlotte, NC</span><h2>Let the work<br/><span>speak for itself.</span></h2></div><div className="mw-directory-prose"><p>These photographs are a record of the work at 2915 The Plaza. Look closely: the blend of a fade, the shape of a beard, the precision of a straight razor. The finished cut is only part of the story.</p><p>There’s the work in progress, too. The barbers at their stations, the conversations in the chair and the everyday life of the shop. This is what a visit to Midwood looks like, from the first cut to the final detail.</p></div></div>}
  <div className="mw-arc-scene" aria-label="Midwood photography carousel" aria-roledescription="carousel" onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{drag.current=null}} onPointerLeave={()=>{drag.current=null}} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();step(event.key==='ArrowLeft'?-1:1)}}}>
   <div className="mw-arc-stage">
    {gallery.map((item,index)=>{
     const pos=offset(index),distance=Math.abs(pos),isActive=index===active;
     // Only the card crossing the circular seam gets a new DOM identity.
     // Its offscreen reposition is instantaneous; all other cards keep the
     // original perspective, dimensions and 820ms transform transition.
     const cycle=(position+pos-index)/count;
     return <button type="button" className="mw-arc-print" key={index+':'+cycle} style={{'--offset':pos,'--distance':distance,'--rise':distance*distance,'--tilt':pos*-17,'--depth':distance===0?0:-distance*48,zIndex:10-distance} as CSSProperties} aria-label={(failed.includes(index)?'Inside Midwood':item.label)+', photograph '+(index+1)+' of '+count} aria-pressed={standalone?undefined:isActive} aria-haspopup={standalone?'dialog':undefined} data-current={standalone&&isActive?'true':undefined} tabIndex={distance>2?-1:0} onClick={()=>{if(ignoreClick.current){ignoreClick.current=false;return}if(standalone){setViewerIndex(index)}else{select(index)}}}>
      <img src={failed.includes(index)?item.fallback:item.src} alt={failed.includes(index)?'Midwood Barbers shop photograph':item.alt} loading="lazy" decoding="async" draggable={false} onError={()=>setFailed(current=>current.includes(index)?current:[...current,index])}/>
      <span className="mw-arc-print-edge" aria-hidden="true"/>
     </button>
    })}
   </div>
  </div>
  {standalone&&<p className="mw-gallery-view-hint">Tap a photograph to take a closer look.</p>}
  <div className="mw-arc-caption">
   <button type="button" className="mw-arc-nav" onClick={()=>step(-1)} aria-label="Previous photograph"><span className="mw-arc-chevron mw-arc-chevron-prev" aria-hidden="true"/></button>
   <div aria-live="polite"><span className="mw-arc-count">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><strong>{failed.includes(active)?'Inside the shop':gallery[active].label}</strong></div>
   <button type="button" className="mw-arc-nav" onClick={()=>step(1)} aria-label="Next photograph"><span className="mw-arc-chevron" aria-hidden="true"/></button>
  </div>
  <div className="mw-arc-links">{standalone&&<Link href="/barbers" className="mw-text-link">Meet the people behind the work <span aria-hidden="true">+</span></Link>}<a href={midwood.instagram} className="mw-text-link">More on Instagram <span aria-hidden="true">+</span></a>{!standalone&&<Link href="/gallery" className="mw-text-link">Explore the gallery <span aria-hidden="true">+</span></Link>}</div>
  {standalone&&viewerIndex!==null&&<GalleryPhotoViewer photos={gallery} index={viewerIndex} failed={failed} onFailed={index=>setFailed(current=>current.includes(index)?current:[...current,index])} onNavigate={delta=>setViewerIndex(current=>current===null?null:(current+delta+count)%count)} onDismiss={()=>setViewerIndex(null)}/>}
 </section>;
}
const directions='https://www.google.com/maps/search/?api=1&query=Midwood+Barbers+2915+The+Plaza+Charlotte+NC';
export function VisitSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 return <section id="visit" className="mw-section mw-plaza" data-mw-zone="">
  <div className="mw-plaza-inner">
   <div className="mw-plaza-photo" data-mw-reveal="photo">
    <figure><img src={local+'plaza-storefront.webp'} alt="Midwood Barbers storefront with red, white and blue awning at 2915 The Plaza, Charlotte" width={1111} height={1179} loading="lazy" decoding="async"/><figcaption>Our shop on The Plaza</figcaption></figure>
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

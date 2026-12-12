'use client';
import {useEffect,useId,useRef,useState,type KeyboardEvent} from 'react';
import Link from 'next/link';
import {midwood,midwoodBarberNames} from '@/lib/midwood';
import {serviceItems,bookLinks} from '@/lib/midwood-directory';

export function ServicesSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [active,setActive]=useState(0);
 const id=useId();
 const tabRefs=useRef<(HTMLButtonElement|null)[]>([]);
 function keyNav(event:KeyboardEvent<HTMLButtonElement>,index:number){
  let next=index;
  if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%serviceItems.length;
  else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index+serviceItems.length-1)%serviceItems.length;
  else if(event.key==='Home')next=0;
  else if(event.key==='End')next=serviceItems.length-1;
  else return;
  event.preventDefault();setActive(next);tabRefs.current[next]?.focus();
 }
 return <section id="services" className="mw-section mw-services-interactive" data-mw-zone="">
  <div className="mw-interactive-inner">
   <header className="mw-craft-head"><Heading data-mw-reveal="editorial">The craft<span>.</span></Heading><p>Traditional barbering in Charlotte, NC.</p></header>
   <div className="mw-craft-spread">
    <div className="mw-craft-tabs" role="tablist" aria-label="Barber services">
     {serviceItems.map((item,i)=><button key={item.title} type="button" role="tab" id={id+'-tab-'+i} aria-controls={id+'-panel-'+i} aria-selected={active===i} tabIndex={active===i?0:-1} ref={node=>{tabRefs.current[i]=node}} onClick={()=>setActive(i)} onKeyDown={event=>keyNav(event,i)}><span className="mw-craft-tab-index" aria-hidden="true">{['I','II','III'][i]}</span><span>{item.title}</span><span className="mw-craft-tab-dot" aria-hidden="true"/></button>)}
    </div>
    <div className="mw-craft-stage">
     {serviceItems.map((item,i)=><div role="tabpanel" id={id+'-panel-'+i} aria-labelledby={id+'-tab-'+i} key={item.title} hidden={active!==i} className="mw-craft-panel" tabIndex={0}>
      <figure className="mw-craft-image"><div className="mw-craft-print"><img src={!standalone&&i===0?'/images/midwood/editorial/mens-haircut.webp':item.image} alt={!standalone&&i===0?'Midwood barber using clippers to cut a client’s hair':item.alt} width={!standalone&&i===0?1248:900} height={!standalone&&i===0?1213:600} style={!standalone&&i===0?{objectPosition:'center top'}:undefined} loading="lazy" decoding="async" onError={event=>{if(event.currentTarget.getAttribute('src')!==item.fallback){event.currentTarget.src=item.fallback;event.currentTarget.alt='Inside Midwood Barbers in Charlotte';}}}/><span className="mw-craft-print-grain" aria-hidden="true"/></div><figcaption><span className="mw-craft-print-brand">MIDWOOD<span> BARBERS</span></span><span>THE PLAZA · CHARLOTTE, NC</span></figcaption></figure>
      <div className="mw-craft-detail"><h3>{item.title}</h3><p>{item.description}</p></div>
     </div>)}
    </div>
   </div>
   <div className="mw-craft-end"><p>Find your barber for current services, prices and availability.</p><div className="mw-craft-links"><Link href="/barbers" className="mw-craft-book">Book an appointment <span aria-hidden="true">+</span></Link>{!standalone&&<Link href="/services" className="mw-text-link">All services <span aria-hidden="true">+</span></Link>}</div></div>
   {standalone&&<p className="mw-service-event">Enjoy a complimentary beer during your visit, or join Midwood for a Cut Up Comedy night.</p>}
  </div>
 </section>;
}
const pageSize=4;
const TURN_MS=1250;
const pages=Array.from({length:Math.ceil(midwoodBarberNames.length/pageSize)},(_,i)=>midwoodBarberNames.slice(i*pageSize,(i+1)*pageSize));
const roman=['I','II','III'];
function Leaf({index,decorative=false}:{index:number;decorative?:boolean}){
 return <div className="mw-leaf-content">
  <div className="mw-leaf-running"><span>MIDWOOD BARBERS</span><span>{roman[index]}</span></div>
  <ul className="mw-leaf-list">{pages[index].map(name=><li key={name}><h3>{name}</h3>{decorative?<span className="mw-leaf-book">Book <b>+</b></span>:<a className="mw-leaf-book" href={bookLinks[name]||midwood.booking.directory} aria-label={'Book with '+name}>Book <b aria-hidden="true">+</b></a>}</li>)}</ul>
  <div className="mw-leaf-folio"><span>THE PLAZA, CHARLOTTE</span><span>{String(index+1).padStart(2,'0')}</span></div>
 </div>;
}
export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [page,setPage]=useState(0);
 const [turning,setTurning]=useState<{index:number;direction:'next'|'prev'}|null>(null);
 const timer=useRef<number|undefined>(undefined);
 const id=useId();
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 function turn(next:number){
  if(next<0||next>=pages.length||next===page||turning)return;
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const forward=next>page;
   setTurning({index:forward?page:next,direction:forward?'next':'prev'});
   if(forward)setPage(next);
   timer.current=window.setTimeout(()=>{setPage(next);setTurning(null)},TURN_MS);
   return;
  }
  setPage(next);
 }
 return <section id="barbers" className="mw-section mw-barbers-directory" data-mw-zone="">
  <div className="mw-interactive-inner">
   <header className="mw-book-head"><Heading data-mw-reveal="editorial">Meet the <span>barbers.</span></Heading><p>Find your barber. Book directly.</p></header>
   <div className="mw-book-binding">
    <div className="mw-book-spread">
     <div className="mw-book-left">
      <div className="mw-book-left-top"><span>THE MIDWOOD DIRECTORY</span><span>CHARLOTTE, NC</span></div>
      <figure className="mw-book-photograph"><img src="/images/midwood/editorial/craft.webp" alt="The barbers and clients inside Midwood Barbers" width={1170} height={844} loading="lazy" decoding="async"/></figure>
      <div className="mw-book-left-bottom"><strong>Behind<br/>the chair.</strong><span>11 BARBERS<br/>ONE SHOP.</span></div>
     </div>
     <div className="mw-book-right" id={id+'-pages'} data-turning={turning?turning.direction:undefined}>
      <Leaf index={page}/>
      {turning&&<div className="mw-turning-leaf" data-direction={turning.direction} aria-hidden="true"><div className="mw-turn-face mw-turn-front"><Leaf index={turning.index} decorative/></div><div className="mw-turn-face mw-turn-back"><div className="mw-turn-imprint">MIDWOOD<br/><span>BARBERS</span></div></div></div>}
     </div>
    </div>
   </div>
   <div className="mw-book-controls">
    <button type="button" onClick={()=>turn(page-1)} disabled={page===0||!!turning} aria-controls={id+'-pages'}>Previous</button>
    <div className="mw-book-page-indicators">{pages.map((_,i)=><button type="button" key={i} onClick={()=>turn(i)} disabled={!!turning} aria-current={i===page?'page':undefined} aria-label={'Page '+(i+1)} aria-controls={id+'-pages'}>{roman[i]}</button>)}</div>
    <button type="button" onClick={()=>turn(page+1)} disabled={page===pages.length-1||!!turning} aria-controls={id+'-pages'}>Next</button>
   </div>
   <span className="mw-book-sr" role="status">Barbers {page*pageSize+1} to {Math.min((page+1)*pageSize,midwoodBarberNames.length)} of {midwoodBarberNames.length}</span>
   <div className="mw-book-footer"><span>Appointments recommended. Call for same-day availability.</span>{!standalone?<Link href="/barbers" className="mw-text-link">Meet the full team <span aria-hidden="true">+</span></Link>:<a href={midwood.booking.directory} className="mw-text-link">Official booking directory <span aria-hidden="true">+</span></a>}</div>
  </div>
 </section>;
}

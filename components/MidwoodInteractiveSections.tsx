'use client';
import {useEffect,useId,useRef,useState,type KeyboardEvent} from 'react';
import Link from 'next/link';
import {midwood,midwoodBarberNames} from '@/lib/midwood';
import {serviceItems,bookLinks} from '@/lib/midwood-directory';
import {barberPortraits} from '@/lib/midwood-portraits';
import CraftPhotoCarousel,{CraftPole} from './CraftPhotoCarousel';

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
      {!standalone?<div className="mw-craft-mounted"><figure className="mw-craft-image"><div className="mw-craft-print">{!standalone&&i===0?<CraftPhotoCarousel selected={active===i}/>:<img src={!standalone&&i===0?'/images/midwood/editorial/mens-haircut.webp':item.image} alt={!standalone&&i===0?'Midwood barber using clippers to cut a client’s hair':item.alt} width={!standalone&&i===0?1248:900} height={!standalone&&i===0?1213:600} style={!standalone&&i===0?{objectPosition:'center top'}:undefined} loading="lazy" decoding="async" onError={event=>{if(event.currentTarget.getAttribute('src')!==item.fallback){event.currentTarget.src=item.fallback;event.currentTarget.alt='Inside Midwood Barbers in Charlotte';}}}/>}<span className="mw-craft-print-grain" aria-hidden="true"/></div><figcaption><span className="mw-craft-print-brand">MIDWOOD<span> BARBERS</span></span><span>THE PLAZA · CHARLOTTE, NC</span></figcaption></figure><CraftPole/></div>:<figure className="mw-craft-image"><div className="mw-craft-print"><img src={!standalone&&i===0?'/images/midwood/editorial/mens-haircut.webp':item.image} alt={!standalone&&i===0?'Midwood barber using clippers to cut a client’s hair':item.alt} width={!standalone&&i===0?1248:900} height={!standalone&&i===0?1213:600} style={!standalone&&i===0?{objectPosition:'center top'}:undefined} loading="lazy" decoding="async" onError={event=>{if(event.currentTarget.getAttribute('src')!==item.fallback){event.currentTarget.src=item.fallback;event.currentTarget.alt='Inside Midwood Barbers in Charlotte';}}}/><span className="mw-craft-print-grain" aria-hidden="true"/></div><figcaption><span className="mw-craft-print-brand">MIDWOOD<span> BARBERS</span></span><span>THE PLAZA · CHARLOTTE, NC</span></figcaption></figure>}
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
function IdentityCard({name,id}:{name:string;id:string}){
 const portrait=barberPortraits[name];
 const initials=name.split('(')[0].trim().split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase();
 const number=String(midwoodBarberNames.findIndex(barber=>barber===name)+1).padStart(2,'0');
 return <div className="mw-registry-card" id={id} role="region" aria-label={name+' barber profile'}>
  <div className="mw-registry-card-mast"><span>MIDWOOD <b>BARBERS</b></span><span>{number}</span></div>
  <div className="mw-registry-card-body">
   <figure className="mw-registry-portrait">
    {portrait?<img key={portrait.src} src={portrait.src} alt={name+' at Midwood Barbers'} width={portrait.width} height={portrait.height} style={{objectPosition:portrait.position}} loading="eager" decoding="async"/>:<div className="mw-registry-monogram" aria-hidden="true"><span>{initials}</span><small>MIDWOOD / NC</small></div>}
   </figure>
   <div className="mw-registry-card-details"><span className="mw-registry-role">{portrait?.role||'Barber / Charlotte, NC'}</span><h3>{name}</h3><a className="mw-registry-book" href={bookLinks[name]||midwood.booking.directory} aria-label={'Book with '+name}>Book now <span aria-hidden="true">+</span></a></div>
  </div>
  <div className="mw-registry-card-foot"><span>THE PLAZA</span><span>BARBER REGISTRY</span></div>
 </div>;
}
function Leaf({index,selected,onSelect,profileId,decorative=false,locked=false}:{index:number;selected:string;onSelect?:(name:string)=>void;profileId?:string;decorative?:boolean;locked?:boolean}){
 return <div className="mw-leaf-content">
  <div className="mw-leaf-running"><span>MIDWOOD BARBERS</span><span>{roman[index]}</span></div>
  <ul className="mw-leaf-list">{pages[index].map(name=><li key={name} data-selected={selected===name?'true':undefined}><h3>{decorative?<span className="mw-registry-name">{name}</span>:<button type="button" className="mw-registry-name" aria-pressed={selected===name} aria-controls={profileId} disabled={locked} onClick={()=>onSelect?.(name)}>{name}</button>}</h3>{decorative?<span className="mw-leaf-book">Book <b>+</b></span>:<a className="mw-leaf-book" href={bookLinks[name]||midwood.booking.directory} tabIndex={locked?-1:undefined} aria-label={'Book with '+name}>Book <b aria-hidden="true">+</b></a>}</li>)}</ul>
  <div className="mw-leaf-folio"><span>THE PLAZA, CHARLOTTE</span><span>{String(index+1).padStart(2,'0')}</span></div>
 </div>;
}
export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [page,setPage]=useState(0);
 const [selected,setSelected]=useState<string>(pages[0][0]);
 const [turning,setTurning]=useState<{index:number;direction:'next'|'prev';selected:string}|null>(null);
 const timer=useRef<number|undefined>(undefined);
 const id=useId(),profileId=id+'-profile';
 const pageSelection=pages[page].some(name=>name===selected)?selected:pages[page][0];
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 function turn(next:number){
  if(next<0||next>=pages.length||next===page||turning)return;
  const first=pages[next][0];
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const forward=next>page;
   setTurning({index:forward?page:next,direction:forward?'next':'prev',selected:forward?selected:first});
   if(forward)setPage(next);
   timer.current=window.setTimeout(()=>{setPage(next);setSelected(first);setTurning(null)},TURN_MS);
   return;
  }
  setPage(next);setSelected(first);
 }
 return <section id="barbers" className={"mw-section mw-barbers-directory mw-registry"+(standalone?" mw-registry-edition":"")} data-mw-zone="">
  <div className="mw-interactive-inner">
   <header className="mw-book-head"><Heading data-mw-reveal="editorial">Meet the <span>barbers.</span></Heading><p>{standalone?"The people who make Midwood.":"Choose a name to meet your barber."}</p></header>
   {standalone&&<div className="mw-directory-editorial"><div className="mw-directory-story" data-mw-reveal="editorial"><span className="mw-directory-eyebrow">The people / The Plaza</span><h2>Good company.<br/><span>Even better cuts.</span></h2></div><div className="mw-directory-prose"><p>A barber is more than the person who cuts your hair. It’s the person you trust with how you look when you leave the chair. At Midwood, that relationship is at the heart of old-school grooming.</p><p>Our idea of a neighborhood man cave is simple: take your time, enjoy a complimentary beer if you’re of legal drinking age, or play a game of pool. Kids are welcome, too. The barbers bring the craft; the shop gives you room to unwind.</p></div></div>}
   {standalone&&<div className="mw-directory-guide"><span>THE MIDWOOD REGISTRY</span><p>Choose a name to see the barber’s card and book directly. Turn the page to meet the rest of the team.</p></div>}
   <div className="mw-book-binding">
    <div className="mw-book-spread">
     <div className="mw-book-left">
      <div className="mw-book-left-top"><span>THE MIDWOOD REGISTRY</span><span>CHARLOTTE, NC</span></div>
      <IdentityCard key={selected} name={selected} id={profileId}/>
      <div className="mw-book-left-bottom"><strong>Behind<br/>the chair.</strong><span>{midwoodBarberNames.length} BARBERS<br/>ONE SHOP.</span></div>
     </div>
     <div className="mw-book-right" id={id+'-pages'} data-turning={turning?turning.direction:undefined}>
      <Leaf index={page} selected={pageSelection} profileId={profileId} onSelect={setSelected} locked={!!turning}/>
      {turning&&<div className="mw-turning-leaf" data-direction={turning.direction} aria-hidden="true"><div className="mw-turn-face mw-turn-front"><Leaf index={turning.index} selected={turning.selected} decorative/></div><div className="mw-turn-face mw-turn-back"><div className="mw-turn-imprint">MIDWOOD<br/><span>BARBERS</span></div></div></div>}
     </div>
    </div>
   </div>
   <div className="mw-book-controls">
    <button type="button" onClick={()=>turn(page-1)} disabled={page===0||!!turning} aria-controls={id+'-pages'}>Previous</button>
    <div className="mw-book-page-indicators">{pages.map((_,i)=><button type="button" key={i} onClick={()=>turn(i)} disabled={!!turning} aria-current={i===page?'page':undefined} aria-label={'Page '+(i+1)} aria-controls={id+'-pages'}>{roman[i]}</button>)}</div>
    <button type="button" onClick={()=>turn(page+1)} disabled={page===pages.length-1||!!turning} aria-controls={id+'-pages'}>Next</button>
   </div>
   <span className="mw-book-sr" role="status">{selected}. Barbers {page*pageSize+1} to {Math.min((page+1)*pageSize,midwoodBarberNames.length)} of {midwoodBarberNames.length}</span>
   <div className="mw-book-footer"><span>Appointments recommended. Call for same-day availability.</span>{!standalone?<Link href="/barbers" className="mw-text-link">Meet the full team <span aria-hidden="true">+</span></Link>:<a href={midwood.booking.directory} className="mw-text-link">Official booking directory <span aria-hidden="true">+</span></a>}</div>
  </div>
 </section>;
}

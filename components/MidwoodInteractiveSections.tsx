'use client';
import {useId,useRef,useState,type KeyboardEvent} from 'react';
import Link from 'next/link';
import BookingButton from './BookingButton';
import {midwood,midwoodBarberNames} from '@/lib/midwood';
import {serviceItems,bookLinks,barberDays} from '@/lib/midwood-directory';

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
   <div className="mw-interactive-heading"><Heading data-mw-reveal="editorial">The craft<span>.</span></Heading><p>Men’s haircuts, beard trims and traditional shaves in Charlotte, NC.</p></div>
   <div className="mw-service-spread">
    <div className="mw-service-selector">
     <div role="tablist" aria-label="Barber services" aria-orientation="vertical" className="mw-service-tabs">
      {serviceItems.map((item,i)=><button key={item.title} type="button" role="tab" id={id+'-tab-'+i} aria-controls={id+'-panel-'+i} aria-selected={active===i} tabIndex={active===i?0:-1} ref={node=>{tabRefs.current[i]=node}} onClick={()=>setActive(i)} onKeyDown={event=>keyNav(event,i)} className="mw-service-tab"><span className="mw-service-roman" aria-hidden="true">{['I','II','III'][i]}</span><span className="mw-service-tab-text">{item.title}<small>{item.description}</small></span><span className="mw-service-tab-mark" aria-hidden="true">{active===i?'−':'+'}</span></button>)}
     </div>
     <p className="mw-service-footnote">Services and prices vary by barber. Check their booking profiles for current availability.</p>
     <div className="mw-service-actions"><BookingButton href="/barbers"/>{!standalone&&<Link href="/services" className="mw-text-link">All services <span aria-hidden="true">+</span></Link>}</div>
    </div>
    <div className="mw-service-visual">
     {serviceItems.map((item,i)=><div role="tabpanel" id={id+'-panel-'+i} aria-labelledby={id+'-tab-'+i} key={item.title} hidden={active!==i} className="mw-service-panel" tabIndex={0}>
      <figure className="mw-service-image"><img src={item.image} alt={item.alt} width={900} height={600} loading="lazy" decoding="async" onError={event=>{if(event.currentTarget.getAttribute('src')!==item.fallback){event.currentTarget.src=item.fallback;event.currentTarget.alt='Inside Midwood Barbers in Charlotte';event.currentTarget.dataset.fallback='true';}}}/><figcaption><span>{item.caption}</span><span>Midwood Barbers</span></figcaption></figure>
     </div>)}
    </div>
   </div>
   {standalone&&<p className="mw-service-event">Enjoy a complimentary beer during your visit, or join Midwood for a Cut Up Comedy night.</p>}
  </div>
 </section>;
}
const pageSize=4;
const pages=Array.from({length:Math.ceil(midwoodBarberNames.length/pageSize)},(_,i)=>midwoodBarberNames.slice(i*pageSize,(i+1)*pageSize));
export function BarbersSection({standalone=false}:{standalone?:boolean}={}){
 const Heading=standalone?'h1':'h2';
 const [page,setPage]=useState(0);
 const [direction,setDirection]=useState<'next'|'prev'>('next');
 const id=useId();
 function turn(next:number){if(next<0||next>=pages.length||next===page)return;setDirection(next>page?'next':'prev');setPage(next);}
 return <section id="barbers" className="mw-section mw-barbers-directory" data-mw-zone="">
  <div className="mw-interactive-inner">
   <div className="mw-interactive-heading"><Heading data-mw-reveal="editorial">Meet the <span>barbers.</span></Heading><p>Find your barber at Midwood and book your next appointment directly.</p></div>
   <div className="mw-directory-book">
    <div className="mw-directory-cover">
     <div className="mw-directory-cover-inner"><span className="mw-directory-edition">MIDWOOD BARBERS / CHARLOTTE</span><figure><img src="/images/midwood/editorial/craft.webp" alt="The team at work inside Midwood Barbers" width={1170} height={844} loading="lazy" decoding="async"/></figure><div className="mw-directory-cover-bottom"><strong>Behind<br/>the chair.</strong><span>THE BARBER<br/>DIRECTORY</span></div></div>
    </div>
    <div className="mw-directory-sheet">
     <div className="mw-directory-sheet-top"><span>THE BARBERS</span><span>{String(page+1).padStart(2,'0')} / {String(pages.length).padStart(2,'0')}</span></div>
     <div className="mw-directory-pages" id={id+'-pages'}>
      {pages.map((names,index)=><div hidden={index!==page} key={index} className="mw-directory-page" data-direction={direction}><ul>{names.map(name=><li key={name}><div><h3>{name}</h3><small>{barberDays[name]}</small></div><a href={bookLinks[name]||midwood.booking.directory} aria-label={'Book with '+name}>Book <span aria-hidden="true">+</span></a></li>)}</ul></div>)}
     </div>
     <div className="mw-directory-controls"><button type="button" onClick={()=>turn(page-1)} disabled={page===0} aria-controls={id+'-pages'}>Previous</button><div className="mw-directory-indicators">{pages.map((_,i)=><button key={i} type="button" onClick={()=>turn(i)} aria-label={'Page '+(i+1)} aria-current={page===i?'page':undefined} aria-controls={id+'-pages'}>{['I','II','III'][i]}</button>)}</div><button type="button" onClick={()=>turn(page+1)} disabled={page===pages.length-1} aria-controls={id+'-pages'}>Next</button></div>
     <span className="mw-directory-sr" role="status">Barbers {page*pageSize+1} to {Math.min((page+1)*pageSize,midwoodBarberNames.length)} of {midwoodBarberNames.length}</span>
    </div>
   </div>
   <div className="mw-directory-footer"><span>Appointments recommended. Call for same-day availability.</span>{!standalone?<Link href="/barbers" className="mw-text-link">Meet the full team <span aria-hidden="true">+</span></Link>:<a href={midwood.booking.directory} className="mw-text-link">Official booking directory <span aria-hidden="true">+</span></a>}</div>
  </div>
 </section>;
}

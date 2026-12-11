'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import BookingButton from './BookingButton';
import {midwood} from '@/lib/midwood';

const links=[{label:'Barbers',href:'/barbers'},{label:'Services',href:'/services'},{label:'Gallery',href:'/gallery'},{label:'About',href:'/our-story'},{label:'Visit',href:'/contact'}];

export function Header(){
 const menu=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const pointerInput=useRef(false);
 const closeButton=useRef<HTMLButtonElement>(null);
 const timer=useRef<number|undefined>(undefined);
 const [phase,setPhase]=useState<'closed'|'open'|'closing'>('closed');
 const pathname=usePathname();
 function finish(restoreFocus=true){
  window.clearTimeout(timer.current);
  if(menu.current?.open)menu.current.close();
  setPhase('closed');
  if(restoreFocus){
   if(pointerInput.current)trigger.current?.blur();
   else trigger.current?.focus({preventScroll:true});
  }
 }
 function close(){
  if(!menu.current?.open||phase==='closing')return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
  setPhase('closing');
  timer.current=window.setTimeout(()=>finish(),320);
 }
 function open(){
  if(!menu.current||menu.current.open)return;
  window.clearTimeout(timer.current);
  menu.current.showModal();
  setPhase('open');
  closeButton.current?.focus({preventScroll:true});
 }
 useEffect(()=>{
  if(menu.current?.open)finish(false);
  // Path changes must close the modal even if a transition is in progress.
 },[pathname]);
 useEffect(()=>{
  if(phase==='closed')return;
  const root=document.documentElement,body=document.body;
  const prevRoot=root.style.overflow,prevBody=body.style.overflow;
  const prevPosition=body.style.position,prevTop=body.style.top,prevWidth=body.style.width;
  const y=window.scrollY;
  root.style.overflow='hidden';body.style.overflow='hidden';
  body.style.position='fixed';body.style.top='-'+y+'px';body.style.width='100%';
  const mq=window.matchMedia('(min-width:901px)');
  const resize=()=>{if(mq.matches)finish(false);};
  mq.addEventListener('change',resize);
  return()=>{mq.removeEventListener('change',resize);root.style.overflow=prevRoot;body.style.overflow=prevBody;body.style.position=prevPosition;body.style.top=prevTop;body.style.width=prevWidth;window.scrollTo({top:y,behavior:'instant'});};
 },[phase==='closed']);
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 return <header className={"mw-header"+(pathname==='/'?' mw-header-over-hero':'')} id="page-top" tabIndex={-1} onPointerDownCapture={()=>{pointerInput.current=true;}} onKeyDownCapture={()=>{pointerInput.current=false;}}>
  <Link href="/" className="mw-wordmark" aria-label="Midwood Barbers home"><span className="mw-brand-name">MI<span className="mw-brand-d-first">D</span>WOO<span className="mw-brand-d-last">D</span></span><span className="mw-brand-sub">BARBERS</span></Link>
  <nav className="mw-desktop-nav" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href} aria-current={pathname===link.href?'page':undefined}>{link.label}</Link>)}</nav>
  <BookingButton href="/barbers" label="Book appointment" className="mw-header-book"/>
  <button ref={trigger} type="button" className="mw-menu-trigger" aria-haspopup="dialog" aria-controls="mw-navigation-panel" aria-expanded={phase!=='closed'} onClick={open}>Menu<span className="mw-menu-trigger-mark" aria-hidden="true"><i/><i/></span></button>
  <dialog ref={menu} id="mw-navigation-panel" className="mw-navigation-panel" aria-label="Mobile navigation" data-phase={phase} onCancel={e=>{e.preventDefault();close();}}>
   <div className="mw-nav-curtain">
    <div className="mw-nav-top">
     <Link href="/" className="mw-nav-brand" onClick={close} aria-label="Midwood Barbers home"><span>MI<span className="mw-brand-d-first">D</span>WOO<span className="mw-brand-d-last">D</span></span><small>BARBERS</small></Link>
     <button type="button" ref={closeButton} className="mw-nav-close" onClick={close}>Close<span aria-hidden="true"><i/><i/></span></button>
    </div>
    <div className="mw-nav-main">
     <nav className="mw-nav-links" aria-label="Mobile pages">
      {links.map((link,i)=><Link key={link.href} href={link.href} onClick={close} aria-current={pathname===link.href?'page':undefined} style={{'--nav-i':i} as React.CSSProperties}><span className="mw-nav-link-mask"><span>{link.label}</span></span><span className="mw-nav-link-indicator" aria-hidden="true"/></Link>)}
     </nav>
     
    </div>
    <div className="mw-nav-bottom"><BookingButton href="/barbers" label="Book an appointment" onClick={close}/><div className="mw-nav-location"><span>Charlotte, NC</span><a href={midwood.instagram}>Instagram</a></div></div>
   </div>
  </dialog>
 </header>;
}

export function Footer(){
 return <footer className="mw-footer" aria-label="Midwood Barbers footer" data-mw-zone="">
  <div className="mw-footer-top"><span className="mw-kicker">THE PLAZA · CHARLOTTE, NC</span><a href="#page-top" className="mw-back-top">Back to top <span aria-hidden="true">↑</span></a></div>
  <div className="mw-footer-art" data-mw-reveal="footer-brand"><div className="mw-footer-type" aria-hidden="true">SEE YOU<span>IN THE CHAIR.</span></div><div className="mw-pole" aria-hidden="true"><div/><div/><div/></div><BookingButton href="/barbers" label="Book an appointment" className="mw-footer-ticket"/></div>
  <div className="mw-footer-details">
   <div><p className="mw-kicker">THE ADDRESS</p><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></div>
   <nav aria-label="Footer navigation"><p className="mw-kicker">EXPLORE</p>{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
   <div><p className="mw-kicker">STAY IN TOUCH</p><a href={midwood.instagram}>Instagram</a><Link href="/faq">Booking questions</Link><a href={midwood.booking.directory}>Booking directory</a></div>
  </div>
  <div className="mw-footer-bottom"><span>MIDWOOD BARBERS</span><span>Independent website concept</span></div>
 </footer>;
}

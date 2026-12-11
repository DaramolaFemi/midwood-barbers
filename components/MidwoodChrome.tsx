'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';
import BookingButton from './BookingButton';
import {midwood} from '@/lib/midwood';

const links=[{label:'Barbers',href:'/barbers'},{label:'Services',href:'/services'},{label:'Gallery',href:'/gallery'},{label:'About',href:'/our-story'},{label:'Visit',href:'/contact'}];

export function Header(){
 const menu=useRef<HTMLDetailsElement>(null);
 const pathname=usePathname();
 function close(){if(menu.current)menu.current.open=false;}
 useEffect(()=>{if(menu.current)menu.current.open=false;},[pathname]);
 return <header className="mw-header" id="page-top" tabIndex={-1}>
  <Link href="/" className="mw-wordmark" aria-label="Midwood Barbers home" onClick={close}><span className="mw-brand-name">MIDWOOD</span><span className="mw-brand-sub">BARBERS</span></Link>
  <nav className="mw-desktop-nav" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href} aria-current={pathname===link.href?'page':undefined}>{link.label}</Link>)}</nav>
  <BookingButton href="/barbers" label="Book appointment" className="mw-header-book"/>
  <details className="mw-mobile-menu" ref={menu} onKeyDown={e=>{if(e.key==='Escape'){close();menu.current?.querySelector('summary')?.focus();}}}>
   <summary><span className="mw-menu-closed">Menu</span><span className="mw-menu-open">Close</span><span className="mw-menu-icon" aria-hidden="true"/></summary>
   <nav aria-label="Mobile navigation">{links.map(link=><Link key={link.href} href={link.href} onClick={close} aria-current={pathname===link.href?'page':undefined}>{link.label}<span aria-hidden="true">+</span></Link>)}<BookingButton href="/barbers" label="Book an appointment" className="mw-menu-book" onClick={close}/></nav>
  </details>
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

'use client';
import Link from 'next/link';
import {useRef} from 'react';
import {midwood} from '@/lib/midwood';

const links=[{label:'The shop',href:'/our-story'},{label:'The craft',href:'/services'},{label:'The barbers',href:'/barbers'},{label:'Find us',href:'/contact'}];

export function Header(){
 const menu=useRef<HTMLDetailsElement>(null);
 function close(){if(menu.current)menu.current.open=false;}
 return <header className="mw-header" id="page-top" tabIndex={-1}>
  <Link href="/" className="mw-wordmark" aria-label="Midwood Barbers home" onClick={close}><span>MIDWOOD</span><span>BARBERS</span></Link>
  <nav className="mw-desktop-nav" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
  <a className="mw-header-book" href={midwood.booking.url}>Book appointment</a>
  <details className="mw-mobile-menu" ref={menu} onKeyDown={e=>{if(e.key==='Escape'){close();menu.current?.querySelector('summary')?.focus();}}}>
   <summary><span className="mw-menu-closed">Menu</span><span className="mw-menu-open">Close</span><span className="mw-menu-icon" aria-hidden="true"/></summary>
   <nav aria-label="Mobile navigation">{links.map(link=><Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}<a href={midwood.booking.url} onClick={close}>Book appointment</a></nav>
  </details>
 </header>;
}

export function Footer(){
 return <footer className="mw-footer" aria-label="Midwood Barbers footer" data-mw-zone="">
  <div className="mw-footer-art" aria-hidden="true"><div className="mw-footer-stripes" data-mw-reveal="editorial"/><div className="mw-footer-type" data-mw-reveal="footer-brand">MIDWOOD<span>BARBERS.</span></div></div>
  <div className="mw-footer-details">
   <div><p className="mw-kicker">Your neighbourhood barbershop</p><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></div>
   <nav aria-label="Footer navigation">{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}<a href={midwood.instagram}>Instagram</a></nav>
   <div className="mw-footer-action"><a className="mw-cta" href={midwood.booking.url}>Book your chair</a><a href="#page-top" className="mw-back-top">Back to top</a></div>
  </div>
  <div className="mw-footer-bottom"><span>Midwood Barbers · Charlotte, NC</span><span>Website concept</span></div>
 </footer>;
}

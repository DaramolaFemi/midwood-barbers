'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';

export default function HomeMobileMenu(){
  const menu=useRef<HTMLDetailsElement>(null);
  const summary=useRef<HTMLElement>(null);
  const pathname=usePathname();
  function close(){if(menu.current)menu.current.open=false;}
  useEffect(()=>{if(menu.current)menu.current.open=false;},[pathname]);
  return <details ref={menu} className="qs-home-menu" onKeyDown={event=>{if(event.key==='Escape'){close();summary.current?.focus();}}}>
    <summary ref={summary} aria-label="Site menu"><span className="qs-menu-closed">Shop menu</span><span className="qs-menu-open">Close menu</span><i aria-hidden="true"/></summary>
    <div className="qs-home-menu-links"><div className="qs-menu-sign"><span>Queen Street</span><small>Barbershop · North Carolina</small></div>
      <Link onClick={close} href="/locations">The shops</Link>
      <Link onClick={close} href="/barbers">The barbers</Link>
      <Link onClick={close} href="/#work">The work</Link>
      <Link onClick={close} href="/our-story">Our story</Link><Link onClick={close} href="/services" aria-current={pathname==='/services'?'page':undefined}>Services</Link><div className="qs-menu-end"><Link className="qs-menu-book" onClick={close} href="/#book">Get a haircut</Link><span>Independent since 2019</span></div>
    </div>
  </details>;
}

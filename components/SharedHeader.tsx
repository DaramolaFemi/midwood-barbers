'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import HomeMobileMenu from './HomeMobileMenu';

export default function SharedHeader(){
 const pathname=usePathname();
 const tone=pathname==='/locations/surf-city'?'coast':pathname==='/locations/wilmington'||pathname==='/'?'heritage':'paper';
 return <header id="page-top" tabIndex={-1} className="site-header qs-shared-header" data-tone={tone}>
  <Link className="wordmark" href="/" aria-label="Queen Street Barbershop home"><img src="/images/queen-street/brand/official-logo.webp" width="54" height="54" alt="Queen Street Barbershop, ILM NC"/></Link>
  <nav aria-label="Main navigation"><Link href="/locations">The shops</Link><Link href="/barbers">The barbers</Link><Link href="/#work">The work</Link><Link href="/our-story">Our story</Link><Link href="/services" aria-current={pathname==='/services'?'page':undefined}>Services</Link></nav>
  <Link className="nav-book" href="/#book">Get a haircut</Link><HomeMobileMenu/>
 </header>;
}

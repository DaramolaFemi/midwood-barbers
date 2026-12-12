import Link from 'next/link';
import BookingButton from './BookingButton';
import {midwood} from '@/lib/midwood';

const navigation=[{label:'Barbers',href:'/barbers'},{label:'Services',href:'/services'},{label:'Gallery',href:'/gallery'},{label:'About',href:'/our-story'},{label:'Careers',href:'/careers'},{label:'Visit',href:'/contact'}];
function ContactIcon({kind}:{kind:'instagram'|'facebook'|'phone'|'email'}){
 return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {kind==='instagram'?<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></>:kind==='facebook'?<path fill="currentColor" stroke="none" d="M14.2 21v-8.1h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.5a22 22 0 0 0-2.5-.1c-2.5 0-4.3 1.5-4.3 4.4v2h-2.8v3.1h2.8V21z"/>:kind==='phone'?<path d="M8.1 3.5H5a1.5 1.5 0 0 0-1.5 1.7 18.8 18.8 0 0 0 15.3 15.3A1.5 1.5 0 0 0 20.5 19v-3.1l-5-2.1-1.8 2.3a13.2 13.2 0 0 1-5.8-5.8l2.3-1.8-2.1-5Z"/>:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
 </svg>;
}
export default function Footer(){
 return <footer className="mw-footer mw-signoff" aria-label="Midwood Barbers footer" data-mw-zone="">
  <div className="mw-signoff-inner">
   <div className="mw-signoff-mast"><span>Midwood Barbers</span><span>The Plaza / Charlotte, NC</span></div>
   <div className="mw-signoff-invite" data-mw-reveal="signoff">
    <p className="mw-signoff-title"><span className="mw-signoff-mask"><span>See you</span></span><span className="mw-signoff-mask"><span>in the chair<span className="mw-signoff-period">.</span></span></span></p>
    <BookingButton href="/barbers" label="Book an appointment" className="mw-signoff-book"/>
   </div>
   <div className="mw-signoff-details">
    <nav className="mw-signoff-nav" aria-label="Footer navigation"><h2>Explore</h2>{navigation.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <div className="mw-signoff-contact"><h2>Stay in touch</h2><Link href="/faq">Frequently asked questions</Link><a href={midwood.booking.directory}>Booking directory</a><div className="mw-signoff-address"><h2>Find us</h2><address>{midwood.location.address.map(line=><span key={line}>{line}</span>)}</address><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></div></div>
    <div className="mw-signoff-icons"><a href={midwood.instagram} aria-label="Midwood Barbers on Instagram"><ContactIcon kind="instagram"/></a><a href={midwood.facebook} aria-label="Midwood Barbers on Facebook"><ContactIcon kind="facebook"/></a><a href={midwood.location.telephoneHref} aria-label="Call Midwood Barbers"><ContactIcon kind="phone"/></a><a href={'mailto:'+midwood.email} aria-label="Email Midwood Barbers"><ContactIcon kind="email"/></a></div>
   </div>
   <div className="mw-signoff-bottom">
    <a className="mw-signoff-credit" href="https://fearme.xyz" target="_blank" rel="noopener noreferrer"><span>Designed by</span><strong>Femi</strong></a>
    <a className="mw-signoff-top" href="#page-top"><i aria-hidden="true"/>Back to top</a>
   </div>
  </div>
 </footer>;
}

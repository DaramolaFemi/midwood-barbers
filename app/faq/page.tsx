import type {Metadata} from 'next';
import {midwood} from '@/lib/midwood';
export const metadata:Metadata={title:'Booking questions'};
export default function Page(){return <section className="mw-editorial mw-about"><p className="mw-kicker">Good to know</p><div><h1 className="mw-page-title">Booking questions.</h1><h2 className="mw-faq-title">How do I book?</h2><p>Choose a barber and an available time through Booksy.</p><a className="mw-text-link" href={midwood.booking.url}>Book appointment</a><h2 className="mw-faq-title">Can I book today?</h2><p>Call <a href={midwood.location.telephoneHref}>{midwood.location.phone}</a> to ask about same-day availability.</p></div></section>;}

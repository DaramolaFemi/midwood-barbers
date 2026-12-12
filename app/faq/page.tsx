import type {Metadata} from 'next';
import Link from 'next/link';
import {midwood} from '@/lib/midwood';
import {faqGroups} from '@/lib/midwood-service-guide';
import BookingButton from '@/components/BookingButton';
export const metadata:Metadata={title:'Frequently Asked Questions | Before Your Visit',description:'Answers to common questions about booking, haircuts, beard trims, prices, kids’ cuts and visiting Midwood Barbers in Charlotte, NC.'};
export default function FAQPage(){
 return <article className="mw-faq-guide" aria-labelledby="mw-faq-title">
  <section className="mw-faq-cover" data-mw-zone=""><div className="mw-faq-cover-inner"><div><p className="mw-guide-kicker">MIDWOOD BARBERS / FAQ</p><h1 id="mw-faq-title">GOOD TO<br/>KNOW<span>.</span></h1></div><div className="mw-faq-cover-copy"><p>Before you take a seat.</p><span>Frequently asked questions about appointments, grooming and the shop.</span><a href={midwood.location.telephoneHref} className="mw-guide-text">Call the shop <b aria-hidden="true">+</b></a></div><span className="mw-faq-mark" aria-hidden="true">?</span></div></section>
  <div className="mw-faq-body">
   <aside className="mw-faq-aside"><p className="mw-guide-kicker">On this page</p><nav aria-label="FAQ topics">{faqGroups.map(group=><a key={group.id} href={'#'+group.id}><span>{group.number}.</span>{group.name}</a>)}</nav><div className="mw-faq-aside-contact"><strong>Still have a question?</strong><a href={midwood.location.telephoneHref}>{midwood.location.phone}</a></div></aside>
   <div className="mw-faq-groups">{faqGroups.map(group=><section className="mw-faq-group" id={group.id} key={group.id} data-mw-zone="" aria-labelledby={'faq-'+group.id}><header><span>{group.number}.</span><h2 id={'faq-'+group.id} data-mw-reveal="editorial">{group.name}<b>.</b></h2></header><div className="mw-faq-rows">{group.questions.map(item=><details key={item.q}><summary>{item.q}<span className="mw-faq-plus" aria-hidden="true"/></summary><p>{item.a}{item.q==='What services does Midwood offer?'&&<> <Link href="/services">Explore services.</Link></>}{item.q==='How do I book an appointment?'&&<> <Link href="/barbers">Find your barber.</Link></>}</p></details>)}</div></section>)}</div>
  </div>
  <section className="mw-faq-end" data-mw-zone=""><div><h2>Ready when you are<span>.</span></h2><p>Find your barber or get in touch with the shop.</p></div><div><BookingButton href="/barbers"/><Link href="/contact" className="mw-guide-text">Find us on The Plaza <span aria-hidden="true">+</span></Link></div></section>
 </article>;
}

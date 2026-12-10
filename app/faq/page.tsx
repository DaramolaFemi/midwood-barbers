import type {Metadata} from 'next';
import Link from 'next/link';
import {locations} from '@/lib/data';
import styles from './Faq.module.css';

export const metadata:Metadata={title:'Frequently Asked Questions',description:'Appointments, children’s haircuts, Sunday openings, services, parking and cancellation policies at Queen Street Barbershop.'};

// Adapted from the official Wilmington FAQ and Surf City service and opening information.
// Sources: https://queenstreetbarbershop.com/ and https://www.getahaircutsurfcity.com/
const questions=[
 {number:'I',title:'Should I book ahead?',answer:<>We work primarily by appointment. Choose your shop, service, barber and time through the booking page, or select the first available opening. <Link href="/locations">Choose your shop.</Link></>},
 {number:'II',title:'Can I book a haircut for my child?',answer:<>Yes, children’s haircuts are offered at both locations. Select the kids’ haircut option when booking to see available barbers and times.</>},
 {number:'III',title:'Can I get a haircut on Sunday?',answer:<>Yes. Sunday appointments are offered at both Wilmington and Surf City. Check the booking calendar for current openings.</>},
 {number:'IV',title:'What about beards and hot-towel shaves?',answer:<>Both services are available, depending on the barber. Select the service in the booking menu to see who offers it. <Link href="/services">Explore our services.</Link></>},
 {number:'V',title:'Can I choose my own barber?',answer:<>Yes. Select your location and service, then choose your preferred barber to see their openings. You can also use the first available option if you need the earliest appointment. <Link href="/barbers">Meet the barbers.</Link></>},
 {number:'VI',title:'Is there parking nearby?',answer:<>At Wilmington, parking is free in front of the shop or on nearby streets where spaces are available. For Surf City parking details, please call the shop.</>},
 {number:'VII',title:'What if I need to cancel or miss my booking?',answer:<>Cancel or reschedule through the booking system, or call the shop if you cannot attend. If you miss an appointment without notice, the missed service must be paid for before you can book again.</>}
] as const;

export default function FaqPage(){
 return <div className={styles.page}>
  <div className={styles.inner}>
   <div className={styles.rail}><span>Queen Street / FAQ</span><span>Wilmington &amp; Surf City</span></div>
   <div className={styles.spread}>
    <header className={styles.intro}>
     <h1 data-qs-reveal="mast">Frequently asked<br/><em>questions.</em></h1>
     <p>Before you take a seat, here’s what to know.</p>
     <aside className={styles.contact} aria-label="Call a shop">
      <span>Need a little more help?</span>
      <h2 data-qs-reveal="editorial">Give us a call.</h2>
      {locations.map(shop=><a key={shop.slug} href={'tel:'+shop.phone.replace(/\D/g,'')}><span>{shop.name}</span><strong>{shop.phone}</strong></a>)}
     </aside>
    </header>
    <section className={styles.index} aria-label="Frequently asked questions">
     <div className={styles.indexHead}><span>Questions &amp; answers</span><span> I — VII</span></div>
     {questions.map(item=><details name="queen-street-faq" className={styles.question} key={item.number}>
      <summary><span className={styles.number} aria-hidden="true">{item.number}</span><span data-qs-reveal="question" className={styles.questionText}>{item.title}</span><i className={styles.toggle} aria-hidden="true"/></summary>
      <div className={styles.answer}><p>{item.answer}</p></div>
     </details>)}
    </section>
   </div>
  </div>
 </div>
}

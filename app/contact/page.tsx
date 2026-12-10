import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {locations} from '@/lib/data';
import {shopExperiences} from '@/lib/location-experience';
import styles from './Contact.module.css';

export const metadata:Metadata={title:'Contact',description:'Call, email or find Queen Street Barbershop in Wilmington and Surf City, North Carolina.'};

const photographs={
 wilmington:{src:shopExperiences.wilmington.image,alt:shopExperiences.wilmington.imageAlt,position:'50% 57%',code:'ILM'},
 'surf-city':{src:'/images/queen-street/gallery/shop-08.webp',alt:'The Surf City waiting area with a surfboard, artwork and leather chairs',position:'50% 50%',code:'SC'}
} as const;

export default function Page(){
 return <div className={styles.root}>
  <header className={styles.mast}>
   <div className={styles.rail}><span>Queen Street Barbershop</span><span>North Carolina · USA</span></div>
   <div className={styles.head}>
    <div><p className={styles.kicker}>Contact the shops</p><h1 data-qs-reveal="mast">Give us<br/><em>a ring.</em></h1></div>
    <div className={styles.intro}><p>Questions about a cut, an appointment or your visit? Get in touch with the shop you’re heading to.</p><div className={styles.select} aria-label="Choose a shop"><a href="#contact-wilmington"><span aria-hidden="true"/>Wilmington</a><a href="#contact-surf-city"><span aria-hidden="true"/>Surf City</a></div></div>
   </div>
  </header>
  <section className={styles.switchboard} aria-label="Contact details for both shops">
   <div className={styles.boardRail}><span>Direct to the shop</span><span>2019 / 2024</span></div>
   <div className={styles.pair}>
   {locations.map(l=>{
    const slug=l.slug as keyof typeof photographs;const photo=photographs[slug];const shop=shopExperiences[slug];
    const tel='tel:+1'+l.phone.replace(/\D/g,'');
    const directions='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Queen Street Barbershop, '+l.address.join(', ')+', USA');
    const instagram=l.instagram;
    return <article className={styles.station} data-shop={slug} id={'contact-'+slug} key={slug} aria-labelledby={'station-'+slug}>
      <div className={styles.stationRail}><span>{shop.edition}</span><span>Est. {shop.year}</span></div>
      <div className={styles.window}>
       <Image data-qs-reveal="photo" src={photo.src} alt={photo.alt} fill quality={88} sizes="(max-width: 760px) 92vw, 46vw" style={{objectPosition:photo.position}}/>
       <span className={styles.corner} aria-hidden="true">{photo.code}<small>NC</small></span>
      </div>
      <div className={styles.plate}>
       <span className={styles.fastener} aria-hidden="true"/><span className={styles.fastener} aria-hidden="true"/>
       <h2 data-qs-reveal="editorial" id={'station-'+slug}>{l.name}<span>.</span></h2>
       <div className={styles.phoneBlock}><span>Call the shop</span><a href={tel} className={styles.number}>{l.phone}</a></div>
       <div className={styles.directory}>
        <a href={'mailto:'+l.email} className={styles.contactRow}><i className={styles.mail} aria-hidden="true"/><div><span>Send an email</span><strong>{l.email}</strong></div></a>
        <div className={styles.contactRow}><i className={styles.pin} aria-hidden="true"/><div><span>Find the shop</span><address>{l.address.map(line=><span key={line}>{line}</span>)}</address></div></div>
        <a href={instagram} target="_blank" rel="noopener noreferrer" className={styles.contactRow}><i className={styles.social} aria-hidden="true"/><div><span>Follow the shop</span><strong>Instagram</strong></div></a>
       </div>
       <div className={styles.actions}><a href={shop.book} target="_blank" rel="noopener noreferrer" className={styles.book}>Book a haircut</a><a href={directions} target="_blank" rel="noopener noreferrer" className={styles.direction+' qs-direction-link'}>Get directions<span className="qs-direction-strokes" aria-hidden="true"/></a></div>
       <Link href={'/locations/'+slug} className={styles.visit}>Explore the shop</Link>
      </div>
    </article>
   })}
   </div>
  </section>
  <section className={styles.before}>
   <div><p className={styles.kicker}>Before you come in</p><h2 data-qs-reveal="editorial">Already know<br/><em>what you want?</em></h2><p className={styles.note}>Choose your barber and check their current services and availability directly on their booking page.</p></div>
   <div className={styles.nextLinks}><Link href="/barbers"><span>Find your barber</span><small>Meet the team</small></Link><Link href="/services"><span>Find your cut</span><small>Explore services</small></Link></div>
  </section>
 </div>
}

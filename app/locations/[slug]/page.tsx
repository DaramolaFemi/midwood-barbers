import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import hanging from '@/components/HomeStory.module.css';
import {LocationBarberRoster} from '@/components/BarberRoster';
import {ShopReview} from '@/components/ReviewRotation';
import reviewStyles from '@/components/ServiceEditorial.module.css';
import {locations} from '@/lib/data';
import {shopExperiences,coreMenu} from '@/lib/location-experience';
import styles from './Location.module.css';

type P={params:Promise<{slug:string}>};
export function generateStaticParams(){return locations.map(l=>({slug:l.slug}))}
export async function generateMetadata({params}:P):Promise<Metadata>{const {slug}=await params;const l=locations.find(x=>x.slug===slug);return {title:l?'Barbershop in '+l.name+', NC':'Shop',description:l?.intro}}
export default async function Page({params}:P){
 const {slug}=await params;
 const l=locations.find(x=>x.slug===slug);if(!l || !(slug==='wilmington'||slug==='surf-city'))notFound();
 const x=shopExperiences[slug];
 const other=locations.find(v=>v.slug!==slug)!;
 const menu=[...coreMenu,...x.extra];
 const directions='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Queen Street Barbershop, '+l.address.join(', ')+', USA');
 return <div className={styles.root+' '+(slug==='surf-city'?styles.coast:styles.city)}>
   <section data-qs-zone="" className={styles.hero} aria-labelledby="shop-title">
     <div className={styles.heroCopy}>
       <p className={styles.eyebrow}>{x.edition} / North Carolina</p>
       <h1 data-qs-reveal="mast" id="shop-title">{l.name}<span>.</span></h1>
       <p className={styles.tagline}>{x.title}</p>
       <p className={styles.intro}>{x.story}</p>
       <div className={styles.actions}><a className={styles.primary} href={x.book} target="_blank" rel="noopener noreferrer">Book next available</a><a className={styles.secondary} href="#shop-menu">Explore services</a></div>
       <div className={styles.heroMeta}><span>Queen Street Barbershop</span><span>Est. {x.year}</span></div>
     </div>
     <div className={hanging.photos+' '+styles.heroHanging}>
       <div className={hanging.hung}>
         <div className={hanging.barberPole} aria-hidden="true"><span className={hanging.poleMount}/><span className={hanging.poleCap}/><span className={hanging.poleTube}><i data-qs-loop="" className={hanging.poleStripes}/></span><span className={hanging.poleFoot}/></div>
         <div className={hanging.blueBack} aria-hidden="true"/><div className={hanging.glassBack} aria-hidden="true"/>
         <div className={hanging.wireLeft} aria-hidden="true"/><div className={hanging.wireRight} aria-hidden="true"/>
         <figure className={hanging.mainPhoto+' '+styles.hangingPhoto}>
           <div className={styles.photoWindow}><Image data-qs-reveal="photo" quality={88} src={x.image} alt={x.imageAlt} fill priority sizes="(max-width: 800px) 86vw, 42vw"/></div>
           <figcaption>{x.imageCaption}<i aria-hidden="true"/></figcaption>
           <span className={hanging.eyeletLeft} aria-hidden="true"/><span className={hanging.eyeletRight} aria-hidden="true"/>
         </figure>
       </div>
     </div>
   </section>
   <section className={styles.menu} id="shop-menu" aria-labelledby="menu-title">
     <div className={styles.sectionIntro}><p className={styles.eyebrow}>Services / {l.name}</p><h2 data-qs-reveal="editorial" id="menu-title">Haircuts.<br/><em>Shaves &amp; beards.</em></h2><p>{x.serviceNote}</p><p className={styles.note}>Prices, durations and service availability depend on the barber. Your booking page shows the current details.</p><a className={styles.textLink} href={x.book} target="_blank" rel="noopener noreferrer">See current booking menu</a></div>
     <div className={styles.menuSheet}>
       <div className={styles.sheetHead}><span>Service menu</span><span>Ask your barber</span></div>
       {menu.map(service=><details key={service.name} className={styles.service}><summary><span data-qs-reveal="question">{service.name}</span><i aria-hidden="true"/></summary><div className={styles.serviceDetails}><p>{service.description}</p><a href={x.book} target="_blank" rel="noopener noreferrer">Check availability &amp; prices</a></div></details>)}
       <div className={styles.sheetFoot}>Ask about services when booking.</div>
     </div>
   </section>
   <LocationBarberRoster slug={slug}/>
   <section className={styles.visit+' '+styles.compactVisit} aria-labelledby="visit-title">
     <div><h2 data-qs-reveal="editorial" id="visit-title">Visit {l.name}.</h2><p>By appointment. Sunday appointments available.</p></div>
     <a className={styles.primary+' '+styles.directionButton+' qs-direction-link'} href={directions} target="_blank" rel="noopener noreferrer">Get directions<span className="qs-direction-strokes" aria-hidden="true"/></a>
   </section>
   <section className={reviewStyles.reviews+' '+styles.shopReviews} aria-labelledby="location-reviews-title">
     <div className={reviewStyles.inner}><div className={reviewStyles.rail}><span>Customer reviews</span><span>{l.name}</span></div>
       <h2 data-qs-reveal="editorial" id="location-reviews-title" className={styles.reviewHeading}>Reviews from <em>{l.name}.</em></h2>
       <ShopReview shop={slug==='surf-city'?'surf':'wilmington'}/>
       <p className={reviewStyles.ratingSources}>Published Google rating snapshot. <a href={x.reviews} target="_blank" rel="noopener noreferrer">View source</a>.</p>
     </div>
   </section>
   <Link href={'/locations/'+other.slug} className={styles.other}><span>Also at Queen Street</span><strong>{other.name}.</strong><span>Explore the other shop</span></Link>
 </div>
}

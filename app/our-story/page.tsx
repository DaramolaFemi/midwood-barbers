import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {shopExperiences} from '@/lib/location-experience';
import styles from './Story.module.css';

export const metadata:Metadata={title:'Our Story',description:'How Queen Street started in Wilmington in 2019 and opened its Surf City shop in 2024.'};
const opening=[
 {src:shopExperiences.wilmington.image,alt:shopExperiences.wilmington.imageAlt,place:'Wilmington',year:'2019'},
 {src:'/images/queen-street/gallery/shop-08.webp',alt:'Surf City waiting area with leather chairs, framed artwork and a surfboard',place:'Surf City',year:'2024'}
] as const;
const people=[
 {src:'/images/queen-street/edited/batch-01/04-haircut-in-progress.webp',alt:'A barber in a patterned shirt cutting hair in the shop',place:'Wilmington',position:'58% 45%'},
 {src:'/images/queen-street/barbers/allan-willis.webp',alt:'Allan Willis working on a haircut',place:'Surf City',position:'53% 40%'}
] as const;

function StoryLink({href,children}:{href:string;children:React.ReactNode}){
 return <Link className={styles.textLink+' qs-direction-link'} href={href}>{children}<span className="qs-direction-strokes" aria-hidden="true"/></Link>
}
export default function Page(){
 return <article className={styles.story}>
  <header className={styles.masthead}>
   <div className={styles.wrap}>
    <div className={styles.rail}><span>Queen Street Barbershop</span><span>North Carolina · Est. 2019</span></div>
    <div className={styles.intro}><h1 data-qs-reveal="mast">From Wilmington<br/><em>to Surf City.</em></h1><p>Hayden Mingus came home from the West Coast with an idea for a shop of his own. Five years after opening in Wilmington, Queen Street opened in the town where Hayden and Devin grew up.</p></div>
    <div className={styles.cover} aria-label="Two Queen Street shops">
      {opening.map((photo,i)=><figure key={photo.place} className={styles.coverPrint} data-coast={i===1}><div className={styles.coverImage}><Image data-qs-reveal="photo" quality={88} src={photo.src} alt={photo.alt} fill priority={i===0} sizes="(max-width: 760px) 45vw, (max-width: 1250px) 45vw, 560px"/></div><figcaption><span>{photo.place}</span><strong>{photo.year}</strong></figcaption></figure>)}
    </div>
   </div>
  </header>
  <section className={styles.chapter} aria-labelledby="first-shop"><div className={styles.wrap+' '+styles.chapterGrid}>
    <div className={styles.chapterCopy}><p className={styles.eyebrow}>2019 / Wilmington</p><h2 data-qs-reveal="editorial" id="first-shop">It started with<br/><em>a trip west.</em></h2><p>After visiting the West Coast, Hayden Mingus returned to North Carolina and opened Queen Street in Wilmington in 2019. He wanted a relaxed space where conversation and a hot-towel neck shave were part of a visit.</p><StoryLink href="/locations/wilmington">Visit the original shop</StoryLink></div>
    <figure className={styles.print}><div className={styles.printImage}><Image data-qs-reveal="photo" quality={88} src="/images/queen-street/brand/inside-queen-street.webp" alt="A barber laughing beside a seated client at Queen Street" fill sizes="(max-width: 760px) 88vw, 43vw"/></div><figcaption><span>Inside Queen Street</span><span>NC / 2019</span></figcaption></figure>
  </div></section>
  <section className={styles.coast} aria-labelledby="second-shop"><div className={styles.wrap+' '+styles.chapterGrid}>
    <figure className={styles.coastPhoto}><div className={styles.coastImage}><Image data-qs-reveal="photo" quality={88} src="/images/queen-street/brand/hero-shop.webp" alt="Barber at work in the Surf City shop" fill sizes="(max-width: 760px) 88vw, 43vw"/></div><figcaption><span>Surf City, NC</span><strong>2024</strong></figcaption></figure>
    <div className={styles.chapterCopy}><p className={styles.eyebrow}>2024 / Surf City</p><h2 data-qs-reveal="editorial" id="second-shop">Back in<br/><em>our hometown.</em></h2><p>Hayden and Devin spent their younger years surfing off the Surf City pier and working for businesses in town. In 2024, Queen Street opened its second location in the place they grew up.</p><StoryLink href="/locations/surf-city">Visit the coastal shop</StoryLink></div>
  </div></section>
  <section className={styles.people} aria-labelledby="people-title"><div className={styles.wrap+' '+styles.peopleGrid}>
    <div><p className={styles.eyebrow}>Wilmington &amp; Surf City</p><h2 data-qs-reveal="editorial" id="people-title">The people<br/><em>at the chairs.</em></h2><p>The Wilmington team includes barbers who specialize in everything from flat tops and pompadours to fades and longer cuts. The Surf City team brings its own backgrounds and specialties.</p><StoryLink href="/barbers">Meet the barbers</StoryLink></div>
    <div className={styles.peopleSpread}>{people.map((photo,i)=><figure className={styles.peoplePhoto} key={photo.place} data-coast={i===1}><div><Image data-qs-reveal="photo" quality={88} src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 43vw, 23vw" style={{objectPosition:photo.position}}/></div><figcaption>{photo.place}</figcaption></figure>)}</div>
  </div></section>
  <nav className={styles.locations} aria-label="Choose a Queen Street shop"><div className={styles.wrap+' '+styles.locationGrid}><p>Queen Street, North Carolina</p><Link href="/locations/wilmington"><span>The original shop</span><strong data-qs-reveal="shop-sign">Wilmington</strong><small>Est. 2019</small></Link><Link href="/locations/surf-city"><span>The coastal shop</span><strong data-qs-reveal="shop-sign">Surf City</strong><small>Est. 2024</small></Link></div></nav>
 </article>;
}

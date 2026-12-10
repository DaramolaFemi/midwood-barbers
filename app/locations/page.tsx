import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {locations} from '@/lib/data';
import {shopExperiences} from '@/lib/location-experience';
import styles from './Shops.module.css';

export const metadata:Metadata={title:'Our Shops',description:'Explore the original Queen Street Barbershop in Wilmington and the coastal shop in Surf City, North Carolina.'};

const chapters={
 wilmington:{owner:'Hayden Mingus',ownerSlug:'hayden-mingus',role:'Founder & owner',headline:'Where it began.',image:shopExperiences.wilmington.image,alt:shopExperiences.wilmington.imageAlt,position:'50% 50%',street:'South 16th Street',caption:'The original shop',ownerPosition:'50% 35%'},
 'surf-city':{owner:'Devin Patane',ownerSlug:'devin-patane',role:'Owner',headline:'Back by the coast.',image:'/images/queen-street/gallery/shop-08.webp',alt:'Surf City shop waiting area with brown chairs, framed artwork and a wall-mounted surfboard',position:'50% 50%',street:'Charlie Medlin Drive',caption:'The coastal shop',ownerPosition:'72% 50%'}
} as const;

export default function Page(){
 return <div className={styles.root}>
  <header className={styles.masthead}>
   <div className={styles.rail}><span>Queen Street Barbershop</span><span>North Carolina</span></div>
   <div className={styles.titleRow}><h1 data-qs-reveal="mast">Our two<br/><em>shops.</em></h1><div className={styles.introduction}><p>From South 16th Street in Wilmington to Charlie Medlin Drive in Surf City. Two places to get a haircut, each with a story of its own.</p><div className={styles.jump}><a href="#wilmington">Wilmington <span>2019</span></a><a href="#surf-city">Surf City <span>2024</span></a></div></div></div>
  </header>
  {locations.map(l=>{
   const slug=l.slug as keyof typeof chapters;const c=chapters[slug];const x=shopExperiences[slug];
   const directions='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Queen Street Barbershop, '+l.address.join(', ')+', USA');
   return <section className={styles.chapter} data-shop={slug} id={slug} key={slug} aria-labelledby={slug+'-title'}>
    <div className={styles.chapterRail}><span>{c.caption}</span><span>Est. {x.year}</span></div>
    <div className={styles.chapterGrid}>
     <div className={styles.art}>
      <div className={styles.backing} aria-hidden="true"/>
      <figure className={styles.print}><div className={styles.photo}><Image data-qs-reveal="photo" src={c.image} alt={c.alt} fill quality={88} sizes="(max-width: 800px) 90vw, 48vw" style={{objectPosition:c.position}}/></div><figcaption><span>{c.street}</span><span>NC / {x.year}</span></figcaption></figure>
      <Link href={'/barbers/'+c.ownerSlug} className={styles.ownerPrint} aria-label={'Meet '+c.owner}><div className={styles.ownerPhoto}><Image data-qs-reveal="photo" src={'/images/queen-street/barbers/'+c.ownerSlug+'.webp'} alt={c.owner} fill quality={88} sizes="(max-width: 800px) 28vw, 15vw" style={{objectPosition:c.ownerPosition}}/></div><div className={styles.ownerCaption}><strong>{c.owner}</strong><span>{c.role}</span></div></Link>
     </div>
     <div className={styles.copy}><h2 data-qs-reveal="editorial" id={slug+'-title'}>{l.name}<span>.</span></h2><p className={styles.lead}>{c.headline}</p><p>{x.story}</p><p className={styles.services}>{x.serviceNote}</p>
      <address>{l.address.map(line=><span key={line}>{line}</span>)}</address>
      <div className={styles.actions}><Link href={'/locations/'+slug} className={styles.primary}>Inside the shop</Link><a href={x.book} target="_blank" rel="noopener noreferrer" className={styles.secondary}>Book a haircut</a></div>
      <a href={directions} target="_blank" rel="noopener noreferrer" className={styles.direction+' qs-direction-link'}>Get directions<span className="qs-direction-strokes" aria-hidden="true"/></a>
     </div>
    </div>
   </section>
  })}
  <section className={styles.closing}><div><p>Before your visit</p><h2 data-qs-reveal="editorial">Find your barber.</h2></div><div className={styles.closingLinks}><Link href="/barbers">Meet the barbers</Link><Link href="/services">Explore the service menu</Link><Link href="/contact">Contact the shops</Link></div></section>
 </div>
}

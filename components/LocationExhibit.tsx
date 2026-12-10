import Image from 'next/image';
import Link from 'next/link';
import {locations} from '@/lib/data';
import styles from './LocationExhibit.module.css';

const assets='/images/queen-street/brand/sculptures/';
export default function LocationExhibit(){
 return <section className={styles.exhibit} aria-labelledby="location-exhibit-title">
   <header className={styles.header}>
     <div className={styles.rail}><span>Our locations</span><span>North Carolina</span></div>
     <h2 data-qs-reveal="editorial" id="location-exhibit-title">Two shops.<br/><em>Two towns.</em></h2>
     <p>South 16th Street, Wilmington.<br/>Charlie Medlin Drive, Surf City.</p>
   </header>
   <div className={styles.chapters}>
     {locations.map(l=>{
       const coast=l.slug==='surf-city';
       return <article data-qs-reveal={coast?'book-right':'book-left'} key={l.slug} className={styles.chapter+(coast?' '+styles.coast:'')} aria-labelledby={'exhibit-'+l.slug}>
         <div className={styles.light} aria-hidden="true"/>
         <div className={styles.edition}><span>{coast?'The coastal shop':'The original shop'}</span><span>Est. {coast?'2024':'2019'}</span></div>
         <h3 data-qs-book-title="" id={'exhibit-'+l.slug} className={styles.name}>{l.name}</h3>
         <div className={styles.art}>
           <div className={styles.glassPlate} aria-hidden="true"/>
           <div className={styles.backPlate} aria-hidden="true"/>
           {coast?<div className={styles.board}><Image src={assets+'surfboard.webp'} alt="Sculptural rendering of a vintage cream and powder-blue surfboard, inspired by Queen Street’s interior board collection" width={347} height={1250} sizes="(max-width: 760px) 46vw, 23vw"/></div>:<>
             <div className={styles.deer}><Image src={assets+'deer.webp'} alt="Rendering of the mounted deer head from Queen Street’s interior" width={973} height={1192} sizes="(max-width: 760px) 45vw, 23vw"/></div>
             <div className={styles.bear}><Image src={assets+'bear.webp'} alt="Rendering of the glossy black bear grooming sculpture from Queen Street’s interior" width={966} height={1250} sizes="(max-width: 760px) 58vw, 29vw"/></div>
           </>}
         </div>
         <div className={styles.info}>
           <p>{l.intro}</p>
           <address>{l.address.map(line=><span key={line}>{line}</span>)}</address>
           <div className={styles.actions}>
             <Link className={styles.primary} href={'/locations/'+l.slug}>See the shop</Link>
             <a className={styles.secondary} href={l.booking} target="_blank" rel="noopener noreferrer">Book in {l.name}</a>
           </div>
         </div>
       </article>
     })}
   </div>
 </section>;
}

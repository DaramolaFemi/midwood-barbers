import Image from 'next/image';
import {locations} from '@/lib/data';
import styles from './HomeHero.module.css';
import HangingShops from './HangingShops';

export default function HomeHero(){
  return <section className={styles.root+' kinetic-hero'} aria-labelledby="home-title">
    <div className={styles.stage} data-qs-zone="">
      <div className={styles.motion} aria-hidden="true"/>
      <h1 data-qs-reveal="hero" id="home-title" className={styles.title}><span className={styles.topTitle}>Queen Street</span>{' '}<span className={styles.bottomTitle}>Barbershop</span></h1>
      <div className={styles.backPanel} aria-hidden="true"/>
      <div className={styles.frontPanel} aria-hidden="true"/>
      <div className={styles.crossTrails} aria-hidden="true"/>
      <div className={styles.floor} aria-hidden="true"/>
      <div className={styles.contactShadow} aria-hidden="true"/>
      <figure className={styles.chair}>
        <Image src="/images/queen-street/brand/isolated-chair.webp" alt="Classic black leather and chrome barber chair with a vintage powder-blue and cream striped cape" width={1104} height={1201} priority sizes="(max-width: 720px) 86vw, 44vw" className={styles.chairImage}/>
      </figure>
      <div className={styles.desktopBooking}><div className={styles.bookGroup}><span>Get a haircut</span><div className={styles.bookLinks}>{locations.map(location=><a key={location.slug} href={'/locations/'+location.slug}>{location.name}</a>)}</div></div></div>
      <div className={styles.mobileEdition} aria-hidden="true"><span>Independent barbering</span><span>Est. 2019</span></div>
    </div>
    <HangingShops/>
  </section>;
}

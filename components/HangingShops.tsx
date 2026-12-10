import Link from 'next/link';
import {locations} from '@/lib/data';
import HeroLanding from './HeroLanding';
import styles from './HangingShops.module.css';

export default function HangingShops(){
  return <section data-qs-zone="" className={styles.section} aria-label="Choose a Queen Street location">
    <div className={styles.atmosphere} aria-hidden="true"><i/><i/><i/></div>
    <div className={styles.inner}>
      <header className={styles.intro}>
        <div className={styles.desktopIntro}><HeroLanding/></div>
        <div className={styles.mobileIntro}>
          <p className={styles.kicker}>Independent barbering</p>
          <h2 data-qs-reveal="editorial">Haircuts &amp; <em>hot towels.</em></h2>
          <p className={styles.place}>Wilmington &amp; Surf City, North Carolina</p>
        </div>
      </header>
      <div className={styles.rail}><span>Choose a shop</span></div>
      <div className={styles.signs}>
        {locations.map(location=>{
          const coastal=location.slug==='surf-city';
          return <div key={location.slug} className={styles.hanger+(coastal?' '+styles.coastal:'')}>
            <div className={styles.anchor} aria-hidden="true"/>
            <div className={styles.suspended}>
              <div className={styles.cables} aria-hidden="true"><i/><i/></div>
              <Link className={styles.glass} href={'/locations/'+location.slug} aria-label={location.name+' — '+(coastal?'the coastal shop':'the original shop')}>
                <span className={styles.fastenerLeft} aria-hidden="true"/>
                <span className={styles.fastenerRight} aria-hidden="true"/>
                <span className={styles.edition}>{coastal?'The coastal shop':'The original shop'}</span>
                <strong data-qs-reveal="shop-sign">{location.name}</strong>
                <span className={styles.rule} aria-hidden="true"/>
                <span className={styles.year}>Est. {coastal?'2024':'2019'}</span>
              </Link>
            </div>
          </div>;
        })}
      </div>
      <p data-qs-loop="" className={styles.signoff}>Appointments at both shops.</p>
    </div>
  </section>;
}

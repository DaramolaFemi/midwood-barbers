import Image from 'next/image';
import Link from 'next/link';
import styles from './HomeStory.module.css';

export default function HomeStory(){
  return <section data-qs-zone="" className={styles.story} aria-labelledby="home-story-title">
    <div className={styles.spread}>
      <div className={styles.heading}>
        <p className={styles.overline}>How Queen Street started</p>
        <h2 data-qs-reveal="editorial" id="home-story-title">It started with<br/><em>a trip west.</em></h2>
      </div>
      <div className={styles.photos}>
        <div className={styles.hung}>
          <div className={styles.barberPole} aria-hidden="true">
            <span className={styles.poleMount}/>
            <span className={styles.poleCap}/>
            <span className={styles.poleTube}><i data-qs-loop="" className={styles.poleStripes}/></span>
            <span className={styles.poleFoot}/>
          </div>
          <div className={styles.blueBack} aria-hidden="true"/>
          <div className={styles.glassBack} aria-hidden="true"/>
          <div className={styles.wireLeft} aria-hidden="true"/>
          <div className={styles.wireRight} aria-hidden="true"/>
          <figure className={styles.mainPhoto}>
            <Image data-qs-reveal="photo" quality={88} src="/images/queen-street/brand/queen-street-story-main.webp" alt="Barbers and clients sharing a moment inside Queen Street" width={1536} height={992} sizes="(max-width: 760px) 84vw, 52vw"/>
            <figcaption>Inside Queen Street <i aria-hidden="true"/></figcaption>
            <span className={styles.eyeletLeft} aria-hidden="true"/><span className={styles.eyeletRight} aria-hidden="true"/>
          </figure>
          <figure className={styles.detailPhoto}>
          <span className={styles.detailTies} aria-hidden="true"><i/><i/></span>
          <Image data-qs-reveal="photo" quality={88} src="/images/queen-street/brand/inside-queen-street.webp" alt="A barber laughing beside a seated client at Queen Street" width={1536} height={983} sizes="(max-width: 760px) 29vw, 15vw"/>
          <span className={styles.scissorsMedallion} aria-hidden="true">
            <span className={styles.scissors}>
              <i data-qs-loop="" className={styles.bladeLeft}/><i data-qs-loop="" className={styles.bladeRight}/><i className={styles.pivot}/>
            </span>
          </span>
          </figure>
        </div>
      </div>
      <div className={styles.copy}>
        <p data-qs-reveal="editorial" className={styles.lead}>Hayden came home from the West Coast with an idea for a shop of his own.</p>
        <p data-qs-reveal="editorial">He opened Queen Street in Wilmington in 2019. Conversation and a hot-towel neck shave were as much a part of his idea as the haircut. In 2024, Queen Street opened a second shop in Surf City, where Hayden and Devin grew up.</p>
        <Link className={styles.storyLink} href="/our-story">Read our story<span className={styles.storyStrokes} aria-hidden="true"><i/><i/></span></Link>
      </div>
    </div>
  </section>;
}

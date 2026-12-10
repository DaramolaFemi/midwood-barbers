import Image from 'next/image';
import Link from 'next/link';
import {serviceGroups} from '@/lib/service-editorial';
import ReviewRotation from './ReviewRotation';
import styles from './ServiceEditorial.module.css';

export function ServicePreview(){
 return <section className={styles.preview} aria-labelledby="service-preview-title">
  <div className={styles.inner}>
   <div className={styles.rail}><span>At Queen Street</span><span>Services / I–III</span></div>
   <div className={styles.previewHead}><h2 data-qs-reveal="editorial" id="service-preview-title">Cuts, shaves<br/><em>and beards.</em></h2><p data-qs-reveal="editorial">From a traditional taper to a longer scissor cut. See what each service involves before choosing your barber.</p></div>
   <div className={styles.folio}>
    {serviceGroups.map(g=><Link data-qs-reveal="folio" key={g.id} href={'/services#'+g.id} className={styles.folioItem}>
     <div className={styles.folioPhoto} data-qs-folio-photo=""><Image quality={88} src={g.image} alt={g.alt} fill sizes={g.id==='haircuts'?"(max-width: 760px) 92vw, 31vw":"(max-width: 760px) 46vw, 31vw"}/></div>
     <span className={styles.folioNumber}>{g.number}</span><div className={styles.folioGlass}><span>{g.subtitle}</span><strong data-qs-folio-title="">{g.title}</strong><span className={styles.folioDetail}>View services</span></div>
    </Link>)}
   </div>
   <div className={styles.previewFoot}><p>Service options vary by barber and location.</p><Link className={styles.under} href="/services">See the full service menu</Link></div>
  </div>
 </section>;
}

export function CoastalChapter(){
 return <section className={styles.coastal} aria-labelledby="coastal-title">
  <div className={styles.coastalInner}>
   <div className={styles.coastalCopy}><p className={styles.kicker}>The second shop / 2024</p><h2 data-qs-reveal="editorial" id="coastal-title">Back in<br/><em>Surf City.</em></h2><p data-qs-reveal="editorial">Hayden and Devin grew up surfing by the pier and working for businesses around town. Opening a shop here meant returning to the community they grew up in.</p><Link href="/locations/surf-city" className={styles.under}>Inside the Surf City shop</Link></div>
   <div className={styles.coastalArt}><div className={styles.coastalBacking} aria-hidden="true"/><figure className={styles.coastalPhoto}><Image data-qs-reveal="photo" quality={88} src="/images/queen-street/gallery/people-01.webp" alt="A barber in a striped shirt working with clippers at Queen Street" fill sizes="(max-width: 760px) 85vw, 45vw"/><figcaption>Queen Street · Surf City</figcaption></figure><div className={styles.coastalStamp}><span>NC</span><strong>2024</strong></div></div>
  </div>
 </section>;
}

export function CustomerReviews(){
 return <section className={styles.reviews} aria-labelledby="customer-reviews-title"><div className={styles.inner}>
   <div className={styles.rail}><span>Customer reviews</span><span>Wilmington / Surf City</span></div>
   <div className={styles.reviewHead}><h2 data-qs-reveal="editorial" id="customer-reviews-title">What customers<br/><em>say about us.</em></h2><p data-qs-reveal="editorial">Selected public customer feedback from both shops.</p></div>
   <ReviewRotation/>
 </div></section>;
}

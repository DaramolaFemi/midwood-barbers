import Link from 'next/link';
import {locations} from '@/lib/data';
import {shopExperiences} from '@/lib/location-experience';
import styles from './IllustratedFooter.module.css';

export default function IllustratedFooter(){
 return <footer className={styles.footer} aria-label="Queen Street Barbershop footer">
  <div className={styles.art} aria-hidden="true">
   <picture>
    <source media="(max-width: 720px)" srcSet="/images/queen-street/brand/footer-mobile.webp" width={1448} height={1086}/>
    <img data-qs-reveal="footer-art" src="/images/queen-street/brand/footer-desktop.webp" alt="" width="1536" height="512" loading="lazy" decoding="async"/>
   </picture>
   <div className={styles.sunlight}/>
   <div className={styles.streetArt}/>
   <div className={styles.coastArt}/>
  </div>
  <div className={styles.content}>
   <div data-qs-reveal="footer-rail" className={styles.rail}><span>Wilmington &amp; Surf City, North Carolina</span><span>Independent since 2019</span></div>
   <div className={styles.directory} id="book">
    <div className={styles.brand}>
     <Link className={styles.brandLink} href="/" aria-label="Queen Street Barbershop home"><img src="/images/queen-street/brand/official-logo.webp" alt="" width="64" height="64" loading="lazy"/><span data-qs-reveal="footer-brand">Queen Street<small>Barbershop</small></span></Link>
     <Link className={styles.booking} href="/locations">Get a haircut</Link>
    </div>
    {locations.map(l=>{
      const shop= l.slug==='surf-city'?shopExperiences['surf-city']:shopExperiences.wilmington;
      const instagram=l.instagram;
      return <section className={styles.shop} key={l.slug} aria-label={l.name}>
       <p className={styles.edition}>{shop.edition} · {shop.year}</p>
       <h2 data-qs-reveal="footer-shop"><Link href={'/locations/'+l.slug}>{l.name}</Link></h2>
       <address data-qs-reveal="footer-detail">{l.address.map(a=><span key={a}>{a}</span>)}</address>
       <a className={styles.shopLink} href={shop.book} target="_blank" rel="noopener noreferrer">Book in {l.name}</a>
       <div className={styles.contactIcons} role="group" aria-label={'Contact '+l.name}>
        <a href={'tel:+1'+l.phone.replace(/\D/g,'')} aria-label={'Call '+l.name+' at '+l.phone} title={l.phone}><i className={styles.phoneIcon} aria-hidden="true"/></a>
        <a href={'mailto:'+l.email} aria-label={'Email '+l.name+' at '+l.email} title={l.email}><i className={styles.mailIcon} aria-hidden="true"/></a>
        <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label={l.name+' on Instagram'} title="Instagram"><i className={styles.instagramIcon} aria-hidden="true"/></a>
       </div>
      </section>;
    })}
   </div>
   <nav className={styles.nav} data-qs-reveal="footer-nav" aria-label="Footer navigation">
     <Link href="/locations">The shops</Link><Link href="/services">Services</Link><Link href="/barbers">The barbers</Link><Link href="/#work">The work</Link><Link href="/our-story">Our story</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQ</Link>
   </nav>
   <div className={styles.bottom}><span>© {new Date().getFullYear()} Queen Street Barbershop</span><span>North Carolina, USA</span><a className={styles.designerCredit} href="https://fearme.xyz" target="_blank" rel="noopener noreferrer"><span>Designed by</span> <strong>Femi</strong></a><a href="#page-top" className={styles.backToTop}><span className={styles.topMark} aria-hidden="true"/><span>Back to top</span></a></div>
  </div>
 </footer>;
}

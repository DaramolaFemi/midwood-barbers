import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {barbers,locations} from '@/lib/data';
import styles from './Profile.module.css';

type P={params:Promise<{slug:string}>};
type OwnerProfile={edition:string;year:string;first:string;last:string;role:string;intro:string;storyTitle:string;story:string;offDuty:string;interests:string[];services:{name:string;description:string}[];position:string};
// Adapted from the official Queen Street Wilmington and Surf City story and booking pages.
const owners:Partial<Record<string,OwnerProfile>>={
 'hayden-mingus':{
  edition:'The original shop',year:'2019',first:'Hayden',last:'Mingus',role:'Founder & owner',
  intro:'Traditional barbering, from a mullet to a pompadour, with time for a conversation in between.',
  storyTitle:'An idea brought home.',
  story:'A trip to the West Coast inspired Hayden to open his own place in Wilmington in 2019. He built Queen Street around the entire visit: a haircut, a conversation and a proper hot-towel neck shave. The shop he started is a relaxed space where people can feel at home.',
  offDuty:'Hayden grew up in Surf City, spending time surfing by the pier and working for local businesses. In 2024, Queen Street returned to that hometown with its second shop.',
  interests:['Traditional barbering','Surfing roots','The barbershop experience'],
  services:[{name:'Traditional haircuts',description:'Classic short and longer shapes, tailored to the person in the chair.'},{name:'Mullets',description:'A longer back with a cut shaped to your hair and preferred silhouette.'},{name:'Pompadours',description:'Traditional volume and shape, with a finish to suit your style.'}],
  position:'50% 38%'
 },
 'devin-patane':{
  edition:'The coastal shop',year:'2024',first:'Devin',last:'Patane',role:'Owner',
  intro:'A versatile barber, a veteran and an outdoorsman, right back where it all started.',
  storyTitle:'Back to the coast.',
  story:'Devin grew up surfing near the Surf City pier and working locally alongside Hayden. The second Queen Street shop brought him back to his hometown in 2024. Behind the chair, Devin works across a wide range of cuts and grooming needs.',
  offDuty:'Away from barbering, Devin enjoys the outdoors, including surfing, hunting and fishing. Even lawn care is a welcome topic of conversation when you sit in his chair.',
  interests:['Surfing','Hunting & fishing','Life outdoors'],
  services:[{name:'Haircuts',description:'A range of classic and contemporary cuts, chosen to suit your hair.'},{name:'Beard grooming & shaves',description:'Ask about beard shaping and traditional shaving options when booking.'},{name:'Kick Back and Relax',description:'A combination appointment with haircut, beard service or shave, and skin care. Check the current booking menu for details.'}],
  position:'72% 50%'
 }
};
export function generateStaticParams(){return barbers.map(b=>({slug:b.slug}))}
export async function generateMetadata({params}:P):Promise<Metadata>{
 const {slug}=await params;const b=barbers.find(x=>x.slug===slug);const o=owners[slug];
 return {title:b?.name||'Barber',description:b?(o?o.intro:b.name+' at Queen Street Barbershop. Full profile coming soon.'):undefined};
}
export default async function Page({params}:P){
 const {slug}=await params;const b=barbers.find(x=>x.slug===slug);if(!b)notFound();
 const l=locations.find(x=>x.slug===b.location)!;const o=owners[slug];
 if(!o)return <section className={styles.pending} data-shop={l.slug}><div className={styles.wrap}>
  <Link href="/barbers" className={styles.back}>All barbers</Link>
  <div className={styles.pendingContent}><h1 data-qs-reveal="mast">{b.name}<span>.</span></h1><p>Coming soon.</p></div>
 </div></section>;
 const booking=b.booking;
 return <article className={styles.profile} data-shop={l.slug}>
  <header className={styles.hero}><div className={styles.wrap}>
   <div className={styles.rail}><Link href="/barbers">The barbers</Link><span>{l.name} / Est. {o.year}</span></div>
   <div className={styles.heroGrid}>
    <div className={styles.identity}><span className={styles.role}>{o.role}</span><h1 data-qs-reveal="mast">{o.first}<br/><em>{o.last}.</em></h1><p className={styles.intro}>{o.intro}</p><a href={booking} target="_blank" rel="noopener noreferrer" className={styles.booking}>Book with {o.first}</a><Link href={'/locations/'+l.slug} className={styles.shopLink}>At our {l.name} shop</Link></div>
    <div className={styles.portraitAssembly}><div className={styles.backing} aria-hidden="true"/><figure className={styles.portrait}><div className={styles.image}><Image data-qs-reveal="photo" quality={88} src={'/images/queen-street/barbers/'+slug+'.webp'} alt={b.name+' at Queen Street Barbershop'} fill priority sizes="(max-width: 760px) 88vw, 43vw" style={{objectPosition:o.position}}/></div><figcaption><span>{o.edition}</span><strong>{o.year}</strong></figcaption></figure><div className={styles.stamp} aria-hidden="true"><span>Queen Street</span><strong>NC</strong><span>{o.role}</span></div></div>
   </div>
  </div></header>
  <div className={styles.wrap}>
   <section className={styles.story} aria-labelledby="profile-story"><div><span className={styles.eyebrow}>I / Behind the chair</span><h2 data-qs-reveal="editorial" id="profile-story">{o.storyTitle}</h2><p>{o.story}</p></div><aside className={styles.interests}><span className={styles.eyebrow}>Away from the chair</span><p>{o.offDuty}</p><div className={styles.interestList}>{o.interests.map(t=><span key={t}>{t}</span>)}</div></aside></section>
   <section className={styles.services} aria-labelledby="profile-services"><div><span className={styles.eyebrow}>II / In the chair</span><h2 data-qs-reveal="editorial" id="profile-services">In the chair.</h2><p>Choose a service and check the booking menu for current prices and availability.</p></div><div className={styles.serviceList}>{o.services.map((s,i)=><div className={styles.service} key={s.name}><span aria-hidden="true">{['I','II','III'][i]}</span><div><h3 data-qs-reveal="editorial">{s.name}</h3><p>{s.description}</p></div></div>)}</div></section>
   <div className={styles.end}><Link href="/barbers" className={styles.back}>Meet the other barbers</Link><a className={styles.endBook} href={booking} target="_blank" rel="noopener noreferrer">Book with {o.first}</a></div>
  </div>
 </article>;
}

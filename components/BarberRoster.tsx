'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useRef,useState} from 'react';
import {barbers,locations,type Barber} from '@/lib/data';
import {shopExperiences} from '@/lib/location-experience';
import styles from './BarberRoster.module.css';
type Shop='wilmington'|'surf-city';
const portraits:Partial<Record<string,string>>={kiersten:'/images/queen-street/barbers/kiersten.webp',hanc:'/images/queen-street/barbers/hanc.webp','andrew-dunton':'/images/queen-street/barbers/andrew-dunton.webp','devin-kent':'/images/queen-street/barbers/devin-kent.webp','hal-g':'/images/queen-street/barbers/hal-g.webp','hayden-mingus':'/images/queen-street/barbers/hayden-mingus.webp','seth-braden':'/images/queen-street/barbers/seth-braden.webp','ben-jones':'/images/queen-street/barbers/ben-jones.webp','madisyn-barnett':'/images/queen-street/barbers/madisyn-barnett.webp','greg-gilmer':'/images/queen-street/barbers/greg-gilmer.webp','oliver':'/images/queen-street/barbers/oliver.webp','allan-willis':'/images/queen-street/barbers/allan-willis.webp','buddah':'/images/queen-street/barbers/buddah.webp','devin-patane':'/images/queen-street/barbers/devin-patane.webp'};
type RosterEntry=Barber & {noProfile?:boolean};
function BarberPlate({barber}:{barber:RosterEntry}){
 const portrait=portraits[barber.slug];
 return <article className={styles.plate} data-qs-reveal="barber">
  {barber.noProfile?<div className={styles.portraitLink} aria-hidden="true"><div className={styles.portrait}/><div className={styles.printEdge}><i/><i/><i/></div></div>:<Link href={'/barbers/'+barber.slug} className={styles.portraitLink} aria-label={'View '+barber.name+' profile'}>
   <div className={styles.portrait} data-qs-portrait="">{portrait&&<Image src={portrait} alt={barber.name} fill sizes="(max-width: 760px) 46vw, 23vw"/>}</div>
   <div className={styles.printEdge} aria-hidden="true"><i/><i/><i/></div>
  </Link>}
  <div className={styles.nameplate}><h3 data-qs-print-name="">{barber.noProfile?barber.name:<Link href={'/barbers/'+barber.slug}>{barber.name}</Link>}</h3>{barber.role&&<span className={styles.ownerLabel}>{barber.role}</span>}{barber.specialty!=='Owner and barber'&&<p>{barber.specialty}</p>}<a className={styles.book} href={barber.booking} target="_blank" rel="noopener noreferrer" aria-label={(barber.slug==='allan-willis'?'Choose ':'Book with ')+barber.name}>{barber.slug==='allan-willis'?'Choose Allan':'Book with '+barber.name.split(' ')[0]}</a></div>
 </article>
}
function ShopRoster({slug,active,standalone,locationOnly=false}:{slug:Shop;active:boolean;standalone:boolean;locationOnly?:boolean}){
 const rail=useRef<HTMLDivElement>(null);
 const shop=locations.find(l=>l.slug===slug)!;
 const team:RosterEntry[]=barbers.filter(b=>b.location===slug).sort((a,b)=>Number(b.role==='Owner')-Number(a.role==='Owner'));
 if(locationOnly)for(const b of shopExperiences[slug].additional){if(!team.some(person=>person.name===b.name))team.push({...b,slug:b.name.toLowerCase().replace(/\s+/g,'-'),location:slug,noProfile:true});}
 function advance(direction:number){const el=rail.current;if(el)el.scrollBy({left:direction*el.clientWidth*.92,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <section id={'roster-'+slug} className={styles.shop+' '+(slug==='surf-city'?styles.coast:styles.city)} data-active={active} aria-labelledby={'roster-title-'+slug}>
  <header className={styles.shopHead}><div><span className={styles.edition}>{slug==='wilmington'?'The original shop / 2019':'The coastal shop / 2024'}</span><h2 data-qs-reveal="editorial" id={'roster-title-'+slug}>{shop.name}</h2></div><span className={styles.count}>{team.length} barbers</span></header>
  {!standalone&&<div className={styles.controls}><span>Browse the barbers</span><div><button type="button" onClick={()=>advance(-1)} aria-label={'Scroll '+shop.name+' barbers left'}>Back</button><button type="button" onClick={()=>advance(1)} aria-label={'Scroll '+shop.name+' barbers right'}>More</button></div></div>}
  <div className={standalone?styles.fullRoster:styles.rail} ref={rail}>{team.map(b=><BarberPlate key={b.slug} barber={b}/>)}</div>
  {!locationOnly&&<Link href={'/locations/'+slug} className={styles.shopLink}>Visit {shop.name}</Link>}
 </section>
}
export default function BarberRoster({standalone=false}:{standalone?:boolean}){
 const [active,setActive]=useState<Shop>('wilmington');
 const Heading=standalone?'h1':'h2';
 return <section className={styles.section} aria-labelledby="barber-roster-heading">
  <header className={styles.header}><div className={styles.topline}><span>Queen Street / The barbers</span><span>North Carolina</span></div><div className={styles.heading}><Heading data-qs-reveal="editorial" id="barber-roster-heading">MEET THE <em>barbers.</em></Heading><p>Choose your shop and book with the barber you prefer.</p></div></header>
  <div className={styles.switcher} role="group" aria-label="Choose a barbershop">{locations.map(l=><button key={l.slug} type="button" aria-pressed={active===l.slug} aria-controls={'roster-'+l.slug} onClick={()=>setActive(l.slug as Shop)}>{l.name}</button>)}</div>
  <div className={styles.spread}><ShopRoster slug="wilmington" active={active==='wilmington'} standalone={standalone}/><ShopRoster slug="surf-city" active={active==='surf-city'} standalone={standalone}/></div>
  {!standalone&&<div className={styles.end}><Link href="/barbers">View all barbers</Link></div>}
 </section>
}

export function LocationBarberRoster({slug}:{slug:Shop}){
 return <section className={styles.section+' '+styles.locationRoster} aria-labelledby="location-barbers-heading">
  <header className={styles.header}><div className={styles.topline}><span>Queen Street / The barbers</span><span>North Carolina</span></div><div className={styles.heading}><h2 data-qs-reveal="editorial" id="location-barbers-heading">MEET THE <em>barbers.</em></h2></div></header>
  <div className={styles.locationSpread}><ShopRoster slug={slug} active standalone={false} locationOnly/></div>
 </section>
}

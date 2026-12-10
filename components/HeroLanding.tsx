'use client';
import {useEffect,useRef,useState} from 'react';
import styles from './HomeHero.module.css';

export default function HeroLanding(){
  const region=useRef<HTMLDivElement>(null);
  const [landed,setLanded]=useState(false);
  useEffect(()=>{
    const node=region.current;
    if(!node||!('IntersectionObserver' in window))return;
    const preference=window.matchMedia('(min-width: 721px) and (prefers-reduced-motion: no-preference)');
    if(!preference.matches)return;
    // Only prepare the entrance while below the viewport; avoid hiding already visible copy.
    if(node.getBoundingClientRect().top<window.innerHeight){setLanded(true);return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){setLanded(true);observer.disconnect();}
    },{threshold:.12});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  return <div ref={region} className={styles.brandNote+' '+styles.landing} data-landed={landed?'true':undefined}>
    <div className={styles.landingKicker}><span>Traditional barbering</span><span aria-hidden="true" className={styles.landingDiamond}/><span>Independent shop</span></div>
    <p className={styles.landingTitle}>A haircut and a hot towel.</p>
    <span className={styles.landingPlace}>Wilmington &amp; Surf City, NC</span>
  </div>;
}

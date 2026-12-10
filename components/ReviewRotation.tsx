'use client';
import {useEffect,useRef,useState} from 'react';
import {customerNotes,reviewSources} from '@/lib/service-editorial';
import styles from './ServiceEditorial.module.css';

const HOLD_MS=5000;
type Shop=keyof typeof reviewSources;

export function ShopReview({shop}:{shop:Shop}){
 const source=reviewSources[shop];
 const notes=customerNotes.filter(note=>note.shop===source.name);
 const [index,setIndex]=useState(0);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [visible,setVisible]=useState(true);
 const [inView,setInView]=useState(false);
 const card=useRef<HTMLElement>(null);
 useEffect(()=>{
  const node=card.current;if(!node)return;
  if(!('IntersectionObserver' in window)){setInView(true);return;}
  const observer=new IntersectionObserver(entries=>setInView(entries.some(e=>e.isIntersecting)),{threshold:.1});
  observer.observe(node);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setReduced(media.matches);
  const syncVisibility=()=>setVisible(!document.hidden);
  sync();syncVisibility();
  media.addEventListener('change',sync);
  document.addEventListener('visibilitychange',syncVisibility);
  return()=>{media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',syncVisibility)};
 },[]);
 const autoplay=notes.length>1&&!hovered&&!focused&&!reduced&&visible&&inView;
 useEffect(()=>{
  if(!autoplay)return;
  const timer=window.setTimeout(()=>setIndex(i=>(i+1)%notes.length),HOLD_MS);
  return()=>window.clearTimeout(timer);
 },[autoplay,index,notes.length]);
 if(!notes.length)return null;
 return <article ref={card} className={styles.review+' '+styles.rotatingCard} data-shop={shop}
  onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
  onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
  <header className={styles.rotationHeader}>
   <h3 data-qs-reveal="editorial">{source.name}</h3>
   <a href={source.google} target="_blank" rel="noopener noreferrer" aria-label={source.name+' Google rating '+source.rating+' out of five; view listing'}><strong>{source.rating}</strong><span>/ 5</span></a>
  </header>
  <div className={styles.rotationStage} aria-live={autoplay?'off':'polite'}>
   {notes.map((note,i)=>{
    const active=i===index;
    return <div className={styles.rotationSlide} key={note.author+'-'+i} data-active={active} aria-hidden={!active}>
     {note.quote?<blockquote>“{note.text}”</blockquote>:<p className={styles.reviewText}>{note.text}</p>}
     <div className={styles.rotationAttribution}><span>{note.author}</span><a href={note.url} target="_blank" rel="noopener noreferrer" tabIndex={active?0:-1}>{note.source}</a></div>
    </div>
   })}
  </div>
 </article>
}

export default function ReviewRotation(){
 return <>
  <div className={styles.rotationGrid}><ShopReview shop="wilmington"/><ShopReview shop="surf"/></div>
  <p className={styles.ratingSources}>Google rating snapshots, not a live feed. <a href={reviewSources.wilmington.url} target="_blank" rel="noopener noreferrer">Wilmington source</a> · <a href={reviewSources.surf.url} target="_blank" rel="noopener noreferrer">Surf City source</a>.</p>
 </>;
}

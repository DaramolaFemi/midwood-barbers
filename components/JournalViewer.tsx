'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import styles from './JournalViewer.module.css';
const numerals=['I','II','III','IV'];
type Photo={src:string;alt:string;width:number;height:number};
type Chapter={title:string;note:string;photos:Photo[]};
export default function JournalViewer({chapters}:{chapters:Chapter[]}){
 const [chapter,setChapter]=useState(0);
 const [index,setIndex]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const opener=useRef<HTMLElement|null>(null);
 const current=chapters[chapter];
 const photo=current.photos[index]??current.photos[0];
 const count=current.photos.length;
 const step=(delta:number)=>setIndex(i=>(i+delta+count)%count);
 const choose=(next:number)=>{setChapter(next);setIndex(0)};
 const open=(i:number)=>{opener.current=document.activeElement as HTMLElement;setIndex(i);dialog.current?.showModal();dialog.current?.querySelector<HTMLButtonElement>('.journal-lightbox-top button')?.focus({preventScroll:true})};
 const close=()=>dialog.current?.close();
 useEffect(()=>{const el=dialog.current;if(!el)return;const restore=()=>opener.current?.focus({preventScroll:true});el.addEventListener('close',restore);return()=>el.removeEventListener('close',restore)},[]);
 return <section className={styles.journal} id="work" aria-labelledby="journal-title">
  <header className={styles.header}><div className={styles.rail}><span>Queen Street / The work</span><span>Wilmington &amp; Surf City</span></div><div className={styles.title}><h2 data-qs-reveal="editorial" id="journal-title">FROM THE <em>shop floor.</em></h2><p data-qs-reveal="editorial">Haircuts, the people behind them, and the details that make our shops ours.</p></div></header>
  <div className={styles.layout}>
   <div className={styles.index}><span data-qs-reveal="editorial" className={styles.indexTitle}>The archive</span><div className={styles.chapters} role="group" aria-label="Gallery chapters">{chapters.map((ch,i)=><button key={ch.title} type="button" aria-pressed={chapter===i} onClick={()=>choose(i)}><span>{numerals[i]}</span><strong>{ch.title}</strong></button>)}</div><p className={styles.note}>{current.note}</p><span className={styles.edition}>{numerals[chapter]} / {count} images</span></div>
   <div className={styles.sheet} data-count={count} key={chapter}>
    {current.photos.map((p,i)=><button data-qs-reveal="gallery" key={p.src} type="button" className={styles.frame} onClick={()=>open(i)} aria-label={'Enlarge: '+p.alt}><Image quality={88} src={p.src} alt={p.alt} fill sizes={i===0||(count===10&&i===5)?"(max-width: 760px) 90vw, 48vw":"(max-width: 760px) 45vw, 24vw"}/><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span></button>)}
   </div>
  </div>
  <div className={styles.footerLine}><span>{current.title} / {count} images</span><span>Select an image to view it in full</span></div>
   <dialog className="journal-lightbox" ref={dialog} aria-label="Gallery photograph" onClick={e=>{if(e.target===e.currentTarget)close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}}}>
    <div className="journal-lightbox-inner"><div className="journal-lightbox-top"><span>{current.title} / {index+1} of {count}</span><button type="button" onClick={close}>Close</button></div><div className="journal-lightbox-photo"><Image unoptimized src={photo.src} alt={photo.alt} fill sizes="90vw"/></div><div className="journal-lightbox-bottom"><button type="button" onClick={()=>step(-1)}>Previous</button><p>{photo.alt}</p><button type="button" onClick={()=>step(1)}>Next</button></div></div>
   </dialog>
 </section>
}

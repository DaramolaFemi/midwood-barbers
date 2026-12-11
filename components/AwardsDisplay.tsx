'use client';
import {useEffect,useRef,useState} from 'react';

const awards=[
 {title:'GOLD WINNER',source:'Charlotte’s Best',detail:'2024 · 2025 · 2026',note:'The Charlotte Observer'},
 {title:'FIRST PLACE',source:'Best in the Nest',detail:'Five years',note:'Local recognition'},
 {title:'LOCAL RECOGNITION',source:'Midwood Barbers',detail:'Charlotte, NC',note:'The Plaza'},
] as const;

export default function AwardsDisplay(){
 const section=useRef<HTMLElement>(null);
 const [index,setIndex]=useState(0);
 const [paused,setPaused]=useState(false);
 const [visible,setVisible]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [hovered,setHovered]=useState(false);
 const [pageVisible,setPageVisible]=useState(true);
 useEffect(()=>{
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const motion=()=>setReduced(mq.matches);
  const visibility=()=>setPageVisible(!document.hidden);
  motion();visibility();
  mq.addEventListener?.('change',motion);
  document.addEventListener('visibilitychange',visibility);
  const node=section.current;
  const io=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
  if(io&&node)io.observe(node);else setVisible(true);
  return()=>{io?.disconnect();mq.removeEventListener?.('change',motion);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 useEffect(()=>{
  if(!visible||paused||reduced||hovered||!pageVisible)return;
  const timer=window.setInterval(()=>setIndex(n=>(n+1)%awards.length),7200);
  return()=>window.clearInterval(timer);
 },[visible,paused,reduced,hovered,pageVisible]);
 const award=awards[index];
 return <section className="mw-awards-display" ref={section} aria-label="Awards and recognition" data-mw-zone="">
  <ul className="mw-display-sr">{awards.map(a=><li key={a.title}>{a.title}. {a.source}. {a.detail}. {a.note}.</li>)}</ul>
  <button type="button" className="mw-display-glass" aria-label={paused?'Resume award display':'Pause award display'} aria-pressed={paused} onClick={()=>setPaused(v=>!v)} onMouseEnter={()=>{if(window.matchMedia('(hover:hover) and (pointer:fine)').matches)setHovered(true)}} onMouseLeave={()=>setHovered(false)}>
   <span className="mw-display-face" aria-hidden="true">
    <span className="mw-display-slide" key={index}>
     <span className="mw-display-source">{award.source}<span>{award.note}</span></span>
     <span className={'mw-display-headline'+(index===2?' mw-display-long':'')}>{award.title}</span>
     <span className="mw-display-detail">{award.detail}</span>
    </span>
   </span>
   <span className="mw-display-reflection" aria-hidden="true"/>
  </button>
  <div className="mw-display-still" aria-hidden="true">{awards.map(a=><div key={a.title}><strong>{a.title}</strong><span>{a.source} · {a.detail}</span></div>)}</div>
 </section>;
}

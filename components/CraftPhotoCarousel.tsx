'use client';
import {useEffect,useRef,useState} from 'react';

const photos=[
 {src:'/images/midwood/editorial/mens-haircut.webp',alt:'Midwood barber using clippers to cut a client’s hair',position:'50% 0%',width:1248,height:1213},
 {src:'/images/midwood/editorial/gallery-03.webp',alt:'A Midwood barber carefully cutting a client’s hair in a colorful cape',position:'50% 23%',width:1269,height:1240},
 {src:'/images/midwood/editorial/gallery-08.webp',alt:'A Midwood barber wearing a pink cap using clippers to refine a client’s haircut',position:'50% 17%',width:793,height:1280},
] as const;

export function CraftPole(){
 return <span className="mw-craft-pole" aria-hidden="true"><span className="mw-craft-pole-mount"/><span className="mw-craft-pole-cap"/><span className="mw-craft-pole-tube"><i className="mw-craft-pole-stripes"/></span><span className="mw-craft-pole-foot"/></span>;
}

export default function CraftPhotoCarousel({selected}:{selected:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const ready=useRef(new Set<number>());
 const [active,setActive]=useState(0);
 const [visible,setVisible]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [paused,setPaused]=useState(false);
 const [pageVisible,setPageVisible]=useState(true);
 useEffect(()=>{
  const el=root.current;
  if(!el)return;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setReduced(mq.matches);
  sync();mq.addEventListener('change',sync);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
  observer.observe(el);
  const onVisibility=()=>setPageVisible(!document.hidden);
  onVisibility();document.addEventListener('visibilitychange',onVisibility);
  return()=>{observer.disconnect();mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',onVisibility)};
 },[]);
 useEffect(()=>{
  if(!selected||!visible||reduced||paused||!pageVisible)return;
  const timer=window.setInterval(()=>{
   if(document.hidden||document.documentElement.hasAttribute('data-mw-route'))return;
   setActive(current=>{
    for(let i=1;i<photos.length;i++){
     const next=(current+i)%photos.length;
     if(ready.current.has(next))return next;
    }
    return current;
   });
  },5000);
  return()=>window.clearInterval(timer);
 },[selected,visible,reduced,paused,pageVisible]);
 return <div ref={root} className="mw-craft-carousel" data-running={selected&&visible&&!reduced&&!paused&&pageVisible?'true':'false'} aria-label="Photographs of haircuts at Midwood">
  {photos.map((photo,index)=><img key={photo.src} className="mw-craft-slide" data-current={index===active?'true':'false'} data-base={index===0?'true':'false'} src={photo.src} width={photo.width} height={photo.height} alt={index===active?photo.alt:''} aria-hidden={index!==active} style={{objectPosition:photo.position}} loading="lazy" decoding="async" onLoad={()=>{ready.current.add(index)}} onError={()=>{ready.current.delete(index)}}/>)}
  {!reduced&&<button type="button" className="mw-craft-motion-toggle" aria-label={paused?'Play haircut photographs':'Pause haircut photographs'} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}><span aria-hidden="true">{paused?'▶':'Ⅱ'}</span></button>}
 </div>;
}

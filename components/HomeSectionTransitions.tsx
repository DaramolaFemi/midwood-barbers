'use client';
import {useEffect} from 'react';

type Tone='about'|'craft'|'barbers'|'reviews'|'gallery'|'visit';
type Variant='curve'|'tilt';

const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>n*n*(3-2*n);

/* The shape occupies its own narrow band. Only the decorative path changes,
   never the section contents, dimensions, scroll position or hit targets. */
function edgePath(variant:Variant,progress:number){
 const p=ease(clamp(progress));
 if(variant==='tilt'){
  const left=76-56*p,right=100-78*p;
  // A restrained diagonal with a barely rounded shoulder.
  return `M 0 ${left.toFixed(2)} Q 600 ${((left+right)/2-5*p).toFixed(2)} 1200 ${right.toFixed(2)} V 102 H 0 Z`;
 }
 const ends=92-56*p,crest=92-92*p;
 return `M 0 ${ends.toFixed(2)} C 205 ${ends.toFixed(2)} 390 ${crest.toFixed(2)} 600 ${crest.toFixed(2)} S 995 ${ends.toFixed(2)} 1200 ${ends.toFixed(2)} V 102 H 0 Z`;
}

export function SectionSeam({variant,from,to}:{variant:Variant;from:Tone;to:Tone}){
 return <div className="mw-section-seam" data-mw-seam={variant} data-from={from} data-to={to} aria-hidden="true"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" focusable="false"><path d={edgePath(variant,1)}/></svg></div>;
}

export default function HomeSectionTransitions(){
 useEffect(()=>{
  const home=document.querySelector('.mw-home');
  if(!home)return;
  const seams=Array.from(home.querySelectorAll<HTMLElement>('[data-mw-seam]')).map(node=>({node,path:node.querySelector('path'),variant:node.dataset.mwSeam==='tilt'?'tilt' as const:'curve' as const,last:-1}));
  if(!seams.length)return;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0;
  let disposed=false;
  function draw(){
   raf=0;
   if(disposed)return;
   const vh=window.innerHeight||document.documentElement.clientHeight;
   const staticMode=mq.matches||document.hidden||document.documentElement.hasAttribute('data-mw-route')||document.documentElement.hasAttribute('data-mw-restoring')||document.documentElement.hasAttribute('data-mw-intro');
   // Read all positions before writing any SVG attributes.
   const states=seams.map(({node})=>{
    const r=node.getBoundingClientRect();
    return staticMode?1:clamp((vh-r.top)/(vh*.48));
   });
   seams.forEach((seam,i)=>{
    const p=states[i];
    if(Math.abs(p-seam.last)<.003)return;
    seam.path?.setAttribute('d',edgePath(seam.variant,p));
    seam.last=p;
   });
  }
  function queue(){if(!raf&&!disposed)raf=window.requestAnimationFrame(draw);}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  document.addEventListener('visibilitychange',queue);
  if(mq.addEventListener)mq.addEventListener('change',queue);else mq.addListener(queue);
  const routeObserver=new MutationObserver(queue);
  routeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-mw-route','data-mw-restoring','data-mw-intro']});
  queue();
  return()=>{
   disposed=true;if(raf)window.cancelAnimationFrame(raf);
   window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);
   document.removeEventListener('visibilitychange',queue);routeObserver.disconnect();
   if(mq.removeEventListener)mq.removeEventListener('change',queue);else mq.removeListener(queue);
   seams.forEach(({path,variant})=>path?.setAttribute('d',edgePath(variant,1)));
  };
 },[]);
 return null;
}

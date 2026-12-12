'use client';
import {useEffect,type ReactNode} from 'react';

type Tone='about'|'craft'|'barbers'|'reviews'|'gallery'|'visit';
type Variant='curve'|'tilt';
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>n*n*(3-2*n);

// At entry the whole paper surface rises with a deep curved leading edge.
// As it settles the curve softens; it never clips the actual content.
function edgePath(variant:Variant,p:number){
 const q=ease(clamp(p));
 if(variant==='tilt')return 'M0 0 H1200 V102 H0 Z';
 const edge=94-69*q,crest=8-8*q;
 return `M0 ${edge.toFixed(2)} C240 ${edge.toFixed(2)} 350 ${crest.toFixed(2)} 600 ${crest.toFixed(2)} S960 ${edge.toFixed(2)} 1200 ${edge.toFixed(2)} V102 H0 Z`;
}
export function SectionEntrance({variant,from,to,children}:{variant:Variant;from:Tone;to:Tone;children:ReactNode}){
 return <div className="mw-section-entrance" data-entrance={variant} data-from={from} data-to={to}>
  <div className="mw-entrance-panel">
   <div className="mw-entrance-edge" aria-hidden="true"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" focusable="false"><path d={edgePath(variant,1)}/></svg></div>
   {children}
  </div>
 </div>;
}
export default function HomeSectionTransitions(){
 useEffect(()=>{
  const home=document.querySelector('.mw-home');
  if(!home)return;
  const entries=Array.from(home.querySelectorAll<HTMLElement>('[data-entrance]')).map(node=>({node,panel:node.querySelector<HTMLElement>('.mw-entrance-panel'),path:node.querySelector<SVGPathElement>('.mw-entrance-edge path'),variant:node.dataset.entrance==='tilt'?'tilt' as const:'curve' as const,last:-1,lastMobile:false}));
  if(!entries.length)return;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=window.matchMedia('(max-width:760px)');
  let raf=0,disposed=false;
  // Deep links must land on a stable section, not on a transformed heading.
  let anchor=window.location.hash;
  function onHash(){anchor=window.location.hash;queue()}
  function releaseAnchor(){if(anchor){anchor='';queue()}}
  function draw(){
   raf=0;if(disposed)return;
   const vh=window.innerHeight||document.documentElement.clientHeight;
   const mobile=narrow.matches;
   const root=document.documentElement;
   const suspended=mq.matches||document.hidden||root.hasAttribute('data-mw-route')||root.hasAttribute('data-mw-restoring')||root.hasAttribute('data-mw-intro');
   const focus=document.activeElement;
   const states=entries.map(({node})=>{
    const r=node.getBoundingClientRect();
    const target=node.querySelector<HTMLElement>('section[id]');
    if(suspended||(focus instanceof HTMLElement&&node.contains(focus))||(anchor&&target&&anchor==='#'+target.id))return 1;
    // Complete the transition before the section's first controls reach mid-screen.
    // Use the stationary wrapper to measure, avoiding transform feedback.
    return clamp((vh*.96-r.top)/(vh*.67));
   });
   entries.forEach((entry,i)=>{
    const p=states[i];
    if(Math.abs(p-entry.last)<.002&&entry.lastMobile===mobile)return;
    entry.last=p;entry.lastMobile=mobile;
    entry.path?.setAttribute('d',edgePath(entry.variant,p));
    if(!entry.panel)return;
    if(p>=1){entry.panel.style.removeProperty('--mw-entry-lift');entry.panel.style.removeProperty('--mw-entry-angle');entry.panel.removeAttribute('data-entrance-moving');return;}
    const remaining=1-ease(p);
    const lift=(mobile?Math.min(vh*.125,94):Math.min(vh*.18,155))*remaining;
    const angle=entry.variant==='tilt'?(mobile?5:3.2)*remaining:0;
    entry.panel.style.setProperty('--mw-entry-lift',lift.toFixed(2)+'px');
    entry.panel.style.setProperty('--mw-entry-angle',angle.toFixed(3)+'deg');
    entry.panel.setAttribute('data-entrance-moving','');
   });
  }
  function queue(){if(!raf&&!disposed)raf=window.requestAnimationFrame(draw)}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  window.addEventListener('hashchange',onHash);
  window.addEventListener('wheel',releaseAnchor,{passive:true});
  window.addEventListener('touchstart',releaseAnchor,{passive:true});
  document.addEventListener('focusin',queue);document.addEventListener('focusout',queue);
  document.addEventListener('visibilitychange',queue);
  mq.addEventListener('change',queue);narrow.addEventListener('change',queue);
  const routes=new MutationObserver(queue);routes.observe(document.documentElement,{attributes:true,attributeFilter:['data-mw-route','data-mw-restoring','data-mw-intro']});
  const sizes=typeof ResizeObserver!=='undefined'?new ResizeObserver(queue):null;entries.forEach(({node})=>sizes?.observe(node));
  queue();
  return()=>{
   disposed=true;if(raf)window.cancelAnimationFrame(raf);
   window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);window.removeEventListener('hashchange',onHash);window.removeEventListener('wheel',releaseAnchor);window.removeEventListener('touchstart',releaseAnchor);
   document.removeEventListener('focusin',queue);document.removeEventListener('focusout',queue);document.removeEventListener('visibilitychange',queue);
   mq.removeEventListener('change',queue);narrow.removeEventListener('change',queue);routes.disconnect();sizes?.disconnect();
   entries.forEach(({panel,path,variant})=>{panel?.style.removeProperty('--mw-entry-lift');panel?.style.removeProperty('--mw-entry-angle');panel?.removeAttribute('data-entrance-moving');path?.setAttribute('d',edgePath(variant,1))});
  };
 },[]);
 return null;
}

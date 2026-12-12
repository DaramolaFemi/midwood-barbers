'use client';
import {useEffect,useLayoutEffect,useRef} from 'react';
import {usePathname,useRouter} from 'next/navigation';

const frame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
type Pending={pathname:string;resolve:()=>void};

export default function RouteTransition(){
 const router=useRouter(),pathname=usePathname();
 const routerRef=useRef(router),current=useRef(pathname),pending=useRef<Pending|null>(null);
 const curtain=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{routerRef.current=router;},[router]);
 useLayoutEffect(()=>{
  current.current=pathname;
  if(pending.current?.pathname===pathname){const job=pending.current;pending.current=null;job.resolve();}
 },[pathname]);
 useEffect(()=>{
  const root=document.documentElement;
  let serial=0,busy=false,disposed=false;
  let cancelPhase:(()=>void)|undefined;
  const reset=()=>{
   serial++;cancelPhase?.();cancelPhase=undefined;
   pending.current?.resolve();pending.current=null;busy=false;
   root.removeAttribute('data-mw-route');
  };
  const valid=(token:number)=>!disposed&&token===serial;
  function phase(name:'cover'|'reveal',ms:number){
   return new Promise<void>(resolve=>{
    const el=curtain.current;
    let timer:number|undefined;
    const finish=()=>{el?.removeEventListener('animationend',end);window.clearTimeout(timer);cancelPhase=undefined;resolve();};
    const end=(e:AnimationEvent)=>{if(e.target===el&&e.animationName==='mw-route-'+name)finish();};
    cancelPhase=finish;el?.addEventListener('animationend',end);
    root.setAttribute('data-mw-route',name);
    timer=window.setTimeout(finish,ms+100);
   });
  }
  function eligible(href:string){
   try{const url=new URL(href,location.href);return url.origin===location.origin&&url.pathname!==current.current&&/^https?:$/.test(url.protocol);}
   catch{return false;}
  }
  async function navigate(href:string){
   if(!eligible(href)||busy)return;
   const url=new URL(href,location.href),token=++serial;
   busy=true;root.setAttribute('data-mw-navigated','');
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(reduced){window.dispatchEvent(new Event('mw:route-start'));routerRef.current.push(href);busy=false;return;}
   root.setAttribute('data-mw-route','prepare');
   window.dispatchEvent(new Event('mw:route-start'));
   try{
    await frame();await frame();
    if(!valid(token))return;
    await phase('cover',360);
    if(!valid(token))return;
    root.setAttribute('data-mw-route','covered');
    await frame();
    if(!valid(token))return;
    let timeout:number|undefined;
    const committed=new Promise<void>(resolve=>{pending.current={pathname:url.pathname,resolve};});
    routerRef.current.push(href,{scroll:true});
    await Promise.race([committed,new Promise<void>(resolve=>{timeout=window.setTimeout(resolve,5000);})]);
    window.clearTimeout(timeout);
    if(!valid(token))return;
    if(current.current===url.pathname&&!url.hash)window.scrollTo({top:0,left:0,behavior:'instant'});
    await frame();await frame();
    if(!valid(token))return;
    await phase('reveal',820);
   }finally{if(valid(token))reset();}
  }
  function click(event:MouseEvent){
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const anchor=event.target instanceof Element?event.target.closest<HTMLAnchorElement>('a[href]'):null;
   if(!anchor||anchor.classList.contains('mw-bounce')||anchor.hasAttribute('download')||(anchor.target&&anchor.target!=='_self')||!eligible(anchor.href))return;
   event.preventDefault();event.stopPropagation();void navigate(anchor.getAttribute('href')||anchor.href);
  }
  function requested(event:Event){
   const e=event as CustomEvent<string>;
   if(typeof e.detail!=='string'||!eligible(e.detail))return;
   e.preventDefault();void navigate(e.detail);
  }
  document.addEventListener('click',click,true);
  window.addEventListener('mw:navigate',requested);
  window.addEventListener('popstate',reset);
  window.addEventListener('pagehide',reset);
  return()=>{disposed=true;reset();document.removeEventListener('click',click,true);window.removeEventListener('mw:navigate',requested);window.removeEventListener('popstate',reset);window.removeEventListener('pagehide',reset);};
 },[]);
 return <div ref={curtain} className="mw-route-curtain" aria-hidden="true"/>;
}

'use client';
import {useEffect,useLayoutEffect,useRef} from 'react';
import {usePathname,useRouter} from 'next/navigation';

type NativeTransition={finished:Promise<void>;ready:Promise<void>;updateCallbackDone:Promise<void>;skipTransition:()=>void};
type TransitionDocument=Document&{startViewTransition?:(callback:()=>Promise<void>)=>NativeTransition};
type Pending={href:string;pathname:string;resolve:()=>void};

const settleFrame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
const delay=(ms:number)=>new Promise<void>(resolve=>window.setTimeout(resolve,ms));

export default function RouteTransition(){
 const router=useRouter(),pathname=usePathname();
 const current=useRef(pathname),pending=useRef<Pending|null>(null),busy=useRef(false);
 useLayoutEffect(()=>{
  current.current=pathname;
  const job=pending.current;
  if(job&&pathname===job.pathname){pending.current=null;job.resolve();}
 },[pathname]);
 useEffect(()=>{
  const root=document.documentElement;
  let disposed=false;
  let native:NativeTransition|undefined;
  const clean=()=>{root.removeAttribute('data-mw-route');busy.current=false;pending.current=null;};
  async function navigate(href:string){
   const url=new URL(href,window.location.href);
   if(url.origin!==location.origin||url.pathname===current.current)return false;
   if(busy.current)return true;
   busy.current=true;
   root.setAttribute('data-mw-navigated','');
   window.dispatchEvent(new Event('mw:route-start'));
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    router.push(href);clean();return true;
   }
   root.setAttribute('data-mw-route','preparing');
   let pushed=false;
   const update=async()=>{
    if(disposed||pushed)return;
    pushed=true;
    const commit=new Promise<void>(resolve=>{pending.current={href,pathname:url.pathname,resolve};});
    router.push(href,{scroll:true});
    await Promise.race([commit,delay(2800)]);
    if(disposed)return;
    // Capture the destination only after its committed DOM and scroll have settled.
    await settleFrame();
    if(current.current===url.pathname&&!url.hash)window.scrollTo({top:0,left:0,behavior:'instant'});
    await settleFrame();
   };
   try{
    const doc=document as TransitionDocument;
    if(typeof doc.startViewTransition==='function'){
     root.setAttribute('data-mw-route','native');
     native=doc.startViewTransition(update);
     native.ready.catch(()=>{});
     native.updateCallbackDone.catch(()=>{});
     await native.finished.catch(()=>{});
     if(!pushed&&!disposed)await update();
    }else{
     // Older browsers: a short diagonal brand-colored curtain covers and uncovers the route.
     root.setAttribute('data-mw-route','cover');
     await delay(290);
     if(disposed)return;
     root.setAttribute('data-mw-route','covered');
     await update();
     if(disposed)return;
     root.setAttribute('data-mw-route','reveal');
     await delay(470);
    }
   }catch{
    if(!disposed&&!pushed)router.push(href);
   }finally{
    if(!disposed)clean();
    native=undefined;
   }
   return true;
  }
  function eligible(href:string){
   try{
    const url=new URL(href,location.href);
    return url.origin===location.origin&&url.pathname!==current.current&&/^https?:$/.test(url.protocol);
   }catch{return false;}
  }
  function click(event:MouseEvent){
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const anchor=event.target instanceof Element?event.target.closest<HTMLAnchorElement>('a[href]'):null;
   if(!anchor||anchor.classList.contains('mw-bounce')||anchor.hasAttribute('download')||(anchor.target&&anchor.target!=='_self')||!eligible(anchor.href))return;
   event.preventDefault();
   // Do not let the underlying Next Link or the menu closing animation navigate a second time.
   event.stopPropagation();
   void navigate(anchor.getAttribute('href')||anchor.href);
  }
  function requested(event:Event){
   const e=event as CustomEvent<string>;
   if(typeof e.detail!=='string'||!eligible(e.detail))return;
   e.preventDefault();void navigate(e.detail);
  }
  function pop(){native?.skipTransition();pending.current?.resolve();clean();}
  document.addEventListener('click',click,true);
  window.addEventListener('mw:navigate',requested);
  window.addEventListener('popstate',pop);
  return()=>{
   disposed=true;native?.skipTransition();pending.current?.resolve();clean();
   document.removeEventListener('click',click,true);
   window.removeEventListener('mw:navigate',requested);
   window.removeEventListener('popstate',pop);
  };
 },[router]);
 return <div className="mw-route-curtain" aria-hidden="true"/>;
}

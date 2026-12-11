'use client';
import {useEffect} from 'react';

export default function MidwoodIntro(){
 useEffect(()=>{
  const root=document.documentElement;
  if(root.getAttribute('data-mw-intro')!=='playing')return;
  let disposed=false, leaving=false;
  let exitTimer:number|undefined;
  const close=()=>{
   if(disposed||leaving||!root.hasAttribute('data-mw-intro'))return;
   leaving=true;
   root.setAttribute('data-mw-intro','leaving');
   exitTimer=window.setTimeout(()=>root.removeAttribute('data-mw-intro'),360);
  };
  const skip=(event:KeyboardEvent)=>{if(event.key==='Escape'||event.key==='Tab'){root.removeAttribute('data-mw-intro');leaving=true;}};
  const onPageHide=()=>root.removeAttribute('data-mw-intro');
  const onMotionChange=(event:MediaQueryListEvent)=>{if(event.matches)root.removeAttribute('data-mw-intro');};
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  window.addEventListener('keydown',skip);
  window.addEventListener('pagehide',onPageHide);
  preference.addEventListener?.('change',onMotionChange);
  const min=window.setTimeout(()=>{const hero=document.querySelector<HTMLImageElement>('.mw-hero-media img');const image=hero?.decode?hero.decode().catch(()=>{}):Promise.resolve();const fonts=document.fonts?.ready??Promise.resolve();Promise.allSettled([image,fonts]).then(()=>{if(!disposed)close();});},760);
  const max=window.setTimeout(close,1350);
  return()=>{disposed=true;clearTimeout(min);clearTimeout(max);if(exitTimer!==undefined)clearTimeout(exitTimer);window.removeEventListener('keydown',skip);window.removeEventListener('pagehide',onPageHide);preference.removeEventListener?.('change',onMotionChange);};
 },[]);
 return <div className="mw-intro" aria-hidden="true">
  <div className="mw-intro-scene">
   <div className="mw-intro-wordmark">
    <span className="mw-intro-main">MI<span className="mw-intro-red">D</span>WOOD</span>
    <span className="mw-intro-sub">BARBERS</span>
   </div>
  </div>
 </div>;
}

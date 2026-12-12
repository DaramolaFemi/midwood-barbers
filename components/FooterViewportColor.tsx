'use client';
import {useEffect} from 'react';

export default function FooterViewportColor(){
 useEffect(()=>{
  const root=document.documentElement;
  const footer=document.querySelector<HTMLElement>('body > footer.mw-signoff');
  if(!footer)return;
  const mobile=window.matchMedia('(max-width:760px)');
  const viewport=window.visualViewport;
  let raf=0,disposed=false;
  function update(){
   raf=0;if(disposed||!footer)return;
   if(!mobile.matches){root.removeAttribute('data-mw-footer-edge');return}
   const rect=footer.getBoundingClientRect();
   const bottom=viewport?viewport.offsetTop+viewport.height:window.innerHeight;
   // Allow for Safari's expanding toolbar and elastic scrolling. Only use
   // the navy canvas when the end of the footer is approaching the viewport.
   const active=rect.top<bottom&&rect.bottom<=Math.max(bottom,window.innerHeight)+110;
   root.toggleAttribute('data-mw-footer-edge',active);
  }
  function queue(){if(!raf&&!disposed)raf=window.requestAnimationFrame(update)}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  window.addEventListener('pageshow',queue);
  viewport?.addEventListener('resize',queue);
  viewport?.addEventListener('scroll',queue);
  mobile.addEventListener('change',queue);
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(queue):null;
  observer?.observe(footer);
  if(document.body)observer?.observe(document.body);
  update();
  return()=>{
   disposed=true;if(raf)window.cancelAnimationFrame(raf);
   window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);window.removeEventListener('pageshow',queue);
   viewport?.removeEventListener('resize',queue);viewport?.removeEventListener('scroll',queue);
   mobile.removeEventListener('change',queue);observer?.disconnect();root.removeAttribute('data-mw-footer-edge');
  };
 },[]);
 return null;
}

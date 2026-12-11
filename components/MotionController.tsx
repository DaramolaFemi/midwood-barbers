'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function MotionController(){
 const pathname=usePathname();
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const zones=new Set<HTMLElement>(), visible=new Set<HTMLElement>(), pending=new Set<HTMLElement>(), revealed=new Set<HTMLElement>();
  const enabled=()=>!preference.matches&&!document.hidden;
  const update=()=>{
   for(const zone of zones){
    if(!zone.isConnected){zones.delete(zone);visible.delete(zone);continue;}
    const live=visible.has(zone)&&enabled();
    if(zone.hasAttribute('data-mw-live')!==live)zone.toggleAttribute('data-mw-live',live);
   }
  };
  const zoneObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const node=entry.target as HTMLElement;
    if(entry.isIntersecting)visible.add(node);else visible.delete(node);
   }
   update();
  });
  const revealObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const node=entry.target as HTMLElement;
    if(!entry.isIntersecting||entry.intersectionRatio<=0||!enabled()||document.documentElement.hasAttribute('data-mw-restoring'))continue;
    if(!node.isConnected){pending.delete(node);revealObserver.unobserve(node);continue;}
    if(document.documentElement.hasAttribute('data-mw-route'))node.setAttribute('data-mw-route-static','');
    node.setAttribute('data-mw-seen','');revealed.add(node);pending.delete(node);revealObserver.unobserve(node);
   }
  },{threshold:[0,.08],rootMargin:'0px 0px -3% 0px'});
  function register(root:ParentNode){
   const list=(selector:string)=>[
    ...(root instanceof HTMLElement&&root.matches(selector)?[root]:[]),
    ...Array.from(root.querySelectorAll<HTMLElement>(selector))
   ];
   for(const node of list('[data-mw-zone]'))if(!zones.has(node)){zones.add(node);zoneObserver.observe(node);}
   for(const node of list('[data-mw-reveal]'))if(!pending.has(node)&&!revealed.has(node)&&!node.closest('dialog')){pending.add(node);revealObserver.observe(node);}
  }
  const refresh=()=>{
   update();
   if(!enabled()||document.documentElement.hasAttribute('data-mw-restoring'))return;
   for(const node of pending){revealObserver.unobserve(node);if(node.isConnected)revealObserver.observe(node);else pending.delete(node);}
  };
  register(document);
  const domObserver=new MutationObserver(records=>{
   for(const record of records){
    if(record.type==='attributes'){refresh();continue;}
    for(const node of record.addedNodes)if(node instanceof HTMLElement)register(node);
    for(const node of record.removedNodes)if(node instanceof HTMLElement){
     for(const target of pending)if(target===node||node.contains(target)){pending.delete(target);revealObserver.unobserve(target);}
     for(const target of revealed)if(target===node||node.contains(target))revealed.delete(target);
     for(const zone of zones)if(zone===node||node.contains(zone)){zones.delete(zone);visible.delete(zone);zoneObserver.unobserve(zone);}
    }
   }
  });
  domObserver.observe(document.body,{childList:true,subtree:true});
  domObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-mw-restoring','data-mw-route']});
  document.addEventListener('visibilitychange',refresh);
  if(preference.addEventListener)preference.addEventListener('change',refresh);else preference.addListener(refresh);
  return()=>{
   domObserver.disconnect();zoneObserver.disconnect();revealObserver.disconnect();
   document.removeEventListener('visibilitychange',refresh);
   if(preference.removeEventListener)preference.removeEventListener('change',refresh);else preference.removeListener(refresh);
   for(const zone of zones)zone.removeAttribute('data-mw-live');
   for(const node of revealed){node.removeAttribute('data-mw-seen');node.removeAttribute('data-mw-route-static');}
  };
 },[pathname]);
 return null;
}

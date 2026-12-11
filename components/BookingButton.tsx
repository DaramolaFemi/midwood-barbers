'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {requestRoute} from '@/lib/route-transition';
import {useEffect,useRef,useState,type MouseEvent} from 'react';

export default function BookingButton({href,label='Book an appointment',className='',onClick}:{href:string;label?:string;className?:string;onClick?:()=>void}){
 const router=useRouter();
 const touch=useRef(false);
 const pending=useRef<number|undefined>(undefined);
 const [tapping,setTapping]=useState(false);
 useEffect(()=>()=>window.clearTimeout(pending.current),[]);
 function activate(event:MouseEvent<HTMLAnchorElement>){
  const isTouch=touch.current;
  touch.current=false;
  if(event.defaultPrevented)return;
  if(pending.current!==undefined){event.preventDefault();return;}
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey){return;}
  if(!isTouch||event.detail===0||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(href.startsWith('/')&&!href.startsWith('//')&&requestRoute(href)){event.preventDefault();return;}
   onClick?.();return;
  }
  // Keep native external links and modified clicks intact.
  if(!href.startsWith('/')||href.startsWith('//')){onClick?.();return;}
  event.preventDefault();
  setTapping(true);
  pending.current=window.setTimeout(()=>{
   pending.current=undefined;
   setTapping(false);
   if(!requestRoute(href)){onClick?.();router.push(href);}
  },640);
 }
 return <Link href={href} onClick={activate} onPointerDown={event=>{touch.current=event.pointerType==='touch'||event.pointerType==='pen';}} onPointerCancel={()=>{touch.current=false;}} data-mw-tap={tapping?'playing':undefined} className={`mw-bounce ${className}`}>
  <span className="mw-bounce-token" aria-hidden="true"><span className="mw-bounce-dots">{Array.from({length:7},(_,i)=><i key={i}/>)}</span></span>
  <span className="mw-bounce-label">{label}</span>
 </Link>
}

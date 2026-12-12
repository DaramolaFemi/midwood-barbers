'use client';
import {useEffect,useRef,type PointerEvent} from 'react';

type Photo={src:string;alt:string;label:string;fallback:string};
type Props={photos:readonly Photo[];index:number;failed:readonly number[];onFailed:(index:number)=>void;onNavigate:(delta:number)=>void;onDismiss:()=>void};

export default function GalleryPhotoViewer({photos,index,failed,onFailed,onNavigate,onDismiss}:Props){
 const dialog=useRef<HTMLDialogElement>(null);
 const closeButton=useRef<HTMLButtonElement>(null);
 const gesture=useRef<{id:number;x:number;y:number}|null>(null);
 const current=photos[index];
 const fallback=failed.includes(index);
 useEffect(()=>{
  const node=dialog.current;
  if(!node)return;
  const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const root=document.documentElement;
  const previousOverflow=root.style.overflow;
  node.showModal();
  root.style.overflow='hidden';
  closeButton.current?.focus({preventScroll:true});
  return()=>{
   if(node.open)node.close();
   root.style.overflow=previousOverflow;
   if(previous?.isConnected)previous.focus({preventScroll:true});
  };
 },[]);
 // Warm the adjacent images without changing the original image files.
 useEffect(()=>{
  for(const delta of [-1,1]){
   const next=(index+delta+photos.length)%photos.length;
   const image=new Image();
   image.src=failed.includes(next)?photos[next].fallback:photos[next].src;
  }
 },[index,photos,failed]);
 function pointerDown(event:PointerEvent<HTMLDivElement>){
  if(!event.isPrimary||event.button!==0)return;
  gesture.current={id:event.pointerId,x:event.clientX,y:event.clientY};
  event.currentTarget.setPointerCapture(event.pointerId);
 }
 function pointerUp(event:PointerEvent<HTMLDivElement>){
  const start=gesture.current;gesture.current=null;
  if(!start||start.id!==event.pointerId)return;
  if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
  const dx=event.clientX-start.x,dy=event.clientY-start.y;
  if(Math.abs(dx)>=38&&Math.abs(dx)>Math.abs(dy)*1.2)onNavigate(dx<0?1:-1);
 }
 return <dialog ref={dialog} className="mw-photo-viewer" aria-label="Inside Midwood enlarged photographs" onCancel={event=>{event.preventDefault();onDismiss()}} onClick={event=>{if(event.target===event.currentTarget)onDismiss()}} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();onNavigate(event.key==='ArrowLeft'?-1:1)}}}>
  <div className="mw-photo-viewer-inner">
   <header className="mw-photo-viewer-head"><span>INSIDE MIDWOOD / THE PLAZA</span><button ref={closeButton} type="button" className="mw-photo-viewer-close" onClick={onDismiss}>Close <span aria-hidden="true">×</span></button></header>
   <div className="mw-photo-viewer-stage" onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>{gesture.current=null}} onLostPointerCapture={()=>{gesture.current=null}}>
    <img key={index+':'+fallback} src={fallback?current.fallback:current.src} alt={fallback?'Midwood Barbers shop photograph':current.alt} draggable={false} decoding="async" onError={()=>{if(!fallback)onFailed(index)}}/>
   </div>
   <div className="mw-photo-viewer-controls">
    <button type="button" onClick={()=>onNavigate(-1)} aria-label="Previous photograph">Previous</button>
    <div className="mw-photo-viewer-caption" aria-live="polite" aria-atomic="true"><span>{String(index+1).padStart(2,'0')} / {String(photos.length).padStart(2,'0')}</span><strong>{fallback?'Inside the shop':current.label}</strong></div>
    <button type="button" onClick={()=>onNavigate(1)} aria-label="Next photograph">Next <span aria-hidden="true">+</span></button>
   </div>
   <p className="mw-photo-viewer-instruction">Swipe to explore · Use the arrow keys on desktop</p>
  </div>
 </dialog>;
}

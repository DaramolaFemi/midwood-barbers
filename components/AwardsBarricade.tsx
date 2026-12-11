'use client';
import {useState} from 'react';

const signs=[
 {file:'gold-winner',alt:'Gold Winner. Charlotte’s Best, 2024, 2025 and 2026.'},
 {file:'first-place',alt:'First Place. Best in the Nest, five years.'},
 {file:'local-recognition',alt:'Local recognition. Midwood Barbers, Charlotte, NC.'},
] as const;

function SignGroup({duplicate=false}:{duplicate?:boolean}){
 return <div className="mw-billboard-group" aria-hidden={duplicate||undefined}>
  {[0,1,2,3].flatMap(repeat=>signs.map(sign=><figure className={"mw-billboard mw-billboard-repeat-"+repeat} key={repeat+sign.file} aria-hidden={duplicate||repeat>0||undefined}>
   <img src={'/images/midwood/awards/'+sign.file+'.webp'} alt={duplicate||repeat>0?'':sign.alt} width={1152} height={864} decoding="async"/>
  </figure>))}
 </div>;
}

export default function AwardsBarricade(){
 const [paused,setPaused]=useState(false);
 return <section className={'mw-highway'+(paused?' is-paused':'')} aria-label="Awards and recognition" data-mw-zone="">
  <div className="mw-highway-window" tabIndex={0} role="region" aria-label={paused?'Award billboards paused; tap or press Space to resume':'Award billboards; tap or press Space to pause'} onClick={()=>setPaused(v=>!v)} onKeyDown={event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();setPaused(v=>!v);}}}>
   <div className="mw-highway-track"><SignGroup/><SignGroup duplicate/></div>
  </div>
 </section>;
}

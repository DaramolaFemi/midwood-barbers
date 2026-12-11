'use client';
import {useState} from 'react';

const signs=[
 {title:'GOLD WINNER',sub:'Charlotte’s Best',detail:'2024 · 2025 · 2026',style:'blue'},
 {title:'FIRST PLACE',sub:'Best in the Nest',detail:'Five years',style:'paper'},
 {title:'LOCAL RECOGNITION',sub:'Midwood Barbers',detail:'Charlotte, NC',style:'blue'},
] as const;

function SignGroup({duplicate=false}:{duplicate?:boolean}){
 return <div className="mw-barricade-group" aria-hidden={duplicate||undefined}>
  {signs.map((sign,index)=><div className={'mw-trestle mw-trestle--'+sign.style} key={index} aria-hidden={duplicate||undefined}>
   <img className="mw-trestle-object" src={'/images/midwood/awards/barricade-'+sign.style+'.svg'} alt="" width={840} height={260} decoding="async"/>
   <div className="mw-trestle-lettering"><span>{sign.sub}</span><strong>{sign.title}</strong><small>{sign.detail}</small></div>
  </div>)}
 </div>;
}

export default function AwardsBarricade(){
 const [paused,setPaused]=useState(false);
 return <section className={'mw-barricades mw-trestle-section'+(paused?' is-paused':'')} aria-label="Awards and recognition" data-mw-zone="">
  <div className="mw-barricade-window" tabIndex={0} role="region" aria-label={paused?"Award signs paused; tap or press Space to resume":"Award signs; tap or press Space to pause"} onClick={()=>setPaused(v=>!v)} onKeyDown={event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();setPaused(v=>!v);}}}>
   <div className="mw-barricade-track"><SignGroup/><SignGroup duplicate/></div>
  </div>
 </section>;
}

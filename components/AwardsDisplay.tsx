'use client';
import {useState} from 'react';

const signs=[
 {label:'Charlotte’s Best',title:'GOLD WINNER',detail:'2024 · 2025 · 2026',kind:'awards'},
 {label:'Best in the Nest',title:'FIRST PLACE',detail:'Five years',kind:'accolades'},
] as const;

export default function AwardsDisplay(){
 const [paused,setPaused]=useState(false);
 return <section className={"mw-recognition"+(paused?" is-paused":"")} aria-label="Awards and accolades" data-mw-zone="">
  <button type="button" className="mw-recognition-motion" onClick={()=>setPaused(v=>!v)}>{paused?"Resume sign movement":"Pause sign movement"}</button>
  <div className="mw-recognition-inner">
   {signs.map(sign=><article key={sign.kind} className={'mw-hanging-award mw-hanging-'+sign.kind}>
    <span className="mw-hanging-anchor" aria-hidden="true"/>
    <div className="mw-hanging-suspended">
     <div className="mw-hanging-cables" aria-hidden="true"><i/><i/></div>
     <div className="mw-hanging-glass">
      <i className="mw-hanging-fastener left" aria-hidden="true"/><i className="mw-hanging-fastener right" aria-hidden="true"/>
      <span className="mw-hanging-label">{sign.label}</span>
      <h2>{sign.title}</h2>
      <span className="mw-hanging-detail">{sign.detail}</span>
     </div>
    </div>
   </article>)}
  </div>
 </section>;
}

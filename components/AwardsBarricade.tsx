'use client';
import {useState} from 'react';

const signs=[
 {title:'GOLD WINNER',sub:'Charlotte’s Best',detail:'2024 · 2025 · 2026',style:'gold'},
 {title:'FIRST PLACE',sub:'Best in the Nest',detail:'Five years',style:'red'},
 {title:'LOCAL RECOGNITION',sub:'Midwood Barbers',detail:'Charlotte, NC',style:'blue'},
] as const;

function SignGroup({duplicate=false}:{duplicate?:boolean}){
 return <div className="mw-barricade-group" aria-hidden={duplicate||undefined}>
  {signs.map(sign=><div className={'mw-barricade mw-barricade--'+sign.style} key={sign.title}>
   <div className="mw-barricade-lamps" aria-hidden="true"><i/><i/><i/></div>
   <div className="mw-barricade-leg left" aria-hidden="true"/><div className="mw-barricade-leg right" aria-hidden="true"/>
   <div className="mw-barricade-rail top" aria-hidden="true"/><div className="mw-barricade-rail bottom" aria-hidden="true"/>
   <div className="mw-barricade-board"><span>{sign.sub}</span><strong>{sign.title}</strong><small>{sign.detail}</small></div>
  </div>)}
 </div>;
}

export default function AwardsBarricade(){
 const [paused,setPaused]=useState(false);
 return <section className={'mw-barricades'+(paused?' is-paused':'')} aria-label="Awards and recognition" data-mw-zone="">
  <div className="mw-barricade-window" tabIndex={0} aria-label="Award signs; scroll horizontally when paused">
   <div className="mw-barricade-track"><SignGroup/><SignGroup duplicate/></div>
  </div>
  <button type="button" className="mw-barricade-toggle" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'Play signs':'Pause signs'}<span aria-hidden="true">{paused?'▶':'Ⅱ'}</span></button>
 </section>;
}

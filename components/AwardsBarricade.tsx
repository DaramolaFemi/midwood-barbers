'use client';
import {useState} from 'react';

const signs=[
 {title:'GOLD WINNER',sub:'Charlotte’s Best',detail:'2024 · 2025 · 2026',style:'blue'},
 {title:'FIRST PLACE',sub:'Best in the Nest',detail:'Five years',style:'paper'},
 {title:'LOCAL RECOGNITION',sub:'Midwood Barbers',detail:'Charlotte, NC',style:'blue'},
] as const;

function SignGroup({duplicate=false}:{duplicate?:boolean}){
 return <div className="mw-barricade-group" aria-hidden={duplicate||undefined}>
  {[...signs,...signs].map((sign,index)=><div className={'mw-trestle mw-trestle--'+sign.style} key={index} aria-hidden={duplicate||index>=3||undefined}>
   <img className="mw-trestle-object" src={'/images/midwood/awards/barricade-'+sign.style+'.svg'} alt="" width={840} height={260} decoding="async"/>
   <div className="mw-trestle-lettering"><span>{sign.sub}</span><strong>{sign.title}</strong><small>{sign.detail}</small></div>
  </div>)}
 </div>;
}

export default function AwardsBarricade(){
 const [paused,setPaused]=useState(false);
 return <section className={'mw-barricades mw-trestle-section'+(paused?' is-paused':'')} aria-label="Awards and recognition" data-mw-zone="">
  <div className="mw-barricade-window" tabIndex={0} aria-label="Award signs; scroll horizontally when paused">
   <div className="mw-barricade-track"><SignGroup/><SignGroup duplicate/></div>
  </div>
  <button type="button" className="mw-barricade-toggle" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'Play signs':'Pause signs'}<span aria-hidden="true">{paused?'▶':'Ⅱ'}</span></button>
 </section>;
}

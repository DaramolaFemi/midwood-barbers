const plaques=[
 {label:'Charlotte’s Best',title:'GOLD WINNER',detail:'2024 · 2025 · 2026',kind:'gold'},
 {label:'Best in the Nest',title:'FIRST PLACE',detail:'Five years',kind:'bronze'},
] as const;

export default function AwardsDisplay(){
 return <section className="mw-recognition" aria-label="Awards and accolades" data-mw-zone="">
  <div className="mw-recognition-inner">
   {plaques.map(plaque=><article key={plaque.kind} className={'mw-award-plaque mw-award-'+plaque.kind}>
    <div className="mw-award-metal">
     <div className="mw-award-face">
      <span className="mw-award-rule" aria-hidden="true"><i/><i/><i/></span>
      <span className="mw-award-label">{plaque.label}</span>
      <h2>{plaque.title}</h2>
      <span className="mw-award-detail">{plaque.detail}</span>
     </div>
    </div>
   </article>)}
  </div>
 </section>;
}

'use client';
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {googleReviews,shopBooksy,reviews} from '@/lib/midwood-reviews';

const total=reviews.length;
const frameNo=(n:number)=>String(n+1).padStart(2,'0');
function Sprocket(){return <span className="mw-reel-wheel" aria-hidden="true"><i/><i/><i/><i/><i/><i/><b/></span>}

export default function MidwoodReviewReel(){
 const [cursor,setCursor]=useState(0);
 const [direction,setDirection]=useState<'next'|'prev'>('next');
 const [playing,setPlaying]=useState(true);
 const [visible,setVisible]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [hover,setHover]=useState(false);
 const [focused,setFocused]=useState(false);
 const root=useRef<HTMLElement>(null);
 const drag=useRef<{id:number;x:number;y:number}|null>(null);
 const active=((cursor%total)+total)%total;
 const current=reviews[active];
 useEffect(()=>{
  const node=root.current;if(!node)return;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{setReduced(mq.matches);if(mq.matches)setPlaying(false)};
  sync();mq.addEventListener('change',sync);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.35});
  observer.observe(node);
  const hide=()=>{if(document.hidden)setPlaying(false)};
  document.addEventListener('visibilitychange',hide);
  return()=>{observer.disconnect();mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',hide)};
 },[]);
 useEffect(()=>{
  if(!playing||!visible||reduced||hover||focused)return;
  const timer=window.setTimeout(()=>{if(document.hidden||document.documentElement.hasAttribute('data-mw-route'))return;setDirection('next');setCursor(n=>n+1)},9000);
  return()=>window.clearTimeout(timer);
 },[playing,visible,reduced,hover,focused,cursor]);
 function advance(delta:number){setPlaying(false);setDirection(delta>0?'next':'prev');setCursor(n=>n+delta)}
 function start(e:PointerEvent<HTMLDivElement>){if(e.button!==0||e.target instanceof Element&&e.target.closest('a,button'))return;drag.current={id:e.pointerId,x:e.clientX,y:e.clientY}}
 function end(e:PointerEvent<HTMLDivElement>){const d=drag.current;drag.current=null;if(!d||d.id!==e.pointerId)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.25)advance(x<0?1:-1)}
 return <section ref={root} id="reviews" className="mw-review-reel" data-mw-zone="" aria-labelledby="mw-reel-title">
  <div className="mw-reel-inner">
   <header className="mw-reel-heading"><div><p className="mw-reel-kicker"><span/> CUSTOMER REVIEWS / CHARLOTTE, NC</p><h2 id="mw-reel-title">WORD ON<br/><span>THE PLAZA.</span></h2></div><p>In the words of the people who have taken a seat at Midwood.</p></header>
   <div className="mw-reel-grid">
    <div className="mw-reel-ratings">
     <a href={shopBooksy} className="mw-reel-rating"><span>Booksy <small>SHOP LISTING</small></span><strong>5.0<span>/5</span></strong><span className="mw-reel-stars" aria-hidden="true">★★★★★</span><small>2,300+ reviews in published listings</small></a>
     <a href={googleReviews} className="mw-reel-rating"><span>Google <small>SHOP LISTING</small></span><strong>4.9<span>/5</span></strong><span className="mw-reel-stars" aria-hidden="true">★★★★★</span><small>300+ reviews in published listings</small></a>
     <p className="mw-reel-rating-note">Published rating snapshots. Follow the links for current reviews.</p>
    </div>
    <div className="mw-reel-player" aria-label="Selected customer reviews" aria-roledescription="carousel" onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setFocused(false)}}>
     <div className="mw-reel-metal"><span><Sprocket/> MIDWOOD / 35MM</span><span>FRAME {frameNo(active)} / {String(total).padStart(2,'0')} <Sprocket/></span></div>
     <div className="mw-reel-film" onPointerDown={start} onPointerUp={end} onPointerCancel={()=>{drag.current=null}}>
      <div className="mw-reel-perfs" aria-hidden="true"/>
      <div className="mw-reel-gate" aria-live={playing?'off':'polite'} aria-atomic="true">
       <figure className="mw-reel-frame" key={cursor} data-direction={direction}>
        <div className="mw-reel-frame-top"><span>MW / {frameNo(active)}</span><span>{current.source}</span></div>
        <blockquote><span aria-hidden="true" className="mw-reel-quote-mark">“</span><p>{current.quote}</p></blockquote>
        <figcaption><div><strong>{current.name}</strong><span>{current.detail}</span></div><a href={current.url} aria-label={'Read original '+current.source+' reviews'}>Source <b aria-hidden="true">+</b></a></figcaption>
       </figure>
      </div>
      <div className="mw-reel-perfs" aria-hidden="true"/>
     </div>
     <div className="mw-reel-controls"><button type="button" onClick={()=>advance(-1)} aria-label="Previous review">Previous</button><div className="mw-reel-index" aria-label={'Review '+(active+1)+' of '+total}>{frameNo(active)} <span>/</span> {String(total).padStart(2,'0')}</div><button type="button" onClick={()=>setPlaying(p=>!p)} disabled={reduced} aria-label={playing?'Pause automatic review advance':'Play automatic review advance'}>{playing?'Pause':'Play'}</button><button type="button" onClick={()=>advance(1)} aria-label="Next review">Next <span aria-hidden="true">+</span></button></div>
    </div>
   </div>
  </div>
 </section>;
}

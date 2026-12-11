import Link from 'next/link';

export default function BookingButton({href,label='Book an appointment',className='',onClick}:{href:string;label?:string;className?:string;onClick?:()=>void}){
 return <Link href={href} onClick={onClick} className={`mw-bounce ${className}`}>
  <span className="mw-bounce-token" aria-hidden="true"><span className="mw-bounce-dots">{Array.from({length:7},(_,i)=><i key={i}/>)}</span></span>
  <span className="mw-bounce-label">{label}</span>
 </Link>;
}

// Shared by ordinary internal links and the existing delayed booking button.
export function requestRoute(href:string){
 if(typeof window==='undefined')return false;
 const event=new CustomEvent<string>('mw:navigate',{detail:href,cancelable:true});
 return !window.dispatchEvent(event);
}

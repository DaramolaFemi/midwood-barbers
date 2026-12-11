import type {Metadata} from 'next';
import {Header,Footer} from '@/components/Site';
import {scrollRestorationScript} from '@/lib/scroll-restoration';
import './globals.css';
import './motion.css';
import './midwood.css';
import './midwood-revision.css';
import MotionController from '@/components/MotionController';

export const metadata:Metadata={title:{default:'Midwood Barbers | Award-winning barbershop in Charlotte, NC',template:'%s | Midwood Barbers'},description:'Independent website concept for Midwood Barbers in Charlotte, North Carolina.',robots:{index:false,follow:false},openGraph:{title:'Midwood Barbers',description:'Award-winning barbering in Charlotte, North Carolina.',type:'website'}};

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:scrollRestorationScript}}/></head><body className="mw-site"><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><MotionController/></body></html>;
}

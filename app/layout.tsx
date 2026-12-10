import type {Metadata} from 'next';
import {Header,Footer} from '@/components/Site';
import {scrollRestorationScript} from '@/lib/scroll-restoration';
import './globals.css';
import './motion.css';
import MotionController from '@/components/MotionController';
export const metadata:Metadata={title:{default:'Midwood Barbers',template:'%s | Midwood Barbers'},description:'Midwood Barbers website in preparation.',robots:{index:false,follow:false},openGraph:{title:'Midwood Barbers',description:'Midwood Barbers website in preparation.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:scrollRestorationScript}}/></head><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><MotionController/></body></html>}

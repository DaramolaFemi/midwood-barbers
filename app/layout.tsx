import type {Metadata} from 'next';
import {Header,Footer} from '@/components/Site';
import {scrollRestorationScript} from '@/lib/scroll-restoration';
import './globals.css';
import './motion.css';
import './midwood.css';
import './midwood-revision.css';
import MidwoodIntro from '@/components/MidwoodIntro';
import {introBootScript} from '@/lib/intro-boot';
import './midwood-intro.css';
import './midwood-awards-display.css';
import './midwood-navigation.css';
import './midwood-about-craft.css';
import './midwood-interactive-sections.css';
import './midwood-experience.css';
import './midwood-story-optics.css';
import MotionController from '@/components/MotionController';
import FooterViewportColor from '@/components/FooterViewportColor';
import RouteTransition from '@/components/RouteTransition';
import './midwood-route-transition.css';
import './midwood-careers.css';
import './midwood-service-guide.css';
import './midwood-review-reel.css';
import './midwood-section-transitions.css';
import './midwood-directory-editorials.css';

export const metadata:Metadata={title:{default:'Midwood Barbers | Award-winning barbershop in Charlotte, NC',template:'%s | Midwood Barbers'},description:'Traditional men’s haircuts, beard trims and shaves at Midwood Barbers in Charlotte, NC. Serving Plaza Midwood and NoDa. Book an appointment.',robots:{index:false,follow:false},icons:{icon:[{url:'/favicon.ico',sizes:'32x32'},{url:'/brand/midwood-mark.svg',type:'image/svg+xml',sizes:'any'},{url:'/brand/midwood-32.png',type:'image/png',sizes:'32x32'}],apple:[{url:'/brand/midwood-apple.png',type:'image/png',sizes:'180x180'}]},openGraph:{title:'Midwood Barbers',description:'Award-winning barbering in Charlotte, North Carolina.',type:'website'}};

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:scrollRestorationScript}}/><script dangerouslySetInnerHTML={{__html:introBootScript}}/></head><body className="mw-site"><MidwoodIntro/><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><FooterViewportColor/><MotionController/><RouteTransition/></body></html>;
}

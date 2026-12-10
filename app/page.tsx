import HomeHero from '@/components/HomeHero';
import {AboutSection,ServicesSection,BarbersSection,VisitSection} from '@/components/MidwoodSections';

export default function Home(){
 return <div className="mw-home">
  <HomeHero/>
  <div className="mw-award-rail"><span>CHARLOTTE’S BEST</span><span>2026 WINNER</span><span>THE CHARLOTTE OBSERVER</span></div>
  <AboutSection/><ServicesSection/><BarbersSection/><VisitSection/>
 </div>;
}

import HomeHero from '@/components/HomeHero';
import MidwoodReviewReel from '@/components/MidwoodReviewReel';
import {AwardsSection,AboutSection,ServicesSection,BarbersSection,GallerySection,VisitSection} from '@/components/MidwoodSections';

export default function Home(){return <div className="mw-home"><HomeHero/><AwardsSection/><AboutSection/><ServicesSection/><BarbersSection/><MidwoodReviewReel/><GallerySection/><VisitSection/></div>;}

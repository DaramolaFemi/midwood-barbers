import HomeHero from '@/components/HomeHero';
import HomeSectionTransitions,{SectionSeam} from '@/components/HomeSectionTransitions';
import MidwoodReviewReel from '@/components/MidwoodReviewReel';
import {AwardsSection,AboutSection,ServicesSection,BarbersSection,GallerySection,VisitSection} from '@/components/MidwoodSections';

export default function Home(){return <div className="mw-home"><HomeHero/><AwardsSection/><AboutSection/><SectionSeam variant="curve" from="about" to="craft"/><ServicesSection/><SectionSeam variant="tilt" from="craft" to="barbers"/><BarbersSection/><SectionSeam variant="curve" from="barbers" to="reviews"/><MidwoodReviewReel/><SectionSeam variant="tilt" from="reviews" to="gallery"/><GallerySection/><SectionSeam variant="curve" from="gallery" to="visit"/><VisitSection/><HomeSectionTransitions/></div>;}

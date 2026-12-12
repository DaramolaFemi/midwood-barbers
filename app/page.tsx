import HomeHero from '@/components/HomeHero';
import HomeSectionTransitions,{SectionEntrance} from '@/components/HomeSectionTransitions';
import MidwoodReviewReel from '@/components/MidwoodReviewReel';
import {AwardsSection,AboutSection,ServicesSection,BarbersSection,GallerySection,VisitSection} from '@/components/MidwoodSections';

export default function Home(){
 return <div className="mw-home"><HomeHero/><AwardsSection/><AboutSection/>
  <SectionEntrance variant="curve" from="about" to="craft"><ServicesSection/></SectionEntrance>
  <SectionEntrance variant="tilt" from="craft" to="barbers"><BarbersSection/></SectionEntrance>
  <SectionEntrance variant="curve" from="barbers" to="reviews"><MidwoodReviewReel/></SectionEntrance>
  <SectionEntrance variant="tilt" from="reviews" to="gallery"><GallerySection/></SectionEntrance>
  <SectionEntrance variant="curve" from="gallery" to="visit"><VisitSection/></SectionEntrance>
  <HomeSectionTransitions/>
 </div>;
}

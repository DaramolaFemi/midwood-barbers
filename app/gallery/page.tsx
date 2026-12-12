import type {Metadata} from 'next';
import {GallerySection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'Inside Midwood | Haircut & Barbershop Gallery',description:'Explore Midwood Barbers in Charlotte through photographs of finished haircuts, fades, beard grooming, straight-razor work and life inside the shop on The Plaza.'};
export default function Page(){return <GallerySection standalone/>;}

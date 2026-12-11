import type {Metadata} from 'next';
import {GallerySection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'Gallery'};
export default function Page(){return <GallerySection standalone/>;}

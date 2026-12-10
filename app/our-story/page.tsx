import type {Metadata} from 'next';
import {AboutSection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'The shop'};
export default function Page(){return <AboutSection standalone/>;}

import type {Metadata} from 'next';
import {ServicesSection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'Services'};
export default function Page(){return <ServicesSection standalone/>;}

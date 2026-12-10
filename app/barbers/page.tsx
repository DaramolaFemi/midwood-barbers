import type {Metadata} from 'next';
import {BarbersSection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'The barbers'};
export default function Page(){return <BarbersSection standalone/>;}

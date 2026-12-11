import type {Metadata} from 'next';
import {AboutSection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'About Our Charlotte Barbershop',description:'Meet Midwood Barbers, a traditional gentlemen’s barbershop serving Plaza Midwood and NoDa in Charlotte, NC, with a relaxed clubhouse atmosphere.'};
export default function Page(){return <AboutSection standalone/>;}

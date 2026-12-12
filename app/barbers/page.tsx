import type {Metadata} from 'next';
import {BarbersSection} from '@/components/MidwoodSections';
export const metadata:Metadata={title:'Meet the Barbers in Charlotte, NC',description:'Meet the people behind the chairs at Midwood Barbers on The Plaza. Get to know our neighborhood barbershop, choose your barber and book directly.'};
export default function Page(){return <BarbersSection standalone/>;}

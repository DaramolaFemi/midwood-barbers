import type {Metadata} from 'next';
import BarberRoster from '@/components/BarberRoster';
export const metadata:Metadata={title:'The Barbers',description:'Meet the barbers at Queen Street in Wilmington and Surf City.'};
export default function Page(){return <BarberRoster standalone/>}

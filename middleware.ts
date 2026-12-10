import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';

// Temporarily redirect inherited routes while their Midwood replacements are built.
// This prevents the previous shop's data and bookings from appearing in the new concept.
export function middleware(request:NextRequest){
 const section=request.nextUrl.pathname.split('/')[1];
 const target:Record<string,string>={locations:'visit',contact:'visit',faq:'visit','our-story':'about',services:'services',barbers:'barbers'};
 const url=request.nextUrl.clone();
 url.pathname='/';url.search='';url.hash=target[section]||'about';
 return NextResponse.redirect(url,307);
}
export const config={matcher:['/locations/:path*','/contact/:path*','/faq/:path*','/our-story/:path*','/services/:path*','/barbers/:path*']};

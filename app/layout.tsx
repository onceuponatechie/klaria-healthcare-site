import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";
const plusJakartaSans = Plus_Jakarta_Sans({variable:"--font-sans", subsets:["latin"], display:"swap"});
export const metadata: Metadata = {
 title:"Klaria Health | Better care, reimagined for you",
 description:"Klaria is a Ghanaian outpatient healthcare network with six practices, two Accra clinics and one Kumasi clinic. Explore care, locations and organisation partnerships.",
 openGraph:{title:"Klaria Health",description:"Six practices. Three clinics. Thoughtful outpatient care across Ghana.",type:"website"},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en-GH" className={`${plusJakartaSans.variable} h-full antialiased`}><body className="min-h-full flex flex-col bg-background text-foreground font-sans"><Providers>{children}</Providers></body></html>;
}

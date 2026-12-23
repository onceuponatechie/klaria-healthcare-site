import type { Metadata } from "next";
import ServicesContent from "./services-content";
export const metadata: Metadata = { title:"Our practices | Klaria Health",description:"Family Medicine, Paediatrics, Cardiology, Dentistry, Optometry and Physiotherapy across Klaria's Ghana clinic network." };
export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ practice?: string }> }) {
 const {practice}=await searchParams;
 return <ServicesContent key={typeof practice === "string" ? practice : "default"} initialPractice={typeof practice === "string" ? practice : undefined}/>;
}

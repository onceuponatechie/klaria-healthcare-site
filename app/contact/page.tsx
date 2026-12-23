import type { Metadata } from "next";
import ContactContent from "./contact-content";
export const metadata: Metadata = {
  title: "Plan a visit | Klaria Health",
  description: "Explore Klaria clinics in Accra and Kumasi, choose a practice and plan your visit.",
};
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string; location?: string; date?:string; time?:string }> }) {
  const { service, location, date, time } = await searchParams;
  return <ContactContent key={JSON.stringify([service, location, date, time])} service={typeof service === "string" ? service : undefined} location={typeof location === "string" ? location : undefined} date={typeof date === "string" ? date : undefined} time={typeof time === "string" ? time : undefined} />;
}

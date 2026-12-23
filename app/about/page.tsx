import type { Metadata } from "next";
import AboutContent from "./about-content";

export const metadata: Metadata = {
  title: "About Klaria — Built around the people we care for",
  description: "Founded in Accra in 2016, Klaria is a three-clinic Ghanaian outpatient healthcare network.",
  openGraph: {
    title: "About Klaria — Built around the people we care for",
    description: "Three clinics and six practices across Accra and Kumasi.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
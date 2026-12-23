// Klaria client scenario. Addresses are handcrafted for the concept website;
// they are not verified premises or routing destinations.
export const locations = [
  { id: "accra-1", name: "Klaria Cantonments", city: "Accra", district: "Cantonments", address: "14 Indigo Crescent, Cantonments, Accra", opened: 2017, description: "Our flagship clinic in Cantonments." },
  { id: "accra-2", name: "Klaria East Legon", city: "Accra", district: "East Legon", address: "8 Amethyst Close, East Legon, Accra", opened: 2021, description: "Neighbourhood care in East Legon." },
  { id: "kumasi", name: "Klaria Nhyiaeso", city: "Kumasi", district: "Nhyiaeso", address: "22 Bluebell Crescent, Nhyiaeso, Kumasi", opened: 2024, description: "Our Ashanti Region clinic in Nhyiaeso." },
] as const;

export const practices = [
  { id: "fam", name: "Family Medicine", description: "Everyday health, consultations and continuing care." },
  { id: "ped", name: "Paediatrics", description: "Care for children and support for their families." },
  { id: "car", name: "Cardiology", description: "Heart health assessment and clinician-led follow-up." },
  { id: "dent", name: "Dentistry", description: "Preventive, restorative and routine dental care." },
  { id: "opt", name: "Optometry", description: "Eye health, vision assessment and corrective care." },
  { id: "phy", name: "Physiotherapy", description: "Movement, rehabilitation and recovery support." },
] as const;

export const milestones = [
  { year: 2016, text: "Klaria founded in Accra" },
  { year: 2017, text: "First Accra clinic opens" },
  { year: 2021, text: "Second Accra clinic opens" },
  { year: 2022, text: "Digital booking and patient platform introduced" },
  { year: 2024, text: "Kumasi clinic opens" },
] as const;

export const patientFaqs = [
  { q: "What should I expect on my first visit?", a: "Bring any relevant records, medicines and your insurance information. Your care team will discuss your concerns, explain the next steps and help you understand any costs before you proceed." },
  { q: "Do you accept NHIS or private insurance?", a: "Klaria serves patients through Ghana’s National Health Insurance Scheme (NHIS), private and corporate cover, and direct payment. Eligibility, covered services and any out-of-pocket charges depend on your plan and clinic; confirm these before your visit." },
  { q: "Which clinic should I choose?", a: "Klaria has two clinics in Accra and one in Kumasi. Choose the location that works for you, then confirm whether your preferred practice is available there." },
  { q: "Can I book for my child?", a: "Yes. Choose Paediatrics when planning your visit. A parent or authorised guardian should accompany the child as appropriate." },
  { q: "Can I have a follow-up remotely?", a: "Ask the care team whether a remote follow-up is appropriate for your needs. Some visits require an examination in person; your clinician will advise you." },
  { q: "Is an online request a confirmed appointment?", a: "Not yet. Choosing a time helps you prepare for your visit. Your appointment is not reserved until confirmed by the clinic." },
] as const;

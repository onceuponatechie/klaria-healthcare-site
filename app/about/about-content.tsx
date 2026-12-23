"use client";
import { motion } from "framer-motion";
import { Sparkles, HeartHandshake, Eye, Leaf, Shield, Lightbulb, ArrowRight, MapPin, Calendar, Stethoscope } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import clinic from "@/assets/clinic-interior.jpg";
import familyPortrait from "@/assets/doctor-family.webp";
import cardiologyPortrait from "@/assets/doctor-cardiology.webp";
import dentistPortrait from "@/assets/doctor-dentistry.webp";
import physioPortrait from "@/assets/doctor-physiotherapy.webp";
import doc3 from "@/assets/doctor-3.jpg";
import doc4 from "@/assets/doctor-4.jpg";
import { milestones } from "@/lib/clinic";
import Link from "next/link";
import { InnerCareCTA } from "@/components/site/InnerCareCTA";

const team = [
  { name: "Dr. Akosua Mensah", role: "Family Medicine", id: "fam", img: familyPortrait },
  { name: "Dr. Adaeze Okafor", role: "Paediatrics", id: "ped", img: doc3 },
  { name: "Dr. Kofi Addo", role: "Cardiology", id: "car", img: cardiologyPortrait },
  { name: "Dr. Abena Osei", role: "Dentistry", id: "dent", img: dentistPortrait },
  { name: "Dr. Henrik Lange", role: "Optometry", id: "opt", img: doc4 },
  { name: "Dr. Kwame Owusu", role: "Physiotherapy", id: "phy", img: physioPortrait },
];

const values = [
  { icon: HeartHandshake, title: "Empathy first", body: "We listen before we treat. Every plan starts with your story.", h: 1 },
  { icon: Lightbulb, title: "Quiet innovation", body: "We adopt new tools only when they make care kinder, faster or safer.", h: 2 },
  { icon: Eye, title: "Radical transparency", body: "Clarity about pricing, paperwork and next steps.", h: 1 },
  { icon: Shield, title: "Safety as a craft", body: "Respect clinical safety, patient privacy and clear responsibilities.", h: 2 },
  { icon: Leaf, title: "Whole-person care", body: "Mind, body, lifestyle. We treat the human, not just the chart.", h: 1 },
  { icon: Sparkles, title: "Joy in healing", body: "Welcoming spaces, thoughtful conversations and a calmer visit.", h: 2 },
];

export default function AboutContent() {
  return (
    <PageShell>
      <section className="relative">
        <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            src={clinic.src}
            alt="Clinic interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
          <div className="relative h-full max-w-6xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-14 sm:pb-20">
            <Reveal>
              <SectionEyebrow><span className="text-primary-foreground">Our story</span></SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-background max-w-3xl leading-[0.95] text-balance">
                A healthcare network built around the people we care for.
              </h1>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 text-background/85 text-lg max-w-xl">
                Founded in Accra in 2016. Today, Klaria brings six outpatient practices to three clinics across Accra and Kumasi.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-9 grid grid-cols-3 divide-x divide-border">
          {[{n:"2016",t:"Founded in Accra",icon:Calendar},{n:"3",t:"Clinics in Ghana",icon:MapPin},{n:"6",t:"Outpatient practices",icon:Stethoscope}].map(v=><Reveal key={v.t}><div className="flex flex-col sm:flex-row items-center sm:justify-center gap-1.5 sm:gap-4 text-center sm:text-left px-2"><v.icon className="w-5 h-5 sm:w-7 sm:h-7 text-primary shrink-0"/><div><p className="text-2xl sm:text-4xl font-extrabold tracking-tight">{v.n}</p><p className="text-[11px] sm:text-sm text-muted-foreground leading-snug">{v.t}</p></div></div></Reveal>)}
        </div>
      </section>
      <Story />
      <History />
      <Team />
      <Values values={values} />
      <InnerCareCTA title="Come experience care designed around you." description="Find a Klaria clinic near you, or explore the practice that best fits your needs." secondaryHref="/services" secondaryAction="Explore our practices"/>
    </PageShell>
  );
}

function Story() {
  const lines = [
    "Klaria began in Accra in 2016 with a simple conviction: healthcare should be easier to access and understand.",
    "From our first clinic in Cantonments, we have grown by staying close to the everyday needs of patients and families. We introduced digital booking and a patient platform to make access a little simpler.",
    "Today, we bring six clinical practices together across Cantonments, East Legon and Kumasi. Patients access care through NHIS, private or corporate coverage, and direct payment.",
    "We want each visit to feel connected to the next: time to listen, clear information and an appropriate plan for ongoing care.",
  ];
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16">
      <Reveal className="lg:col-span-5 space-y-4">
        <SectionEyebrow>Mission</SectionEyebrow>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">
          Healthcare you&apos;d recommend to your closest friend.
        </h2>
      </Reveal>
      <div className="lg:col-span-7 space-y-3 text-xl text-foreground/80 leading-relaxed">
        {lines.map((l, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            {l}
          </motion.p>
        ))}
      </div>
    </section>
  );
}

function History() {
  return <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
    <Reveal className="space-y-4 mb-10"><SectionEyebrow>Our journey</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter">Growing with our communities.</h2></Reveal>
    <div className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
      <div aria-hidden className="hidden lg:block absolute top-[11px] left-3 right-3 h-px bg-border"/>
      {milestones.map((m,i)=><Reveal key={m.year} delay={i*0.07}><div className="relative flex gap-4 lg:block"><span className="relative z-10 grid place-items-center w-6 h-6 rounded-full bg-primary-soft border-2 border-primary shrink-0 mb-4"><span className="w-2 h-2 rounded-full bg-primary"/></span><div><p className="text-3xl font-bold tracking-tight">{m.year}</p><p className="mt-2 text-muted-foreground">{m.text}</p></div></div></Reveal>)}
    </div>
  </section>;
}
function Team() {
  return (
    <section className="bg-surface/60 border-y border-border/60 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl space-y-4">
          <SectionEyebrow>Our specialists</SectionEyebrow>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            The people behind your care.
          </h2>
          <p className="text-lg text-muted-foreground">Meet some of the practitioners across our six specialties.</p>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <Link href={`/services?practice=${m.id}`} className="group block relative rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-float transition-shadow h-full">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src={m.img.src}
                    alt={`${m.role} specialist`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0"><p className="font-semibold text-foreground leading-tight">{m.name}</p><p className="text-sm text-muted-foreground mt-1">{m.role}</p></div>
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0"><ArrowRight className="w-4 h-4"/></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type Value = { icon: typeof HeartHandshake; title: string; body: string; h: number };
function Values({ values }: { values: Value[] }) {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal className="max-w-2xl space-y-4 mb-12">
        <SectionEyebrow>What we stand for</SectionEyebrow>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">
          Six small promises behind every visit.
        </h2>
      </Reveal>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.05} className="break-inside-avoid mb-5">
            <div
              className={`rounded-3xl p-7 border border-primary/10 ${v.h === 1 ? "bg-primary-soft" : "bg-card"} shadow-soft`}
              style={v.h === 2 ? { paddingBottom: "3rem" } : undefined}
            >
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground mb-5">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-muted-foreground">{v.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

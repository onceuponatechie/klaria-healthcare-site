"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ChevronDown, Stethoscope, Smile, Eye, Activity, Baby, HeartPulse, Check, CalendarCheck, ClipboardList, MessageSquareHeart, MapPin } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import sDent from "@/assets/dentistry-consult.webp";
import sOpt from "@/assets/optometry-consult.webp";
import sPhy from "@/assets/physiotherapy-consult.webp";
import family from "@/assets/family-medicine-consult.webp";
import child from "@/assets/paediatric-consult.webp";
import cardiac from "@/assets/cardiology-consult.webp";
import { InnerCareCTA } from "@/components/site/InnerCareCTA";
import { patientFaqs } from "@/lib/clinic";

const services = [
  { id: "fam", name: "Family Medicine", icon: Stethoscope, img: family, position: "object-top", recovery: "Everyday and ongoing care", title: "Care for every chapter of life.", body: "A familiar starting point for your health. Our family medicine practitioners take the time to understand your concerns, review your health history and help you find the right next step.", topics: ["Routine health consultations", "Preventive care and wellness visits", "Ongoing condition reviews", "Appropriate specialist referrals"], visit: "Bring any relevant medical records, medicines and questions you want to discuss." },
  { id: "ped", name: "Paediatrics", icon: Baby, img: child, position: "object-top", recovery: "Children and families", title: "Little patients. Thoughtful care.", body: "Visits designed around children and the people who care for them. We make room for their questions, your concerns, and a conversation about how to support their health as they grow.", topics: ["Child health consultations", "Growth and development reviews", "Preventive child health visits", "Parent and caregiver guidance"], visit: "Bring your child's health records and any questions you would like to ask." },
  { id: "car", name: "Cardiology", icon: HeartPulse, img: cardiac, position: "object-center", recovery: "Heart health and follow-up", title: "Make sense of your heart health.", body: "From a first conversation about heart health to an ongoing review, our cardiology practice helps you understand your concerns, discuss appropriate assessment and agree on your next steps.", topics: ["Blood pressure reviews", "Cardiovascular health consultations", "Clinician-led assessment and follow-up", "Ongoing care coordination"], visit: "Bring relevant previous results, readings and your current list of medicines." },
  { id: "dent", name: "Dentistry", icon: Smile, img: sDent, position: "object-center", recovery: "Preventive and restorative care", title: "A gentler approach to your smile.", body: "Whether you're due for a routine check or have a concern you'd like to discuss, our dental team helps you understand your options and make informed decisions about your care.", topics: ["Routine dental checks", "Preventive oral care", "Assessment of dental concerns", "Restorative treatment discussions"], visit: "Let your clinician know about any sensitivities, previous treatment or specific concerns." },
  { id: "opt", name: "Optometry", icon: Eye, img: sOpt, position: "object-center", recovery: "Vision and eye health", title: "See the everyday more clearly.", body: "Explore your vision and eye health with a practitioner who listens to how you live and work. We help you understand your assessment, corrective options and appropriate follow-up.", topics: ["Vision assessments", "Routine eye health checks", "Corrective lens discussions", "Appropriate eye care referrals"], visit: "Bring any glasses or contact lenses you currently use and relevant previous prescriptions." },
  { id: "phy", name: "Physiotherapy", icon: Activity, img: sPhy, position: "object-center", recovery: "Movement and rehabilitation", title: "Move with more confidence.", body: "Work towards movement goals that matter to you. Your physiotherapist begins with an assessment, then discusses an individual rehabilitation plan and how progress can be reviewed.", topics: ["Mobility and movement assessments", "Individual rehabilitation planning", "Support for recovery and function", "Progress reviews"], visit: "Bring any relevant referral notes and wear clothing that allows comfortable movement." },
];
export default function ServicesContent({ initialPractice }: { initialPractice?: string }) {
  const [active, setActive] = useState(services.find(s => s.id === initialPractice)?.id ?? services[0].id);
  const current = services.find((s) => s.id === active)!;

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-14 sm:pb-20 grid lg:grid-cols-12 gap-6 items-end">
        <Reveal className="lg:col-span-8 max-w-3xl space-y-5">
          <SectionEyebrow>Specialties</SectionEyebrow>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
            Six practices.<br /> One connected care network.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            Six outpatient practices, one connected approach to care. Find the team that fits your needs and learn what to expect before your visit.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <Link href="/locations" className="group flex items-center gap-4 p-5 border border-border rounded-3xl shadow-soft bg-card">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-primary-soft text-primary shrink-0"><MapPin className="w-6 h-6"/></span>
            <div className="flex-1"><p className="font-bold">Find care near you</p><p className="text-sm text-muted-foreground">Three clinics across Accra and Kumasi</p></div><ArrowRight className="w-5 h-5 text-primary magnetic-arrow shrink-0"/>
          </Link>
        </Reveal>
      </section>

      <section className="bg-surface/60 border-y border-border/60 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2 content-start lg:sticky lg:top-24 self-start">
            {services.map((s) => {
              const isActive = s.id === active;
              return (
                <motion.button
                  key={s.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActive(s.id)} aria-pressed={isActive}
                  className={`min-w-0 lg:w-full text-left flex items-center gap-2 sm:gap-3 rounded-2xl px-3 sm:px-4 py-3.5 sm:py-4 border transition-all ${
                    isActive
                      ? "bg-card border-primary/30 shadow-glass"
                      : "border-transparent hover:bg-card/50 hover:border-border"
                  }`}
                >
                  <span className={`grid place-items-center w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl ${isActive ? "bg-primary text-primary-foreground" : "bg-primary-soft text-primary"}`}>
                    <s.icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1">
                    <span className={`block text-xs sm:text-base font-semibold leading-tight ${isActive ? "text-foreground" : "text-foreground/80"}`}>{s.name}</span>
                    <span className="hidden sm:block text-xs text-muted-foreground">{s.recovery}</span>
                  </span>
                  <ArrowRight className={`hidden sm:block w-4 h-4 shrink-0 transition-opacity ${isActive ? "opacity-100 text-primary" : "opacity-0"}`} />
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-card border border-border overflow-hidden shadow-soft"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <Image src={current.img} alt={current.name} className={`w-full h-full object-cover ${current.position}`} loading="lazy" />
                </div>
                <div className="p-7 sm:p-10 space-y-6">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft text-primary px-3 py-1 font-semibold">
                      <current.icon className="w-4 h-4" /> {current.name}
                    </span>
                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                      {current.recovery}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground text-balance">
                    {current.title}
                  </h2>
                  <p className="text-lg text-muted-foreground">{current.body}</p>
                  <div className="border-t border-border pt-6">
                    <h3 className="text-xl font-bold mb-4">What we can help with</h3>
                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                      {current.topics.map(t=><li key={t} className="flex items-start gap-2.5 text-sm sm:text-base"><span className="rounded-full bg-primary-soft text-primary p-1 mt-0.5 shrink-0"><Check className="w-3.5 h-3.5"/></span>{t}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-surface p-4 flex items-start gap-3">
                    <ClipboardList className="w-5 h-5 text-primary shrink-0 mt-1"/><div><p className="font-semibold">Before your visit</p><p className="text-sm text-muted-foreground">{current.visit}</p></div>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
                    <Link href={`/contact?service=${current.id}`} className="inline-flex items-center gap-2 rounded-2xl bg-primary text-primary-foreground px-5 py-3 font-semibold shadow-glass">
                      Plan a visit for this service <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24">
        <Reveal className="max-w-3xl space-y-4 mb-9">
          <SectionEyebrow>What to expect</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-balance">A visit that feels less complicated.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {[{icon:CalendarCheck,t:"Choose your care",b:"Pick a location, practice and a preferred appointment time."},{icon:MessageSquareHeart,t:"Have a conversation",b:"Your practitioner listens, discusses your concerns and explains the options."},{icon:ClipboardList,t:"Know your next step",b:"Leave with a clearer understanding of next steps, follow-up and practical arrangements."}].map((v,i)=><Reveal key={v.t} delay={i*0.08}><div className="rounded-3xl border border-border bg-card p-7 shadow-soft h-full space-y-4"><div className="grid place-items-center w-12 h-12 rounded-xl bg-primary-soft text-primary"><v.icon className="w-6 h-6"/></div><h3 className="text-xl font-bold">{v.t}</h3><p className="text-muted-foreground">{v.b}</p></div></Reveal>)}
        </div>
      </section>
      <FAQ />
      <InnerCareCTA title="The right care starts with one visit." description="Choose a clinic and the practice you need. We’ll help you understand the next step." href={`/contact?service=${current.id}`} />
    </PageShell>
  );
}

const faqs = patientFaqs;

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal className="text-center space-y-4 mb-12">
        <SectionEyebrow>Good to know</SectionEyebrow>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">Questions, answered.</h2>
      </Reveal>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i} delay={i * 0.04}>
              <div className={`rounded-2xl border transition-colors ${isOpen ? "bg-card border-primary/30 shadow-soft" : "bg-card/50 border-border"}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="text-lg font-semibold text-foreground">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className={`grid place-items-center w-9 h-9 rounded-full ${isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="c"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, MessageCircle, ArrowRight, ClipboardList, CalendarCheck } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import { AppointmentPlanner } from "@/components/site/AppointmentPlanner";
import { locations } from "@/lib/clinic";
import clinic from "@/assets/contact-reception.webp";

export default function ContactContent({service, location, date, time}: {service?:string;location?:string;date?:string;time?:string}) {
  return <PageShell>
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-12">
      <Reveal className="max-w-3xl space-y-5">
        <SectionEyebrow>Get in touch</SectionEyebrow>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">Let&apos;s plan your visit.</h1>
        <p className="text-lg text-muted-foreground max-w-xl">Find the clinic that works for you, choose the care you need, and pick a date and preferred time.</p>
      </Reveal>
    </section>
    <section className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-6 items-start">
      <Reveal className="order-2 lg:order-1 lg:col-span-5 space-y-5">
        <div className="rounded-3xl bg-card border border-border p-7 shadow-soft space-y-5">
          <h2 className="text-2xl font-bold text-foreground">Find a clinic</h2>
          {locations.map(l => <Link key={l.id} href={`/contact?location=${l.id}${service?`&service=${encodeURIComponent(service)}`:""}${date?`&date=${encodeURIComponent(date)}`:""}`} className="flex items-start gap-4 group rounded-2xl p-3 -mx-3 hover:bg-primary-soft transition-colors">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0"><MapPin className="w-5 h-5"/></span>
            <div><p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{l.city} · Since {l.opened}</p><p className="text-foreground font-semibold leading-snug">{l.name}</p><p className="text-sm text-muted-foreground">{l.address}</p></div>
          </Link>)}
          <div className="flex items-start gap-4 rounded-2xl p-3 -mx-3"><span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-soft text-primary shrink-0"><ShieldCheck className="w-5 h-5"/></span><div><p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Coverage</p><p className="text-foreground font-semibold leading-snug">NHIS, private &amp; corporate cover</p><p className="text-sm text-muted-foreground">Confirm eligibility and fees before a visit.</p></div></div>
        </div>
        <Link href="/locations" className="group block relative rounded-3xl overflow-hidden border border-border shadow-soft h-[300px]">
          <Image src={clinic} alt="Klaria clinic interior" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 to-transparent"/>
          <span className="absolute bottom-5 left-5 right-5 text-background font-bold flex items-center justify-between">Explore our locations <ArrowRight className="w-5 h-5"/></span>
        </Link>
      </Reveal>
      <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7 space-y-5"><AppointmentPlanner initialService={service} initialLocation={location} initialDate={date} initialTime={time}/>
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-7 space-y-4">
          <div className="flex gap-3 items-center"><ClipboardList className="w-6 h-6 text-primary shrink-0"/><h2 className="font-bold text-xl">Before you arrive</h2></div>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-2"><ShieldCheck className="text-primary shrink-0 w-4 h-4 mt-1"/><p>Check your coverage and confirm any fees.</p></div>
            <div className="flex items-start gap-2"><CalendarCheck className="text-primary shrink-0 w-4 h-4 mt-1"/><p>Confirm your preferred visit time with the clinic.</p></div>
            <div className="flex items-start gap-2"><ClipboardList className="text-primary shrink-0 w-4 h-4 mt-1"/><p>Bring relevant medical records and medicines.</p></div>
            <div className="flex items-start gap-2"><MessageCircle className="text-primary shrink-0 w-4 h-4 mt-1"/><p>Write down questions you want to discuss.</p></div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="px-5 sm:px-8 mt-12 mb-10">
      <Link href="/services" className="block max-w-6xl mx-auto">
        <motion.div whileHover={{scale:1.01}} whileTap={{scale:0.99}} className="rounded-[2rem] relative overflow-hidden bg-gradient-to-br from-primary to-[oklch(0.55_0.18_240)] text-primary-foreground p-8 sm:p-12">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/15 blur-3xl"/><div className="absolute -bottom-24 -left-12 w-72 h-72 rounded-full bg-black/10 blur-3xl"/>
          <div className="relative grid sm:grid-cols-[1fr_auto] gap-6 items-center"><div className="space-y-3"><div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest"><MessageCircle className="w-4 h-4"/>Here to help</div><h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance leading-tight">Not sure where to start?</h2><p className="text-white/85 max-w-xl">Explore our six practices and find the care that fits your needs.</p></div><span className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white text-primary px-7 py-4 font-bold text-lg shadow-float">Explore practices <ArrowRight className="w-5 h-5"/></span></div>
        </motion.div>
      </Link>
      <p className="max-w-6xl mx-auto mt-5 text-xs text-muted-foreground">For emergencies, contact your local emergency service. Online visit preferences do not reserve an appointment.</p>
    </section>
  </PageShell>;
}

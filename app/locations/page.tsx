import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowUpRight, ArrowRight, Building2, HeartPulse, ShieldCheck, CalendarCheck, ClipboardList } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import { InnerCareCTA } from "@/components/site/InnerCareCTA";
import { locations } from "@/lib/clinic";
import clinic from "@/assets/locations-reception.webp";

export const metadata: Metadata = {title:"Our clinics | Klaria Health",description:"Find Klaria's three outpatient clinics in Accra and Kumasi, Ghana."};
export default function LocationsPage() {
  return <PageShell>
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-bg pointer-events-none"/>
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24 grid lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-6 space-y-5">
          <SectionEyebrow>Our locations</SectionEyebrow>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter leading-[0.95] text-balance">Care closer to <span className="text-primary">home.</span></h1>
          <p className="text-lg text-muted-foreground max-w-lg">From our first clinic in Accra to a growing network across Ghana, we make it easier to find the care you need, in the community you call home.</p>
          <a href="#clinics" className="group inline-flex items-center gap-2 rounded-xl bg-foreground text-background px-5 py-3 font-semibold">Explore our clinics <ArrowRight className="w-4 h-4 magnetic-arrow"/></a>
          <div className="flex items-center gap-3 pt-2 text-sm text-muted-foreground"><MapPin className="w-5 h-5 text-primary shrink-0"/> Accra &amp; Kumasi · Three clinic locations</div>
        </Reveal>
        <Reveal className="lg:col-span-6 relative">
          <Image src={clinic} alt="A bright and welcoming outpatient reception" className="w-full aspect-[4/3] object-cover rounded-[2rem] shadow-float" priority sizes="(max-width: 1023px) 100vw, 50vw"/>
          <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 glass-strong rounded-2xl p-4 flex items-center gap-3 shadow-soft"><span className="rounded-xl bg-primary-soft text-primary p-2.5"><Building2 className="w-6 h-6"/></span><div><p className="font-bold">One care network</p><p className="text-xs text-muted-foreground">Six connected practices</p></div></div>
        </Reveal>
      </div>
    </section>
    <section id="clinics" className="scroll-mt-24 bg-surface/60 border-y border-border py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="space-y-4 mb-10"><SectionEyebrow>Find your clinic</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter">Three clinics. Two cities.</h2><p className="text-lg text-muted-foreground max-w-xl">Choose the location that works for you and explore a visit.</p></Reveal>
        <div className="grid md:grid-cols-3 gap-5">{locations.map((l,i) => <Reveal key={l.id} delay={i*0.06}><article className="relative overflow-hidden rounded-3xl bg-card border border-border p-7 h-full flex flex-col gap-4 shadow-soft hover:shadow-float transition-shadow">
          <div className="flex items-center justify-between gap-4">
            <span className="grid place-items-center w-12 h-12 bg-primary-soft text-primary rounded-2xl"><MapPin className="w-6 h-6"/></span>
            <span className="text-xs font-semibold rounded-full bg-secondary px-3 py-1.5">{l.city} · {l.opened}</span>
          </div>
          <h3 className="text-2xl font-bold mt-1">{l.name}</h3>
          <p className="text-muted-foreground">{l.description}</p>
          <div className="border-t border-border pt-4 flex gap-2.5 items-start flex-1"><MapPin className="w-4 h-4 text-primary mt-1 shrink-0"/><p className="text-sm font-semibold">{l.address}, Ghana</p></div>
          <div className="flex flex-col gap-3 pt-1">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.district}, ${l.city}, Ghana`)}`} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary">View neighbourhood <ArrowUpRight className="w-3.5 h-3.5"/></a>
            <Link href={`/contact?location=${l.id}`} className="group inline-flex items-center justify-between gap-2 font-semibold text-primary pt-2">Plan a visit here <ArrowRight className="w-4 h-4 magnetic-arrow"/></Link>
          </div>
        </article></Reveal>)}</div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-18 sm:py-24 grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
      <Reveal className="lg:col-span-5 space-y-4"><SectionEyebrow>Before you arrive</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-balance">Make your visit easier.</h2><p className="text-lg text-muted-foreground">A little preparation means more of your visit can be spent on what matters.</p></Reveal>
      <div className="lg:col-span-7 divide-y divide-border">
        {[{icon:CalendarCheck,title:"Choose a practice and time",body:"Plan a preferred date and time for the clinic that works for you. Availability varies by practice and location."},{icon:ShieldCheck,title:"Understand your coverage",body:"Bring your NHIS or private insurance information. Confirm coverage and any fees before treatment."},{icon:ClipboardList,title:"Bring what you need",body:"Relevant reports, prescriptions and a list of your questions can help guide the conversation."},{icon:HeartPulse,title:"Know your next step",body:"Your care team can help you understand follow-up arrangements or an appropriate referral, where needed."}].map((x,i)=><Reveal key={x.title} delay={i*.05}><div className="flex items-start gap-4 py-5"><span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-soft text-primary shrink-0"><x.icon className="w-5 h-5"/></span><div><h3 className="font-bold text-lg">{x.title}</h3><p className="text-muted-foreground mt-1">{x.body}</p></div></div></Reveal>)}
      </div>
    </section>
    <InnerCareCTA title="Find your place in the Klaria network." description="Our six practices work together to make the next step in your care easier to navigate." secondaryHref="/services" secondaryAction="Explore our practices"/>
  </PageShell>;
}

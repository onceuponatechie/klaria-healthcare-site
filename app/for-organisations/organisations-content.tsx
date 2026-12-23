"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartPulse, Building2, ShieldCheck, ClipboardCheck, Users, CalendarCheck, Copy, Check, ChevronDown } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import employer from "@/assets/employer-consult.webp";
import team from "@/assets/partner-meeting.webp";

const offers = [
  {icon:Building2,title:"Corporate outpatient care",body:"Help your employees access outpatient consultations across Klaria’s Ghana clinic network, with agreed eligibility, service scope and coverage.",items:["Defined access to clinical practices","Clear coverage and referral arrangements","Visit planning and care coordination"],interest:"Corporate outpatient care"},
  {icon:HeartPulse,title:"Continuing care programmes",body:"Explore employer-funded, condition-focused programmes that support follow-up beyond the first appointment. Hypertension care is one area in development.",items:["Condition-specific care pathways","Agreed follow-up and coordination","Programme design and evaluation"],interest:"Continuing care programme"},
  {icon:Users,title:"Healthcare partnerships",body:"Work with Klaria to explore referral, care coordination and delivery arrangements that connect patients with the appropriate clinical team.",items:["Provider referral conversations","Shared responsibilities","Agreed service expectations"],interest:"Clinical or referral partnership"},
];
const steps = [
  {title:"Understand your needs",text:"Tell us about your workforce or patient population, existing cover and the gaps you want to address."},
  {title:"Agree the arrangement",text:"Clarify eligible services, capacity, fees and the roles of each partner before proceeding."},
  {title:"Coordinate care",text:"Clinical decisions stay with the practitioner. Agreed visits and follow-up are coordinated with the people receiving care."},
  {title:"Review delivery",text:"Review service completion, engagement and agreed measures through appropriate aggregate reporting."},
];
const questions = [
  {q:"Who can partner with Klaria?",a:"Employers, healthcare providers, insurers and benefits partners can start a conversation about outpatient care, referrals or programme design."},
  {q:"Can our employees access all six practices?",a:"The scope of an arrangement depends on the needs of your workforce, clinic capacity, coverage and the services agreed with Klaria."},
  {q:"Do you offer condition-specific programmes?",a:"We are exploring employer-funded continuing care formats, including hypertension. Programme design, delivery arrangements and coverage would be agreed before any service is offered."},
  {q:"What information is shared with employers?",a:"Clinical decisions and individual patient information remain separate from employer reporting. Agree appropriate service-level and aggregate measures before delivery."},
];
export default function OrganisationsContent() {
  const [relationship,setRelationship]=useState("Employer");
  const [region,setRegion]=useState("Ghana");
  const [interest,setInterest]=useState("Corporate outpatient care");
  const [size,setSize]=useState("Not yet known");
  const [ready,setReady]=useState(false);
  const [copied,setCopied]=useState(false);
  const [faq,setFaq]=useState<number|null>(0);
  const summary = `Klaria partnership enquiry\nOrganisation type: ${relationship}\nRegion: ${region}\nPeople to be covered: ${size}\nInterest: ${interest}\nNo enquiry submitted.`;
  const field="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-primary";
  function chooseOffer(v:string){setInterest(v);setReady(false);setCopied(false);}
  return <PageShell>
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-bg pointer-events-none"/>
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-9 sm:pt-14 pb-20 grid lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-6 space-y-5">
          <SectionEyebrow>For organisations</SectionEyebrow><h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter leading-[0.95] text-balance">Better care for the people <span className="text-primary">at work.</span></h1>
          <p className="text-lg text-muted-foreground max-w-xl">Care that fits real working lives. Partner with Klaria to make outpatient care easier to access, build coordinated care arrangements and support the people behind your organisation.</p>
          <div className="flex flex-wrap items-center gap-3"><a href="#enquiry" className="group inline-flex gap-2 items-center bg-foreground rounded-xl text-background font-semibold px-5 py-3">Explore a partnership <ArrowRight className="w-4 h-4 magnetic-arrow"/></a><a href="#offerings" className="inline-flex items-center gap-2 px-5 py-3 bg-card border border-border rounded-xl font-semibold">Our offerings</a></div>
        </Reveal>
        <Reveal className="lg:col-span-6 relative">
          <Image src={employer} alt="A nurse listening to an employee during a health consultation" className="rounded-[2rem] w-full aspect-[4/3] object-cover shadow-float" priority sizes="(max-width: 1023px) 100vw, 50vw"/>
          <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-auto sm:bottom-5 glass-strong rounded-2xl p-4 flex gap-3 items-center shadow-soft"><span className="rounded-xl bg-primary-soft text-primary p-2.5"><HeartPulse className="w-6 h-6"/></span><div><p className="font-bold">People-first care</p><p className="text-xs text-muted-foreground">Outpatient care across Ghana</p></div></div>
        </Reveal>
      </div>
    </section>
    <section id="offerings" className="scroll-mt-24 bg-surface/60 border-y border-border py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-3xl space-y-4 mb-10"><SectionEyebrow>How we can work together</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter">Care arrangements that fit your people.</h2><p className="text-lg text-muted-foreground">Start with the need, not a one-size-fits-all package.</p></Reveal>
        <div className="grid md:grid-cols-3 gap-5">{offers.map((c,i)=><Reveal key={c.title} delay={i*.08}><article className="h-full rounded-3xl bg-card border border-border p-7 flex flex-col gap-4 shadow-soft">
          <span className="grid place-items-center w-12 h-12 rounded-xl bg-primary-soft text-primary"><c.icon className="w-6 h-6"/></span><h3 className="text-2xl font-bold leading-tight">{c.title}</h3><p className="text-muted-foreground">{c.body}</p>
          <ul className="flex-1 border-t border-border pt-4 space-y-3">{c.items.map(t=><li key={t} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-primary mt-1 shrink-0"/>{t}</li>)}</ul>
          <a href="#enquiry" onClick={()=>chooseOffer(c.interest)} className="group flex justify-between items-center text-primary font-semibold pt-2">Discuss this arrangement <ArrowRight className="w-4 h-4 magnetic-arrow"/></a>
        </article></Reveal>)}</div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <Reveal className="lg:col-span-5"><Image src={team} alt="Clinic professionals and a partner reviewing an outpatient care arrangement" className="w-full aspect-[4/5] object-cover rounded-[2rem] shadow-float" loading="lazy" sizes="(max-width: 1023px) 100vw, 40vw"/></Reveal>
      <Reveal className="lg:col-span-7 space-y-6">
        <SectionEyebrow>Our approach</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-balance">Good partnerships make care easier to navigate.</h2>
        <div className="divide-y divide-border">{steps.map((s,i)=><div key={s.title} className="flex items-start gap-4 py-4"><span className="shrink-0 w-10 h-10 rounded-xl bg-primary-soft text-primary font-bold grid place-items-center tabular-nums">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-bold text-lg">{s.title}</h3><p className="text-muted-foreground mt-1">{s.text}</p></div></div>)}</div>
        <div className="flex gap-3 text-sm bg-primary-soft rounded-2xl p-4"><ShieldCheck className="w-5 h-5 shrink-0 text-primary mt-1"/><p>Clinical decisions belong to qualified practitioners. Employer reporting focuses on agreed aggregate measures, not identifiable patient records.</p></div>
      </Reveal>
    </section>
    <section className="max-w-4xl mx-auto px-5 sm:px-8 pb-20">
      <Reveal className="space-y-3 mb-8"><SectionEyebrow>Questions, answered</SectionEyebrow><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">What partners want to know.</h2></Reveal>
      <div className="space-y-3">{questions.map((q,i)=><div key={q.q} className="rounded-2xl border border-border bg-card">
        <button type="button" aria-expanded={faq===i} onClick={()=>setFaq(faq===i?null:i)} className="w-full p-5 sm:p-6 flex justify-between items-center gap-3 text-left font-semibold text-lg">{q.q}<span className={`grid place-items-center w-9 h-9 rounded-full shrink-0 ${faq===i?"bg-primary text-white":"bg-secondary"}`}><ChevronDown className={`w-4 h-4 transition-transform ${faq===i?"rotate-180":""}`}/></span></button>
        {faq===i&&<p className="px-5 sm:px-6 pb-5 text-muted-foreground">{q.a}</p>}
      </div>)}</div>
    </section>
    <section id="enquiry" className="scroll-mt-24 px-5 sm:px-8 pb-6">
      <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-[oklch(0.55_0.18_240)] p-7 sm:p-12 grid lg:grid-cols-12 gap-10 items-center text-primary-foreground">
        <div aria-hidden className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl"/>
        <Reveal className="lg:col-span-5 space-y-4 relative"><ClipboardCheck className="w-8 h-8"/><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter">Start with a conversation.</h2><p className="text-lg text-primary-foreground/90">Tell us what kind of arrangement you have in mind. Our clinics operate in Ghana; wider regional partnerships can be explored separately.</p><Link href="/locations" className="inline-flex gap-2 items-center font-semibold">See our Ghana clinics <ArrowRight className="w-4 h-4"/></Link></Reveal>
        <Reveal className="lg:col-span-7 relative"><div className="rounded-3xl bg-card text-foreground shadow-float p-6 sm:p-8 space-y-4">
          <div className="flex gap-3 items-center"><span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-soft text-primary shrink-0"><CalendarCheck className="w-6 h-6"/></span><h3 className="text-2xl font-bold">Prepare a partnership enquiry</h3></div>
          {ready ? <div className="space-y-4" aria-live="polite"><p className="flex gap-2 items-center font-bold"><Check className="w-5 h-5 text-primary"/>Your enquiry outline is ready.</p><pre className="bg-surface p-4 rounded-xl whitespace-pre-wrap font-sans text-sm">{summary}</pre><div className="flex flex-wrap gap-3"><button onClick={()=>navigator.clipboard.writeText(summary).then(()=>setCopied(true)).catch(()=>setCopied(false))} className="inline-flex gap-2 items-center rounded-xl bg-primary px-4 py-3 text-primary-foreground font-semibold"><Copy className="w-4 h-4"/>{copied?"Copied":"Copy outline"}</button><button onClick={()=>{setReady(false);setCopied(false)}} className="rounded-xl border border-border px-4 py-3 font-semibold">Edit</button></div></div> : <form onSubmit={e=>{e.preventDefault();setReady(true)}} className="space-y-4">
            <label className="block text-sm font-semibold">Organisation type<select value={relationship} onChange={e=>setRelationship(e.target.value)} className={field}>{["Employer","Healthcare provider","Insurer or benefits partner","Other organisation"].map(v=><option key={v}>{v}</option>)}</select></label>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block text-sm font-semibold min-w-0">Region<select value={region} onChange={e=>setRegion(e.target.value)} className={field}>{["Ghana","Other African market"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label className="block text-sm font-semibold min-w-0">People to be covered<select value={size} onChange={e=>setSize(e.target.value)} className={field}>{["Not yet known","Under 50","50–249","250–999","1,000+"].map(v=><option key={v}>{v}</option>)}</select></label>
            </div>
            <label className="block text-sm font-semibold">Area of interest<select value={interest} onChange={e=>setInterest(e.target.value)} className={field}>{["Corporate outpatient care","Continuing care programme","Clinical or referral partnership","Other"].map(v=><option key={v}>{v}</option>)}</select></label>
            <button className="w-full rounded-xl bg-primary text-primary-foreground px-5 py-3 font-semibold inline-flex justify-center items-center gap-2" type="submit">Review enquiry <ArrowRight className="w-4 h-4"/></button>
          </form>}
          <p className="text-xs text-muted-foreground">Review and copy your outline before sharing it. No enquiry is sent at this stage.</p>
        </div></Reveal>
      </div>
    </section>
  </PageShell>;
}

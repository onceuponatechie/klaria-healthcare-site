"use client";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { locations, practices } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="relative mt-24 sm:mt-32 bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-primary-foreground">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-4.35-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.65-7 10-7 10z" /><path d="M9 11h2v-2h2v2h2v2h-2v2h-2v-2H9z" /></svg>
            </span>Klaria Health
          </Link>
          <p className="text-background/75 max-w-sm text-sm">Modern outpatient care designed around how you actually live. Six practices, three clinics, one commitment to better care in Ghana.</p>
          <Link href="/blog" className="inline-flex gap-2 items-center text-sm font-semibold hover:text-primary">Read the Klaria Journal <ArrowRight className="w-4 h-4"/></Link>
        </div>
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-background/65">Explore</h3>
          {[["/","Home"],["/about","About"],["/services","Services"],["/locations","Locations"],["/for-organisations","For organisations"],["/blog","Journal"],["/contact","Plan a visit"]].map(([to,label]) => <Link key={to} href={to} className="block text-sm text-background/85 hover:text-primary transition-colors">{label}</Link>)}
        </div>
        <div className="lg:col-span-3 space-y-3 text-sm">
          <h3 className="text-xs uppercase tracking-widest text-background/65">Practices</h3>
          {practices.map(p => <Link key={p.id} href={`/services?practice=${p.id}`} className="block text-background/85 hover:text-primary">{p.name}</Link>)}
        </div>
        <div className="lg:col-span-3 space-y-3 text-sm">
          <h3 className="text-xs uppercase tracking-widest text-background/65">Our clinics · Ghana</h3>
          {locations.map(l => <Link key={l.id} href={`/contact?location=${l.id}`} className="flex gap-2 text-background/85 hover:text-primary"><MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0"/><span>{l.name}<span className="block text-xs text-background/60 mt-0.5">{l.address}</span></span></Link>)}
          <Link href="/locations" className="inline-flex gap-2 items-center text-background/85 font-semibold">Find a clinic <ArrowRight className="w-4 h-4"/></Link>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-background/70">
          <p>© {new Date().getFullYear()} Klaria Health · All rights reserved.</p>
          <Link href="/locations" className="hover:text-primary">Accra · Kumasi, Ghana</Link>
        </div>
      </div>
    </footer>
  );
}

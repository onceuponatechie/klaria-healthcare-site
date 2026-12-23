import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { Reveal } from "./PageShell";

export function InnerCareCTA({ title, description, href="/contact", action="Plan a visit", secondaryHref="/locations", secondaryAction="Find a clinic" }: {title:string;description:string;href?:string;action?:string;secondaryHref?:string;secondaryAction?:string}) {
  return <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-4">
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-[oklch(0.55_0.18_240)] p-8 sm:p-12 text-primary-foreground shadow-soft">
        <div aria-hidden className="absolute -top-20 -right-24 w-80 h-80 rounded-full bg-white/15 blur-3xl"/>
        <div className="relative grid lg:grid-cols-[1fr_auto] items-center gap-8">
          <div className="max-w-2xl space-y-3">
            <CalendarCheck className="w-8 h-8"/>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-balance">{title}</h2>
            <p className="text-primary-foreground/90 text-lg max-w-lg">{description}</p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link href={href} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-background text-foreground px-6 py-3.5 font-semibold shadow-soft hover:bg-primary-soft transition-colors">{action}<ArrowRight className="w-4 h-4 magnetic-arrow"/></Link>
            <Link href={secondaryHref} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors">{secondaryAction}</Link>
          </div>
        </div>
      </div>
    </Reveal>
  </section>;
}

"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import { POSTS } from "./[slug]/posts-data";

const posts = Object.entries(POSTS).map(([slug,p])=>({slug,...p,featured:slug==="modern-clinics"}));
const cats = ["All", ...Array.from(new Set(posts.map(p=>p.cat)))];

export default function BlogContent() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const featured = posts.find((p) => p.featured)!;
  const search = query.trim().toLowerCase();
  const showFeatured = cat === "All" && !search;
  const rest = posts.filter(p => (!showFeatured || p !== featured) && (cat === "All" || p.cat === cat) && (!search || [p.title, p.cat, p.excerpt].join(" ").toLowerCase().includes(search)));

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-12">
        <Reveal className="max-w-3xl space-y-5">
          <SectionEyebrow>The Klaria Journal</SectionEyebrow>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
            Notes on living, healing, and modern care.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            Quiet, useful reading about care, wellbeing and preparing for your next visit.
          </p>
        </Reveal>
      </section>

      {showFeatured && <section className="max-w-6xl mx-auto px-5 sm:px-8 mb-14">
        <Reveal>
          <Link href={`/blog/${featured.slug}`}>
            <motion.article
              whileHover={{ y: -4 }}
              className="group grid lg:grid-cols-12 gap-8 rounded-[2rem] bg-card border border-border p-5 sm:p-7 shadow-soft hover:shadow-float transition-shadow overflow-hidden"
            >
              <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden">
                <motion.img src={featured.img.src} alt={featured.title} loading="lazy" className="w-full h-full object-cover" whileHover={{ scale: 1.05 }} transition={{ duration: 0.7 }} />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center gap-5 p-2">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-primary-soft text-primary px-3 py-1 font-semibold">{featured.cat}</span>
                  <span className="text-muted-foreground">{featured.date}</span>
                  <span className="text-muted-foreground inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {featured.read}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground text-balance">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground text-lg">{featured.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold">
                  Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.article>
          </Link>
        </Reveal>
      </section>}

      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col gap-5 mb-8">
        <div className="relative max-w-md">
          <Search className="absolute top-1/2 left-4 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden />
          <input type="search" aria-label="Search journal" placeholder="Search the journal" value={query} onChange={e => setQuery(e.target.value)} className="w-full rounded-full bg-card border border-border pl-12 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"/>
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground hover:text-primary"><X className="w-4 h-4"/></button>}
        </div>
        <div className="flex gap-2 flex-wrap">
          {cats.map((c) => (
            <motion.button
              key={c}
              whileTap={{ scale: 0.96 }}
              onClick={() => setCat(c)} aria-pressed={cat===c}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                cat === c ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-primary-soft hover:text-primary"
              }`}
            >
              {c}
            </motion.button>
          ))}
        </div>

        </div>
        {!rest.length && <div className="rounded-3xl border border-border bg-card p-8 text-center"><h2 className="text-xl font-bold">No matching articles</h2><p className="mt-2 text-muted-foreground">Try a different word or browse all topics.</p><button onClick={() => {setQuery("");setCat("All");}} className="mt-4 text-primary font-semibold">Show all articles</button></div>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/blog/${p.slug}`}>
                <motion.article whileHover={{ y: -6 }} className="group h-full rounded-3xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-glass transition-shadow">
                  <div className="aspect-[16/10] overflow-hidden">
                    <motion.img src={p.img.src} alt={p.title} loading="lazy" className="w-full h-full object-cover" whileHover={{ scale: 1.06 }} transition={{ duration: 0.7 }} />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="rounded-full bg-primary-soft text-primary px-3 py-1 font-semibold">{p.cat}</span>
                      <span className="text-muted-foreground">{p.read}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-muted-foreground text-sm">{p.excerpt}</p>
                  </div>
                </motion.article>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <JournalCTA />
    </PageShell>
  );
}

function JournalCTA() {
 return <section className="px-5 sm:px-8 mt-24"><div className="max-w-5xl mx-auto rounded-[2rem] bg-primary-soft border border-primary/20 p-10 sm:p-14 text-center"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">Something worth reading before your next visit.</h2><p className="mt-4 text-muted-foreground max-w-xl mx-auto">The Klaria Journal is general information, not personal medical advice.</p><Link href="/services" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 font-semibold">Explore care at Klaria <ArrowRight className="w-4 h-4"/></Link></div></section>;
}

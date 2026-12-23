"use client";
import Image from "next/image";
import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { PageShell, Reveal } from "@/components/site/PageShell";
import { POSTS } from "./posts-data";

export default function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = POSTS[slug];

  if (!post) {
    notFound();
    return null;
  }
  
  const practiceBySlug: Record<string, string> = {"kids-checkups":"ped","eye-strain":"opt","blood-pressure-visit":"car","nutrition-101":"fam","morning-routine":"fam"};
  const practice = practiceBySlug[slug];
  const related = Object.entries(POSTS).filter(([key]) => key !== slug).sort((a,b) => Number(b[1].cat===post.cat)-Number(a[1].cat===post.cat)).slice(0,2);
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> All articles
        </Link>
        <Reveal className="space-y-5">
          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-full bg-primary-soft text-primary px-3 py-1 font-semibold">{post.cat}</span>
            <span className="text-muted-foreground">{post.date}</span>
            <span className="text-muted-foreground inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {post.read}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-foreground text-balance leading-[1]">{post.title}</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{post.excerpt}</p>
        </Reveal>
        <Reveal delay={0.1} className="my-10">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-float">
            <Image src={post.img} alt={post.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
        </Reveal>
        <div className="space-y-6 text-lg text-foreground/85 leading-relaxed">
          {post.body.map((para: string, i: number) => (
            <Reveal key={i} delay={i * 0.05}><p>{para}</p></Reveal>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-primary-soft p-5 text-sm text-muted-foreground">This article is general information, not personal medical advice. Discuss individual concerns with a qualified clinician. <Link href={practice ? `/services?practice=${practice}` : "/services"} className="font-semibold text-primary">Explore care at Klaria.</Link></div>
      </article>
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-4 pb-8">
        <Reveal><div className="flex items-center justify-between gap-4 mb-6"><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Keep reading</h2><Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold text-sm">All articles <ArrowRight className="w-4 h-4"/></Link></div></Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {related.map(([key, item]) => <Link href={`/blog/${key}`} key={key} className="group rounded-3xl overflow-hidden border border-border bg-card shadow-soft hover:shadow-float transition-shadow"><div className="relative aspect-[16/10] overflow-hidden"><Image src={item.img} alt={item.title} fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover group-hover:scale-105 transition-transform duration-500"/></div><div className="p-5"><p className="text-xs text-primary font-semibold">{item.cat} · {item.read}</p><h3 className="mt-2 font-bold text-lg leading-tight group-hover:text-primary">{item.title}</h3></div></Link>)}
        </div>
      </section>
    </PageShell>
  );
}

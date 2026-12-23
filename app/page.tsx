"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Shield,
  BadgeCheck,
  Star,
  Quote,
  Clock,
  Sparkles,
  Stethoscope,
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Microscope,
  MessagesSquare,
  CalendarCheck,
  ChevronDown,
  TrendingUp,
  Heart,
  Users,
} from "lucide-react";
import { PageShell, Reveal, SectionEyebrow } from "@/components/site/PageShell";
import heroConsult from "@/assets/hero-consult.webp";
import doc1 from "@/assets/client-1.webp";
import doc2 from "@/assets/client-2.webp";
import doc3 from "@/assets/client-3.webp";
import doc4 from "@/assets/client-4.webp";
import act1 from "@/assets/doc-action-1.jpg";
import act2 from "@/assets/doc-action-2.jpg";
import act3 from "@/assets/doc-action-3.jpg";
import act4 from "@/assets/doc-action-4.jpg";
import act5 from "@/assets/doc-action-5.jpg";
import { patientFaqs } from "@/lib/clinic";
import { QuickVisitPlanner } from "@/components/site/AppointmentPlanner";
import { VisitLink } from "@/components/site/VisitLink";
import sDent from "@/assets/service-dentistry.jpg";
import sOpt from "@/assets/service-optometry.jpg";
import sPhy from "@/assets/service-physio.webp";
import whyCalm from "@/assets/why-calm.jpg";
import whyDoctor from "@/assets/why-doctor.webp";
import { POSTS } from "@/app/blog/[slug]/posts-data";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <TrustMarquee />
      <ShowDontTell />
      <ServicesHighlight />
      <DoctorsMarquee />
      <Testimonials />
      <BlogGrid />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const words = ["Better", "care,", "reimagined", "for", "you."];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-12 pb-24 sm:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6 space-y-7 lg:pt-6">
          <Reveal>
            <SectionEyebrow>Three clinics across Ghana</SectionEyebrow>
          </Reveal>

          <h1 aria-label="Better care, reimagined for you." className="text-balance text-[2.6rem] sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-foreground leading-[0.95]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.7,
                  delay: 0.15 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-[0.25em]"
              >
                {w === "reimagined" ? (
                  <span className="relative inline-block text-primary">
                    {w}
                    <motion.svg
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 1.1,
                        delay: 0.9,
                        ease: "easeInOut",
                      }}
                      className="absolute -bottom-1 left-0 w-full h-3 text-primary/50"
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M2 8 Q 50 1 100 6 T 198 5"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  </span>
                ) : (
                  w
                )}
              </motion.span>
            ))}
          </h1>

          <Reveal delay={0.7}>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Six outpatient practices across Accra and Kumasi, with thoughtful clinical care, calm spaces and a simpler way to plan your visit.
            </p>
          </Reveal>

          <Reveal delay={0.8} className="flex flex-wrap items-center gap-3">
            <MagneticButton to="/contact" primary>
              Plan your visit
            </MagneticButton>
            <MagneticButton to="/locations">
              <MessagesSquare className="w-5 h-5 text-primary" /> Find a clinic
            </MagneticButton>
          </Reveal>

          <Reveal delay={0.5}>
            <motion.div
              whileHover={{ y: -3 }}
              className="mt-6 rounded-3xl bg-card p-4 sm:p-6 shadow-soft flex items-center gap-3 sm:gap-5 max-w-md"
            >
              <div className="flex -space-x-3 shrink-0">
                {[doc1, doc2, doc3, doc4].map((d, i) => (
                  <motion.img
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    src={d.src}
                    alt=""
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full ring-2 ring-card object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1 text-foreground font-bold text-base">
                  4.8/5 <Star className="w-4 h-4 fill-primary text-primary shrink-0" />
                  <span className="text-muted-foreground font-normal text-sm ml-1">· 1,200+ reviews</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Trusted by patients across Ghana
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* RIGHT: image stack */}
        <Reveal delay={0.2} className="lg:col-span-6 relative">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] sm:aspect-[5/6] rounded-[2rem] overflow-hidden shadow-float"
            >
              <Image
                src={heroConsult}
                alt="Doctor and patient at Klaria Health"
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>

            {/* Verified card , sits just above Next-available on mobile, bottom-left on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -10 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              whileHover={{ y: -4 }}
              className="absolute bottom-10 left-1 sm:-bottom-5 sm:-left-6 glass-strong rounded-2xl p-3 sm:p-4 shadow-float flex items-center gap-3 max-w-[200px] sm:max-w-[220px]"
            >
              <div className="grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/15 text-primary shrink-0">
                <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
                  Connected care
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">
                  Six clinical practices
                </p>
              </div>
            </motion.div>

            {/* Live availability pill , top-right always */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.7 }}
              whileHover={{ y: -4 }}
              className="absolute -top-3 right-2 sm:-top-4 sm:-right-6 glass-strong rounded-full px-3 sm:px-4 py-2 sm:py-3 shadow-float"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-60" />
                  <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-primary" />
                </span>
                <p className="text-[11px] sm:text-xs font-semibold text-foreground whitespace-nowrap">
                  Accra · Kumasi
                </p>
              </div>
            </motion.div>

            {/* Plan a visit booking card , bottom on mobile too, but pushed below image, not overlapping verified */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              whileHover={{ y: -4, rotate: -1 }}
              className="absolute -bottom-12 right-2 sm:-bottom-8 sm:-right-8 glass-strong rounded-2xl p-3 sm:p-4 shadow-float w-[200px] sm:w-[220px]"
            >
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <CalendarCheck className="w-4 h-4 text-primary" />
                <p className="text-[11px] sm:text-xs font-semibold text-foreground">
                  Plan a visit
                </p>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {["09:00", "10:30", "14:30"].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 + i * 0.1 }}
                    className={`text-center text-[10px] sm:text-[11px] font-bold py-1.5 rounded-md ${i === 1 ? "bg-primary text-primary-foreground" : "bg-foreground/5 text-foreground"}`}
                  >
                    <VisitLink href={`/contact?time=${encodeURIComponent(t)}`} className="block">{t}</VisitLink>
                  </motion.div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-2">
                Choose a preferred time
              </p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- MAGNETIC BUTTON ---------- */
function MagneticButton({
  to,
  children,
  primary = false,
}: {
  to: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current!.getBoundingClientRect();
    setPos({
      x: (e.clientX - r.left - r.width / 2) * 0.25,
      y: (e.clientY - r.top - r.height / 2) * 0.25,
    });
  };
  const isHash = to.startsWith("#");
  const PageLink = to.startsWith("/contact") ? VisitLink : Link;
  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      {isHash ? (
        <a
          ref={ref}
          href={to}
          onMouseMove={onMove}
          className={`group relative inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold transition-colors overflow-hidden ${
            primary
              ? "bg-foreground text-background hover:bg-primary"
              : "bg-card text-foreground hover:bg-foreground hover:text-background"
          } shadow-soft`}
        >
          <span className="relative z-10 flex items-center gap-2">
            {children}
          </span>
          {primary && (
            <span className="relative z-10 grid place-items-center w-7 h-7 rounded-full bg-background/20 group-hover:bg-background/30 transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5 magnetic-arrow" />
            </span>
          )}
        </a>
      ) : (
        <PageLink
          ref={ref}
          href={to}
          onMouseMove={onMove}
          className={`group relative inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold transition-colors overflow-hidden ${
            primary
              ? "bg-foreground text-background hover:bg-primary"
              : "bg-card text-foreground hover:bg-foreground hover:text-background"
          } shadow-soft`}
        >
          <span className="relative z-10 flex items-center gap-2">
            {children}
          </span>
          {primary && (
            <span className="relative z-10 grid place-items-center w-7 h-7 rounded-full bg-background/20 group-hover:bg-background/30 transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5 magnetic-arrow" />
            </span>
          )}
        </PageLink>
      )}
    </motion.div>
  );
}

/* ---------- UNDERLINED accent (matches "reimagined" in hero) ---------- */
function Underlined({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block text-primary">
      {children}
      <svg
        aria-hidden
        className="absolute -bottom-1 left-0 w-full h-3 text-primary/50"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
      >
        <path
          d="M2 8 Q 50 1 100 6 T 198 5"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/* ---------- TRUST MARQUEE (upgraded) ---------- */
function TrustMarquee() {
  const items = [
    { name: "NHIS", icon: Shield },
    { name: "Private cover", icon: BadgeCheck },
    { name: "Corporate care", icon: Users },
    { name: "Direct payment", icon: Heart },
    { name: "Accra", icon: ShieldCheck },
    { name: "Kumasi", icon: Sparkles },
  ];
  const row = [...items, ...items];
  return (
    <section className="relative border-y border-border/60 bg-gradient-to-r from-surface/40 via-primary-soft/40 to-surface/40">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-muted-foreground font-semibold">
          More ways to access your care
        </p>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
      </Reveal>
      <div className="overflow-hidden py-6 sm:py-8 mask-fade-x pause-on-hover">
        <div className="flex gap-10 sm:gap-14 ticker whitespace-nowrap">
          {row.map((t, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 text-base sm:text-lg font-display font-semibold tracking-tight text-foreground/55 hover:text-primary transition-colors"
            >
              <t.icon className="w-5 h-5 text-primary/70" />
              {t.name}
              <span className="w-1 h-1 rounded-full bg-foreground/20" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SHOW DON'T TELL , 3-card showcase (Why Klaria) ---------- */
function ShowDontTell() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal className="max-w-3xl space-y-4 mb-12 sm:mb-16">
        <SectionEyebrow>Why Klaria</SectionEyebrow>
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
          Care that <Underlined>respects</Underlined> your time.
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl">
          From the first enquiry to the next follow-up, our approach is built around the things that make care easier to access and understand.
        </p>
      </Reveal>

      <ShowDontTellCards />

      {/* Quick value strip */}
      <div className="mt-5 grid sm:grid-cols-3 gap-4">
        {[
          {
            icon: Clock,
            t: "Respect for your time",
            b: "Plan a visit around your day.",
          },
          {
            icon: Stethoscope,
            t: "One care team",
            b: "Specialists collaborating, not siloed.",
          },
          {
            icon: Sparkles,
            t: "Modern technology",
            b: "Digital tools that support your care.",
          },
        ].map((it, i) => (
          <Reveal key={it.t} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-card p-5 shadow-soft flex items-center gap-4"
            >
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-soft text-primary shrink-0">
                <it.icon className="w-5 h-5" />
              </span>
              <div>
                <p className="font-bold text-foreground">{it.t}</p>
                <p className="text-sm text-muted-foreground">{it.b}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- ShowDontTell , three equal-sized cards ---------- */
function ShowDontTellCards() {
  return (
    <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
      {/* CARD 1 , calm space photo */}
      <Reveal>
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 250 }}
          className="group relative aspect-[4/5] h-full rounded-[1.75rem] overflow-hidden shadow-soft"
        >
          <Image
            src={whyCalm}
            alt="Calm modern clinic interior"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/15 to-transparent" />
          <motion.a
            whileHover={{ rotate: 45, scale: 1.1 }}
            href="/about"
            className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-background text-foreground shadow-float"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
          <div className="absolute bottom-5 left-5 right-5 text-background space-y-1">
            <div className="flex gap-2 mb-2">
              <span className="rounded-full bg-background/20 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                Calm
              </span>
              <span className="rounded-full bg-background/20 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                Quiet
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
              A calmer space to receive care.
            </p>
            <p className="text-sm text-background/80">
              Thoughtful surroundings and a more welcoming experience.
            </p>
          </div>
        </motion.div>
      </Reveal>

      {/* CARD 2 , cycling stat showcase */}
      <Reveal delay={0.1}>
        <CyclingStatCard />
      </Reveal>

      {/* CARD 3 , Expert care with portrait */}
      <Reveal delay={0.2}>
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 250 }}
          className="relative aspect-[4/5] h-full rounded-[1.75rem] overflow-hidden bg-card shadow-soft p-6 flex flex-col"
        >
          <motion.a
            whileHover={{ rotate: 45, scale: 1.1 }}
            href="/about"
            className="absolute top-4 right-4 grid place-items-center w-10 h-10 rounded-full bg-foreground text-background shadow-soft z-10"
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>

          <h3 className="font-display text-2xl font-bold text-foreground tracking-tight leading-tight">
            Expert Care
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-[14rem]">
            Six practices with a shared commitment to thoughtful care.
          </p>

          <div className="relative mt-4 -mx-6 -mb-6 flex-1 rounded-b-[1.75rem] overflow-hidden bg-primary-soft">
            <Image
              src={whyDoctor}
              alt="Healthcare professional"
              loading="lazy"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[110%] object-cover object-top"
            />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-foreground">
              <div>
                <p className="text-2xl font-extrabold tracking-tight">
                  6
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                  Practices
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold tracking-tight">
                  3
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                  Clinics
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Reveal>
    </div>
  );
}

/* ---------- Cycling stat card (auto-rotates 6 stats) ---------- */
const CYCLE_STATS = [
  {value:3,suffix:"",title:"Clinics in Ghana",body:"Two clinics in Accra and one in Kumasi."},
  {value:6,suffix:"",title:"Outpatient practices",body:"From Family Medicine to Cardiology, Dentistry and more."},
  {value:2,suffix:"",title:"Cities, one network",body:"Find care in Accra or Kumasi."},
  {value:2016,suffix:"",title:"Where our story began",body:"Founded in Accra, Ghana."},
  {value:2022,suffix:"",title:"Care made more accessible",body:"Introduced digital booking and our patient platform."},
  {value:2024,suffix:"",title:"Growing with our communities",body:"The first Klaria clinic outside Accra opened in Kumasi."},
];

function CyclingStatCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setI((p) => (p + 1) % CYCLE_STATS.length),
      4000,
    );
    return () => clearInterval(id);
  }, []);
  const stat = CYCLE_STATS[i];
  const next = () => setI((p) => (p + 1) % CYCLE_STATS.length);
  const prev = () =>
    setI((p) => (p - 1 + CYCLE_STATS.length) % CYCLE_STATS.length);
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250 }}
      className="relative aspect-[4/5] h-full rounded-[1.75rem] overflow-hidden bg-gradient-to-br from-primary via-[oklch(0.6_0.18_235)] to-[oklch(0.45_0.2_245)] text-primary-foreground p-6 sm:p-7 shadow-float"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/30 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/20 blur-3xl"
      />

      <div className="relative h-full flex flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="grid place-items-center w-11 h-11 rounded-2xl bg-background/20 backdrop-blur-md">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="rounded-full bg-background/15 backdrop-blur-md px-3 py-1.5 text-xs font-semibold">
            Our network
          </span>
        </div>

        <div className="space-y-3 min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <AnimatedStat value={stat.value} suffix={stat.suffix} />
              <p className="font-display font-bold text-lg sm:text-xl leading-tight">
                {stat.title}
              </p>
              <p className="text-primary-foreground/80 text-xs sm:text-sm leading-relaxed">
                {stat.body}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={prev}
              aria-label="Previous network fact"
              className="grid place-items-center w-9 h-9 rounded-full bg-background/15 backdrop-blur-md hover:bg-background/25 transition"
            >
              <ChevronDown className="w-4 h-4 rotate-90" />
            </button>
            <div className="flex items-center gap-1.5 flex-1 mx-3">
              {CYCLE_STATS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1 rounded-full transition-all ${idx === i ? "flex-[2] bg-background" : "flex-1 bg-background/30"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next network fact"
              className="grid place-items-center w-9 h-9 rounded-full bg-background/15 backdrop-blur-md hover:bg-background/25 transition"
            >
              <ChevronDown className="w-4 h-4 -rotate-90" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AnimatedStat({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const dur = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(eased * value);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const display =
    value % 1 !== 0 ? n.toFixed(1) : Math.round(n).toString();
  return (
    <p className="font-display text-5xl sm:text-6xl font-extrabold tracking-tighter leading-none">
      {display}
      <span className="text-background/70">{suffix}</span>
    </p>
  );
}

/* ---------- SERVICES HIGHLIGHT ---------- */
function ServicesHighlight() {
  const items = [
    {
      id:"dent",
      img: sDent,
      eyebrow: "Dentistry",
      title: "A gentler approach to dentistry.",
      body: "Preventive and restorative care, with time to understand your options.",
      icon: HeartPulse,
    },
    {
      id:"opt",
      img: sOpt,
      eyebrow: "Optometry",
      title: "See your world more clearly.",
      body: "Vision assessment, eye health checks and guidance on corrective care.",
      icon: Microscope,
    },
    {
      id:"phy",
      img: sPhy,
      eyebrow: "Physiotherapy",
      title: "Move better. Live better.",
      body: "Individual rehabilitation plans, movement support and agreed recovery goals.",
      icon: ShieldCheck,
    },
  ];
  return (
    <section id="story" className="bg-surface/60 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-20 sm:space-y-28">
        <Reveal className="max-w-2xl space-y-4">
          <SectionEyebrow>Specialties</SectionEyebrow>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Six practices. One connected network.
          </h2>
        </Reveal>
        {items.map((it, i) => (
          <div
            key={it.title}
            className={`grid lg:grid-cols-12 gap-8 lg:gap-14 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <Reveal className="lg:col-span-6" y={40}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-float"
              >
                <Image
                  src={it.img}
                  alt={it.eyebrow}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </motion.div>
            </Reveal>
            <Reveal
              delay={0.12}
              className="lg:col-span-6 space-y-5"
              y={i % 2 ? -30 : 30}
            >
              <div className="inline-flex items-center gap-2 text-primary font-semibold">
                <it.icon className="w-5 h-5" />{" "}
                <span className="text-sm uppercase tracking-widest">
                  {it.eyebrow}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
                {it.title}
              </h3>
              <p className="text-muted-foreground text-lg max-w-lg">
                {it.body}
              </p>
              <Link
                href={`/services?practice=${it.id}`}
                className="group inline-flex items-center gap-2 text-primary font-semibold"
              >
                Learn more <ArrowRight className="w-4 h-4 magnetic-arrow" />
              </Link>
            </Reveal>
          </div>
        ))}


      </div>
    </section>
  );
}

/* ---------- DOCTORS MARQUEE (in-action closeups, auto-slider) ---------- */
function DoctorsMarquee() {
  const team = [
    {
      img: act1,
      name: "Dr. Amara Anosike",
      role: "Family Medicine",
      years: 12,
    },
    { img: act2, name: "Dr. Jordan Pierce", role: "Dentistry", years: 9 },
    { img: act3, name: "Dr. Lin Hayashi", role: "Optometry", years: 7 },
    { img: act4, name: "Dr. Marcus Bell", role: "Physiotherapy", years: 11 },
    { img: act5, name: "Dr. Priya Shah", role: "Paediatrics", years: 8 },
  ];
  const row = [...team, ...team];

  return (
    <section className="py-20 sm:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-12 grid lg:grid-cols-12 gap-6 items-end">
        <Reveal className="lg:col-span-7 space-y-4">
          <SectionEyebrow>The people behind your care</SectionEyebrow>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
            Specialists you&apos;d recommend to your{" "}
            <Underlined>mother</Underlined>.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="text-muted-foreground text-lg">
            Care is a team effort. Get to know the people and practices behind it.
          </p>
        </Reveal>
      </div>

      {/* Auto sliding strip */}
      <div className="mask-fade-x pause-on-hover">
        <div className="flex gap-5 ticker-slow w-max">
          {row.map((d, i) => (
            <motion.article
              key={i}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="group relative w-[260px] sm:w-[320px] aspect-[4/5] rounded-[1.75rem] overflow-hidden shadow-soft shrink-0 bg-card"
            >
              <motion.img
                src={d.img.src}
                alt={`${d.role} specialist`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" />
              <Link href="/about" aria-label="Explore the Klaria care team" className="absolute top-4 right-4 grid place-items-center w-9 h-9 rounded-full bg-background/95 text-foreground opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="absolute bottom-5 left-5 right-5 text-background">
                <p className="text-xs font-semibold tracking-widest uppercase text-background/80">
                  {d.role}
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight leading-tight">
                  {d.name}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-background/85">
                  <span className="inline-flex items-center gap-1">
                    <Stethoscope className="w-3 h-3 text-primary" /> Specialist care
                  </span>
                  <span className="w-1 h-1 rounded-full bg-background/40" />
                  <span>Outpatient practice</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Reverse direction strip */}
      <div className="mask-fade-x mt-5 pause-on-hover">
        <div className="flex gap-5 ticker-reverse w-max">
          {[...row].reverse().map((d, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative w-[180px] sm:w-[220px] aspect-[5/3] rounded-2xl overflow-hidden shadow-soft shrink-0"
            >
              <Image
                src={d.img}
                alt=""
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover ${d.role === "Physiotherapy" ? "object-top" : ""}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <p className="absolute bottom-3 left-3 text-background text-sm font-semibold">
                {d.name.split(" ").slice(-1)[0]} · {d.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 flex justify-center">
        <Link
          href="/about"
          className="group inline-flex items-center gap-2 font-semibold text-foreground"
        >
          Meet the team{" "}
          <ArrowRight className="w-4 h-4 magnetic-arrow text-primary" />
        </Link>
      </Reveal>
    </section>
  );
}

/* ---------- TESTIMONIALS (premium feel) ---------- */
function Testimonials() {
  const reviews = [
    {
      name: "Anu Adeboye",
      role: "Optometry · 2 visits",
      quote:
        "I forgot what going to a clinic without anxiety felt like. Klaria changed that on the very first visit.",
      img: doc1,
      location: "Accra, GH",
    },
    {
      name: "Marcus Tan",
      role: "Physiotherapy · 6 weeks",
      quote:
        "They took the time to explain my recovery plan, checked in with me and made each follow-up feel reassuring.",
      img: doc2,
      location: "Accra, GH",
    },
    {
      name: "Shay Noah",
      role: "Family Dentistry",
      quote:
        "Calm, beautiful, modern. My kids ask to come back. That's a first.",
      img: doc3,
      location: "Kumasi, GH",
    },
  ];
  const [active, setActive] = useState(0);
  useEffect(() => {
  const interval = setInterval(() => {
    setActive((current) => (current + 1) % reviews.length);
  }, 5500);
  return () => clearInterval(interval);
}, [reviews.length]);
  const r = reviews[active];

  return (
    <section id="patient-stories" className="scroll-mt-24 py-20 sm:py-28 bg-gradient-to-b from-background via-primary-soft/30 to-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal className="lg:col-span-5 space-y-5">
          <SectionEyebrow>Patient stories</SectionEyebrow>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
            Loved by the people we <Underlined>care for</Underlined>.
          </h2>
          <div className="flex items-center gap-3 pt-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>

            <p className="text-muted-foreground text-sm">
              Words from the people we care for
            </p>
          </div>

          {/* Avatar selector */}
          <div className="flex items-center gap-2 pt-4">
            {reviews.map((rev, i) => (
              <motion.button
                key={i}
                aria-label={`Read ${rev.name}’s story`} aria-pressed={active === i}
                onClick={() => setActive(i)}
                whileHover={{ y: -3 }}
                className={`relative rounded-full overflow-hidden ring-2 transition-all ${active === i ? "ring-primary w-14 h-14" : "ring-transparent w-12 h-12 opacity-60 hover:opacity-100"}`}
              >
                <Image
                  src={rev.img}
                  alt={rev.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {active === i && <Users className="hidden" />}
              </motion.button>
            ))}
            <div className="ml-3 flex gap-2">
              <button
                aria-label="Previous patient story"
                onClick={() =>
                  setActive((active - 1 + reviews.length) % reviews.length)
                }
                className="grid place-items-center w-10 h-10 rounded-full bg-card shadow-soft text-foreground hover:bg-foreground hover:text-background transition"
              >
                <ChevronDown className="w-4 h-4 rotate-90" />
              </button>
              <button
                aria-label="Next patient story"
                onClick={() => setActive((active + 1) % reviews.length)}
                className="grid place-items-center w-10 h-10 rounded-full bg-card shadow-soft text-foreground hover:bg-foreground hover:text-background transition"
              >
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[2rem] bg-card p-8 sm:p-12 shadow-float overflow-hidden"
            >
              <Quote className="absolute top-8 right-8 w-20 h-20 text-primary/10" />
              <div className="relative">
                <p className="text-2xl sm:text-3xl font-display font-semibold text-foreground leading-snug tracking-tight text-balance">
                  &quot;{r.quote}&quot;
                </p>
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6">
                  <div className="flex items-center gap-4">
                    <Image
                      src={r.img}
                      alt={r.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-bold text-foreground text-base">
                        {r.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {r.role} · {r.location}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Floating stat chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="absolute -top-9 -left-3 sm:-left-5 glass-strong rounded-2xl px-4 py-3 shadow-float flex items-center gap-3"
          >
            <div className="grid place-items-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">The Klaria experience</p>
              <p className="font-bold text-foreground">Care with a human touch</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- BLOG GRID , 1 large + 3 small ---------- */
function BlogGrid() {
  const featured = {slug:"modern-clinics", ...POSTS["modern-clinics"]};
  const small = ["morning-routine", "eye-strain", "blood-pressure-visit"].map(slug=>({slug,...POSTS[slug]}));

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
        <div className="max-w-xl space-y-4">
          <SectionEyebrow>From the journal</SectionEyebrow>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-foreground text-balance leading-[0.95]">
            Tips worth slowing down for.
          </h2>
        </div>
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-soft hover:bg-foreground hover:text-background transition-colors"
        >
          View all <ArrowRight className="w-4 h-4 magnetic-arrow" />
        </Link>
      </Reveal>

      {/* Featured wide card */}
      <Reveal y={40}>
        <Link href={`/blog/${featured.slug}`}>
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="group relative overflow-hidden rounded-[2rem] aspect-[16/9] sm:aspect-[21/9] shadow-float"
          >
            <Image
              src={featured.img}
              alt={featured.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />

            <span className="absolute top-5 sm:top-7 left-5 sm:left-7 inline-flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-xs font-semibold text-foreground">
              Featured · {featured.cat}
            </span>

            <motion.div
              whileHover={{ rotate: 45 }}
              className="absolute top-5 sm:top-7 right-5 sm:right-7 grid place-items-center w-12 h-12 rounded-full bg-background text-foreground shadow-float"
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.div>

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-background">
              <div className="flex items-center gap-3 text-xs text-background/80 mb-3 font-semibold">
                <span>{featured.date}</span>
                <span className="w-1 h-1 rounded-full bg-background/50" />
                <span>{featured.read} read</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance max-w-3xl leading-[1.05]">
                {featured.title}
              </h3>
              <p className="mt-3 text-background/85 max-w-xl text-base sm:text-lg hidden sm:block">
                {featured.excerpt}
              </p>
            </div>
          </motion.article>
        </Link>
      </Reveal>

      {/* 3 smaller cards */}
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {small.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08} y={30}>
            <Link href={`/blog/${p.slug}`}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="group h-full rounded-[1.5rem] overflow-hidden bg-card shadow-soft hover:shadow-float transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={p.img.src}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full glass-strong px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground">
                    {p.cat}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-semibold">
                    <span>{p.date}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                    <span>{p.read} read</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground leading-tight tracking-tight text-balance group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read article{" "}
                    <ArrowRight className="w-4 h-4 magnetic-arrow" />
                  </span>
                </div>
              </motion.article>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = patientFaqs;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-surface/40 border-y border-border/60 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-5 space-y-5">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Questions, gently answered.
          </h2>
          <p className="text-muted-foreground text-lg">
            Can&apos;t find what you&apos;re looking for? Explore our clinic locations or plan a visit.
          </p>
        </Reveal>
        <div className="lg:col-span-7 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className={`rounded-2xl transition-colors ${isOpen ? "bg-card shadow-soft" : "bg-card/60 hover:bg-card"}`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="text-lg font-semibold text-foreground">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className={`grid place-items-center w-9 h-9 rounded-full shrink-0 ${isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="px-5 sm:px-8 py-16">
      <div className="relative overflow-hidden max-w-6xl mx-auto rounded-[2rem] bg-gradient-to-br from-primary to-[oklch(0.55_0.18_240)] text-primary-foreground p-8 sm:p-14">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-white/8 blur-3xl" />
        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionEyebrow>Take the first step</SectionEyebrow>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">Your healthier next chapter starts with a conversation.</h2>
            <p className="text-primary-foreground/85 text-lg max-w-md">Choose your clinic, find the practice you need and pick a date and time that works for you.</p>
            <ul className="grid gap-2 text-sm text-primary-foreground/90">
              <li className="flex gap-2 items-center"><BadgeCheck className="w-4 h-4" /> Three clinics across Ghana</li>
              <li className="flex gap-2 items-center"><BadgeCheck className="w-4 h-4" /> Six connected practices</li>
              <li className="flex gap-2 items-center"><BadgeCheck className="w-4 h-4" /> NHIS, private and corporate cover</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6"><QuickVisitPlanner /></Reveal>
        </div>
      </div>
    </section>
  );
}

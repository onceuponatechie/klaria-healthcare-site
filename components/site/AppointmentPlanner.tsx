"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VisitLink } from "@/components/site/VisitLink";
import { Calendar, BadgeCheck, Copy, ArrowLeft } from "lucide-react";
import { locations, practices } from "@/lib/clinic";
import { appointmentTimes, availableTimes } from "@/lib/availability";


type Day = { id: string; day: string; number: string; month: string; full: string };
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Africa/Accra" }).format(date);
function nextDates() {
  const now = new Date();
  return Array.from({ length: 4 }, (_, i): Day => {
    const day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i + 1, 12));
    return { id: day.toISOString().slice(0,10), day: format(day, { weekday: "short" }), number: format(day, { day: "numeric" }), month: format(day, { month: "short" }), full: format(day, { weekday: "short", day: "numeric", month: "short" }) };
  });
}
function useVisitDates() {
  const [dates, setDates] = useState<Day[]>([]);
  useEffect(() => {
    const id = window.setTimeout(() => setDates(nextDates()), 0);
    return () => window.clearTimeout(id);
  }, []);
  return dates;
}
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3";
const selectClass = "w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:border-primary";
const dateClass = (selected: boolean, compact = false) => compact
  ? `rounded-xl border px-4 py-3 text-sm font-semibold text-left transition-colors ${selected ? "border-primary text-primary bg-primary-soft" : "border-border text-foreground hover:border-primary/40"}`
  : `rounded-xl border px-3 py-3 text-left transition-all ${selected ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"}`;
const timeClass = (selected: boolean, available: boolean, ready: boolean, compact = false) =>
  `rounded-xl px-2 ${compact ? "py-2.5 text-xs" : "py-3 text-sm"} font-semibold transition-colors ${selected ? "bg-foreground text-background" : available ? "bg-secondary text-foreground hover:bg-primary-soft hover:text-primary" : ready ? "bg-secondary/40 text-muted-foreground/60 line-through cursor-not-allowed" : "bg-secondary/60 text-muted-foreground cursor-not-allowed"}`;

function DateChoices({ dates, value, onChange, compact = false }: { dates: Day[]; value: string; onChange: (value:string) => void; compact?: boolean }) {
  return <div className={compact ? "grid grid-cols-2 gap-3" : "grid grid-cols-2 sm:grid-cols-4 gap-2"}>
    {dates.length === 0 ? Array.from({length:4}, (_, i) => <div key={i} aria-hidden className={`rounded-xl bg-secondary animate-pulse ${compact ? "h-12" : "h-[82px]"}`}/>) : dates.map(d => {
      const selected = value === d.id;
      return <motion.button type="button" key={d.id} onClick={() => onChange(d.id)} aria-pressed={selected} aria-label={d.full} whileHover={{y:-2}} whileTap={{scale:0.98}} className={dateClass(selected, compact)}>
        {compact ? d.full : <><p className={`text-xs ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{d.day}</p><p className="text-lg font-bold">{d.number}</p><p className={`text-xs ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{d.month}</p></>}
      </motion.button>;
    })}
  </div>;
}
function TimeChoices({value,onChange,available,ready,compact=false}:{value:string;onChange:(value:string)=>void;available:string[];ready:boolean;compact?:boolean}) {
  return <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
    {appointmentTimes.map(t => {
      const isAvailable = available.includes(t);
      return <motion.button type="button" key={t} onClick={() => onChange(t)} disabled={!isAvailable} aria-label={ready && !isAvailable ? `${t}, unavailable` : t} aria-pressed={value===t && isAvailable} title={ready && !isAvailable ? "Unavailable" : undefined} whileHover={isAvailable?{scale:1.03}:undefined} whileTap={isAvailable?{scale:0.97}:undefined} className={timeClass(value===t && isAvailable,isAvailable,ready,compact)}>{t}</motion.button>;
    })}
  </div>;
}

function CareChoices({location,service,onLocation,onService,compact=false}:{location:string;service:string;onLocation:(value:string)=>void;onService:(value:string)=>void;compact?:boolean}) {
  return <div className="grid sm:grid-cols-2 gap-3">
    <label className="block min-w-0"><span className="block text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">Clinic</span><select required value={location} onChange={e=>onLocation(e.target.value)} className={`${selectClass} ${compact ? "text-sm !py-2.5" : ""}`}><option value="">Choose a clinic</option>{locations.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
    <label className="block min-w-0"><span className="block text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">Practice</span><select required value={service} onChange={e=>onService(e.target.value)} className={`${selectClass} ${compact ? "text-sm !py-2.5" : ""}`}><option value="">Choose a practice</option>{practices.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
  </div>;
}
function slotLabel(location:string,service:string,date:string,time:string) {
  return !location?"Choose a clinic":!service?"Choose a practice":!date?"Pick a date":!time?"Pick a time":"Review visit details";
}

export function QuickVisitPlanner() {
  const dates = useVisitDates();
  const [location,setLocation] = useState("");
  const [service,setService] = useState("");
  const [date,setDate] = useState("");
  const [time,setTime] = useState("");
  const available = availableTimes(location,service,date);
  const ready = available.includes(time);
  return <div className="rounded-2xl bg-background/95 text-foreground p-6 shadow-float">
    <p className="font-display font-semibold text-foreground/80 mb-4">Plan your visit online</p>
    <div className="space-y-4">
      <CareChoices location={location} service={service} onLocation={value=>{setLocation(value);setTime("");}} onService={value=>{setService(value);setTime("");}} compact />
      <fieldset><legend className={labelClass}>Choose a date</legend><DateChoices dates={dates} value={date} onChange={value=>{setDate(value);setTime("");}} compact /></fieldset>
      <fieldset><legend className={labelClass}>Available times</legend><TimeChoices value={time} onChange={setTime} available={available} ready={Boolean(location&&service&&date)} compact /></fieldset>
      {ready ? <VisitLink loadingLabel="Opening visit details…" href={`/contact?location=${encodeURIComponent(location)}&service=${encodeURIComponent(service)}&date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}`} className="block w-full rounded-xl py-3 text-center font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Continue to visit details</VisitLink> :
        <button type="button" disabled className="block w-full rounded-xl py-3 text-center font-semibold bg-primary/40 text-primary-foreground/60 cursor-not-allowed">{slotLabel(location,service,date,time)}</button>}
    </div>
    <p className="mt-3 text-xs text-muted-foreground text-center">Times subject to clinic confirmation</p>
  </div>;
}

type Props = { initialService?: string; initialLocation?: string; initialDate?: string; initialTime?: string };
export function AppointmentPlanner({ initialService, initialLocation, initialDate, initialTime }: Props) {
  const dates = useVisitDates();
  const [location,setLocation] = useState(locations.some(l=>l.id===initialLocation) ? initialLocation! : "");
  const [service,setService] = useState(practices.some(s=>s.id===initialService) ? initialService! : "");
  const [date,setDate] = useState(initialDate ?? "");
  const [time,setTime] = useState(initialTime ?? "");
  const [review,setReview] = useState(false);
  const [copied,setCopied] = useState(false);
  const selectedDay = dates.find(d => d.id===date);
  const locationName = locations.find(l=>l.id===location)?.name;
  const practice = practices.find(s=>s.id===service)?.name;
  const available = availableTimes(location,service,selectedDay?.id ?? "");
  const canReview = Boolean(selectedDay && available.includes(time));
  const summary = `Visit preferences\nClinic: ${locationName}\nPractice: ${practice}\nDate: ${selectedDay?.full}\nTime: ${time}\nPending clinic confirmation.`;
  return <div id="appointment" className="rounded-3xl bg-card border border-border p-7 sm:p-8 shadow-soft">
    <div className="flex items-center gap-3 mb-6">
      <span className="grid place-items-center w-11 h-11 rounded-xl bg-primary text-primary-foreground"><Calendar className="w-5 h-5" /></span>
      <div><h2 className="text-2xl font-bold text-foreground">Plan your visit online</h2><p className="text-sm text-muted-foreground">Choose your clinic, practice, date and time</p></div>
    </div>
    <AnimatePresence mode="wait">{review ? <motion.div key="review" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="py-10 text-center space-y-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-soft text-primary mx-auto"><BadgeCheck className="w-8 h-8"/></div>
      <p className="font-display font-bold text-2xl text-foreground">Your preferences are ready.</p>
      <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed"><span className="font-semibold text-foreground">{selectedDay?.full} at {time}</span><br/>{practice} · {locationName}</p>
      <p className="text-sm text-muted-foreground max-w-sm mx-auto">Your selected time is a preference, not a reservation. No request has been sent; confirm arrangements with the clinic.</p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
        <button type="button" onClick={() => {navigator.clipboard.writeText(summary).then(()=>setCopied(true)).catch(()=>setCopied(false));}} className="rounded-xl bg-primary text-primary-foreground px-5 py-3 font-semibold text-sm inline-flex gap-2 items-center"><Copy className="w-4 h-4"/>{copied?"Copied":"Copy preferences"}</button>
        <button type="button" onClick={() => {setReview(false);setCopied(false);}} className="rounded-xl border border-border px-5 py-3 text-sm font-semibold inline-flex gap-2 items-center"><ArrowLeft className="w-4 h-4"/>Edit preferences</button>
      </div>
    </motion.div> : <motion.form key="form" onSubmit={e=>{e.preventDefault();if(canReview)setReview(true);}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-5">
      <CareChoices location={location} service={service} onLocation={value=>{setLocation(value);setTime("");}} onService={value=>{setService(value);setTime("");}} />
      <fieldset><legend className={labelClass}>Choose a date</legend><DateChoices dates={dates} value={date} onChange={value=>{setDate(value);setTime("");}}/></fieldset>
      <fieldset><legend className={labelClass}>Available times</legend><TimeChoices value={time} onChange={setTime} available={available} ready={Boolean(location&&service&&selectedDay)}/></fieldset>
      <motion.button type="submit" disabled={!canReview} whileHover={canReview?{scale:1.02}:undefined} whileTap={canReview?{scale:0.98}:undefined} className={`w-full rounded-2xl py-4 font-semibold transition-colors ${canReview ? "bg-primary text-primary-foreground shadow-glass hover:bg-primary/90 cursor-pointer" : "bg-primary/40 text-primary-foreground/60 cursor-not-allowed"}`}>{canReview?"Review visit preferences":slotLabel(location,service,selectedDay?.id??"",available.includes(time)?time:"")}</motion.button>
      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground text-center"><BadgeCheck className="w-4 h-4 text-primary shrink-0"/>Times subject to clinic confirmation</p>
    </motion.form>}</AnimatePresence>
  </div>;
}

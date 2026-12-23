"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, ChevronDown, ClipboardCopy, Headset, HeartPulse, MessageCircle, Phone, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { answerReceptionist, welcomeReply, type ChatContext, type Reply } from "@/lib/receptionist";
import { MAX_HISTORY_TURNS, protectedReply, safeForHistory, type ConversationTurn } from "@/lib/receptionist-conversation";

type Message = { id: number; role: "assistant"; reply: Reply } | { id: number; role: "visitor"; text: string };

const first: Message = {id:0,role:"assistant",reply:welcomeReply};
const MAX_LENGTH = 400;
const MAX_MESSAGES = 41;

function HandoffCard({handoff}:{handoff:NonNullable<Reply["handoff"]>}) {
  const [copied,setCopied] = useState(false);
  const [copyError,setCopyError] = useState(false);
  const details = `Klaria reception enquiry\nClinic: ${handoff.clinic}\nPractice: ${handoff.practice}\nReason: ${handoff.reason}\nNot submitted.`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true); setCopyError(false);
    } catch {setCopyError(true);}
  }
  return <div className="mt-3 rounded-2xl border border-border bg-white p-3.5 space-y-3">
    <div className="flex items-center gap-2.5">
      <span className="rounded-xl bg-primary-soft text-primary grid place-items-center w-9 h-9 shrink-0"><Headset className="w-5 h-5" /></span>
      <div className="min-w-0"><p className="font-bold text-sm">Klaria reception team</p><p className="text-[11px] text-muted-foreground">Your enquiry is ready</p></div>
    </div>
    <div className="rounded-xl bg-primary-soft/60 px-3 py-2.5 text-xs leading-relaxed text-foreground">Live reception is not connected yet. Your enquiry has not been sent.</div>
    <dl className="space-y-1.5 border-t border-border pt-2.5 text-xs">
      <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Clinic</dt><dd className="font-semibold text-right">{handoff.clinic}</dd></div>
      <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Practice</dt><dd className="font-semibold text-right">{handoff.practice}</dd></div>
      <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Reason</dt><dd className="font-semibold text-right">{handoff.reason}</dd></div>
    </dl>
    <button type="button" onClick={copy} className="w-full flex items-center justify-center gap-2 rounded-xl bg-foreground text-background py-2.5 text-xs font-semibold hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
      {copied ? <Check className="w-4 h-4"/> : <ClipboardCopy className="w-4 h-4"/>}{copied ? "Copied" : "Copy enquiry for reception"}
    </button>
    {copyError && <p role="status" className="text-xs text-muted-foreground">Couldn&apos;t copy automatically. You can select the details above.</p>}
  </div>
}

export function KlariaChat() {
  const [open,setOpen] = useState(false);
  const [messages,setMessages] = useState<Message[]>([first]);
  const [draft,setDraft] = useState("");
  const [responding,setResponding] = useState(false);
  const [conversation,setConversation] = useState<ChatContext>({});
  const [liveUnavailable,setLiveUnavailable] = useState(false);
  const history = useRef<ConversationTurn[]>([]);
  const request = useRef<AbortController|null>(null);
  const requestSequence = useRef(0);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const reduceMotion=useReducedMotion();

  useEffect(() => {
    return () => {
      if(timer.current)clearTimeout(timer.current);
      request.current?.abort();
      // Invalidate the latest request; this ref is a sequence number, not a DOM node.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      requestSequence.current++;
    };
  },[]);

  useEffect(() => {
    if (!open) return;
    const area=list.current;
    if (area) area.scrollTo({top:area.scrollHeight,behavior:reduceMotion?"instant":"smooth"});
  },[messages,responding,open,reduceMotion]);

  function submit(value:string, quickReply = false) {
    const message=value.trim().slice(0,MAX_LENGTH);
    if(!message || pending.current) return;
    const fallback=answerReceptionist(message,conversation);
    const protectedAnswer=protectedReply(message,conversation,fallback);
    const visitorMessage:Message={id:nextId.current++,role:"visitor",text:message};
    setMessages(prev=>[...prev.slice(-(MAX_MESSAGES-1)),visitorMessage]);
    setDraft("");
    setResponding(true);
    pending.current=true;
    const sequence=++requestSequence.current;
    const deliver=(answer:Reply)=>{
      if(sequence!==requestSequence.current)return;
      setConversation(answer.context);
      setMessages(prev=>[...prev.slice(-(MAX_MESSAGES-1)),{id:nextId.current++,role:"assistant",reply:answer}]);
      if(!answer.localOnly && !answer.urgent && !answer.handoff && safeForHistory(message,answer.text)){
        history.current=[...history.current,{question:message,answer:answer.text}].slice(-MAX_HISTORY_TURNS);
      }
      setResponding(false);
      pending.current=false;
      timer.current=null;
      request.current=null;
    };
    if(protectedAnswer?.urgent){deliver(protectedAnswer);return;}
    const minimumDelay = new Promise<void>(resolve=>{timer.current=setTimeout(resolve,2000);});
    const finish=(answer:Reply)=>{
      if(sequence!==requestSequence.current)return;
      if(answer.urgent){if(timer.current)clearTimeout(timer.current);deliver(answer);}
      else void minimumDelay.then(()=>deliver(answer));
    };
    // Emergency, clinical/privacy and human handoff requests never leave the browser.
    // Suggested replies and routing shortcuts also preserve the deterministic flow.
    if(protectedAnswer || quickReply){finish(protectedAnswer??fallback);return;}
    const controller=new AbortController();
    request.current=controller;
    const timeout=window.setTimeout(()=>controller.abort(),16000);
    void (async()=>{
      try {
        const result=await fetch("/api/receptionist",{
          method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({question:message,context:conversation,history:history.current}),
          signal:controller.signal,
        });
        if(!result.ok)throw new Error("Live chat unavailable");
        const data=await result.json() as {reply?:Reply;source?:"live"|"local";reason?:string};
        if(sequence!==requestSequence.current)return;
        if(!data.reply||typeof data.reply.text!=="string"||!data.reply.context)throw new Error("Invalid reply");
        setLiveUnavailable(data.source!=="live" && data.reason!=="protected");
        finish(data.reply);
      }catch{
        if(sequence===requestSequence.current){setLiveUnavailable(true);finish(fallback);}
      }finally{window.clearTimeout(timeout);}
    })();
  }

  function restart() {
    if(timer.current) clearTimeout(timer.current);
    timer.current=null;
    requestSequence.current++;
    request.current?.abort();
    request.current=null;
    history.current=[];
    pending.current=false;
    nextId.current=1;
    setMessages([first]);
    setDraft("");
    setConversation({});
    setLiveUnavailable(false);
    setResponding(false);
    input.current?.focus();
  }

  const latest=messages.at(-1);
  const activeReply=latest?.role==="assistant"?latest.reply:undefined;

  return <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[60]">
      <Dialog.Trigger asChild>
        <motion.button type="button" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} whileHover={{scale:1.06}} whileTap={{scale:0.94}}
          className="grid place-items-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary text-primary-foreground shadow-float ring-4 ring-white/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          aria-label={open?"Close Klaria chat":"Chat with Klaria"}>
          {open?<X className="w-7 h-7"/>:<MessageCircle className="w-7 h-7"/>}
        </motion.button>
      </Dialog.Trigger>
    </div>
    <AnimatePresence>
      {open && <Dialog.Portal forceMount>
        <Dialog.Content
          onOpenAutoFocus={e=>{e.preventDefault();title.current?.focus();}}
          onInteractOutside={e=>e.preventDefault()}
          asChild
        >
          <motion.section
            initial={{opacity:0,y:16,scale:0.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:0.98}} transition={{duration:0.2}}
            className="fixed z-[70] inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-[6.5rem] sm:right-7 w-auto sm:w-[402px] h-[min(650px,calc(100dvh-1.5rem))] sm:h-[min(640px,calc(100dvh-7.5rem))] flex flex-col overflow-hidden rounded-[1.7rem] border border-border bg-card shadow-float isolate focus:outline-none"
          >
            <header className="bg-foreground text-background px-4 sm:px-5 py-4 flex items-center gap-3 shrink-0">
              <div className="w-11 h-11 shrink-0 grid place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glass"><HeartPulse className="w-6 h-6"/></div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <Dialog.Title ref={title} tabIndex={-1} className="font-bold text-base tracking-tight leading-tight outline-none">Klaria care desk</Dialog.Title>
                <Dialog.Description className="text-xs text-background/75 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-teal"/>Virtual receptionist</Dialog.Description>
              </div>
              <button type="button" onClick={restart} aria-label="Start a new conversation" title="Start a new conversation" className="grid place-items-center w-9 h-9 rounded-full hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><RotateCcw className="w-4 h-4"/></button>
              <Dialog.Close asChild><button type="button" aria-label="Minimise chat" title="Minimise chat" className="grid place-items-center w-9 h-9 rounded-full hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><ChevronDown className="w-5 h-5"/></button></Dialog.Close>
            </header>
            <div className="bg-primary-soft/70 border-b border-border px-4 py-2 text-[11px] leading-relaxed text-muted-foreground">
              Ask me anything about Klaria, its services or visits. General questions may be processed by AI. Please don&apos;t share personal or medical details.
            </div>
            <div ref={list} data-lenis-prevent role="log" aria-label="Conversation with Klaria" aria-live="polite" aria-relevant="additions" className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-surface px-4 py-5 space-y-4">
              {messages.map(message => message.role === "visitor"
                ? <div key={message.id} className="flex justify-end"><p className="max-w-[87%] bg-primary-soft text-foreground border border-primary/15 rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{message.text}</p></div>
                : <div key={message.id} className="flex items-start gap-2.5">
                    <span className="grid place-items-center w-7 h-7 shrink-0 mt-0.5 rounded-full bg-primary-soft text-primary" aria-hidden><HeartPulse className="w-4 h-4"/></span>
                    <div className="min-w-0 w-full max-w-[calc(100%-2.375rem)]">
                      <p className="text-[10px] tracking-wide text-muted-foreground font-semibold mb-1.5">Klaria</p>
                      <div className="bg-white border border-border rounded-2xl rounded-tl-sm px-3.5 py-3 text-foreground text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{message.reply.text}</div>
                      {message.reply.actions?.length ? <div className="mt-2 flex flex-col gap-1.5">{message.reply.actions.map(action=>action.href.startsWith("tel:") ? <a key={action.href} href={action.href} className="flex items-center justify-between gap-3 rounded-xl bg-foreground text-background px-3 py-2.5 text-xs font-semibold hover:bg-foreground/90">{action.label}<Phone className="w-3.5 h-3.5 shrink-0" /></a> : <Link key={action.href+action.label} href={action.href} onClick={()=>setOpen(false)} className="flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-white px-3 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors">{action.label}<ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-primary" /></Link>)}</div> : null}
                      {message.reply.handoff && <HandoffCard handoff={message.reply.handoff}/>}
                    </div>
                  </div>
              )}
              {responding && <div role="status" className="flex items-center gap-2.5"><span className="grid place-items-center w-7 h-7 shrink-0 rounded-full bg-primary-soft text-primary"><HeartPulse className="w-4 h-4"/></span><div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-border bg-white px-3.5 py-2.5"><span aria-hidden className="flex items-center gap-1">{[0,1,2].map(i=><span key={i} className="w-1.5 h-1.5 rounded-full bg-primary/70 motion-safe:animate-bounce" style={{animationDelay:`${i * 150}ms`,animationDuration:"900ms"}} />)}</span><span className="sr-only">Preparing a reply…</span></div></div>}
              {!responding && activeReply?.suggestions?.length ? <div className="pl-9 flex flex-wrap gap-1.5" aria-label="Suggested replies">
                {activeReply.suggestions.map(s=><button type="button" key={s} onClick={()=>submit(s,true)} className="border border-primary/25 rounded-full bg-white px-3 py-1.5 text-xs leading-5 font-semibold text-foreground hover:border-primary hover:text-primary hover:bg-primary-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{s}</button>)}
              </div>:null}
            </div>
            <footer className="shrink-0 bg-card border-t border-border px-4 pt-2.5 pb-3 space-y-2">
              <div className="flex justify-between gap-2 items-center">
                <button type="button" onClick={()=>submit("Talk to a person",true)} disabled={responding} className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:underline disabled:opacity-60"><Headset className="w-4 h-4 text-primary"/>Talk to a person</button>
                <a href="tel:112" className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:underline"><Phone className="w-3 h-3 shrink-0" />Emergency? Call 112 (Ghana)</a>
              </div>
              <form onSubmit={e=>{e.preventDefault();submit(draft);}} className="rounded-2xl border border-border focus-within:border-primary/40 flex items-center gap-2 pl-3 pr-1.5 py-1.5 bg-background">
                <input ref={input} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={MAX_LENGTH} placeholder="Type your question…" aria-label="Your message" autoComplete="off" className="klaria-chat-input min-w-0 flex-1 bg-transparent text-[16px] sm:text-sm py-2 outline-none placeholder:text-muted-foreground" />
                <button type="submit" disabled={!draft.trim()||responding} aria-label="Send message" className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-foreground text-background hover:bg-foreground/90 disabled:bg-secondary disabled:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"><ArrowUp className="w-5 h-5"/></button>
              </form>
              <p className="text-[10px] text-center text-muted-foreground leading-tight">{liveUnavailable ? "Live replies unavailable · Basic assistance" : "Automated replies · General enquiries only"}</p>
            </footer>
          </motion.section>
        </Dialog.Content>
      </Dialog.Portal>}
    </AnimatePresence>
  </Dialog.Root>
}

// Shared, bounded conversation contract. No model-generated URLs or appointments.
import { locations, practices } from "./clinic";
import { answerReceptionist, type ChatContext, type Reply } from "./receptionist";

export type ConversationTurn = { question: string; answer: string };
export const MAX_QUESTION_LENGTH = 400;
export const MAX_HISTORY_TURNS = 3;
export type ConversationRequest = { question: string; context: ChatContext; history: ConversationTurn[] };
const locationsById = new Set<string>(locations.map(l=>l.id));
const practicesById = new Set<string>(practices.map(p=>p.id));
const topics = ["booking","locations","practice","coverage","fees","handoff","hours","general"] as const;
const pendingOptions = ["practice","location","planner","handoff"] as const;
function record(v:unknown): Record<string,unknown> { return v && typeof v==="object" && !Array.isArray(v) ? v as Record<string,unknown> : {}; }

export function safeContext(input:unknown): ChatContext {
  const v=record(input);
  return {
    ...(typeof v.location==="string"&&locationsById.has(v.location)?{location:v.location as ChatContext["location"]}:{}),
    ...(typeof v.practice==="string"&&practicesById.has(v.practice)?{practice:v.practice as ChatContext["practice"]}:{}),
    ...(topics.includes(v.topic as typeof topics[number])?{topic:v.topic as ChatContext["topic"]}:{}),
    ...(pendingOptions.includes(v.pending as typeof pendingOptions[number])?{pending:v.pending as ChatContext["pending"]}:{}),
  };
}

// This filter catches common sensitive disclosures. It is deliberately conservative,
// but not a guarantee that every identifying or medical detail can be detected.
const personalDetails = /(?:\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|(?:\+?\d[\s().-]*){7,}|\b(?:my name is|my (?:full name|phone|number|email|address|date of birth|dob|patient id|medical record|insurance number|nhis number)|i live at|born on|passport number|ghana card|national id|hospital number)\b)/i;
const clinicalDetails = /\b(?:diagnos(?:e|ed|is)|medication|prescription|dosage|dose|lab (?:result|report)|test result|medical report|symptoms?|treatment for|what (?:drug|medicine)|blood pressure (?:is|reading)|(?:i|he|she|we|they|my (?:child|son|daughter|baby|mother|father|partner)) (?:have|has|had|am|is|are|was|were|feel|feels|felt|suffer|suffers|take|takes)\s+(?:been\s+)?(?:diagnosed|sick|ill|unwell|weak|dizzy|bleeding|vomiting|pregnant|diabetic|hypertensive|diabetes|hypertension|cancer|asthma|a (?:fever|headache|rash|cough|pain|condition)|pain|fever|nausea|an infection)|(?:hurts|aching|ache|swollen|fainted|vomit(?:ing)?|bleeding|pain in|shortness of breath|panic attack|self harm|self-harm))\b/i;
const urgentDetails = /\b(?:can't breathe|cant breathe|cannot breathe|not breathing|fainted|passed out|severe bleeding|choking|severe injury|heart attack|stroke|overdose|suicid(?:al|e)|kill myself|hurt myself|self[- ]harm)\b/i;
export function protectedReply(question:string,context:ChatContext,base=answerReceptionist(question,context)): Reply|undefined {
  if (base.urgent) return base;
  if(urgentDetails.test(question)) return answerReceptionist("medical emergency",context);
  if(personalDetails.test(question)) return {text:"For your privacy, please leave out names, contact information, identification numbers and other personal details. You can ask the same question in general terms, and I’ll help with Klaria’s services or visit planning.",context,localOnly:true,suggestions:["Plan a visit","Find a clinic","Talk to a person"]};
  if(base.localOnly || base.handoff) return base;
  if(clinicalDetails.test(question)) return answerReceptionist("Can you assess my symptoms?",context);
}
export function safeForHistory(question:string,answer:string):boolean {
  return !!question.trim() && !protectedReply(question,{}) && !personalDetails.test(answer) && !clinicalDetails.test(answer);
}
export function parseConversationRequest(value:unknown):ConversationRequest|null {
  const v=record(value);
  if(typeof v.question!=="string"||!v.question.trim()||v.question.length>MAX_QUESTION_LENGTH) return null;
  const history=Array.isArray(v.history)?v.history.slice(-MAX_HISTORY_TURNS).flatMap((item:unknown)=>{
    const row=record(item);
    if(typeof row.question!=="string"||typeof row.answer!=="string")return [];
    const question=row.question.slice(0,MAX_QUESTION_LENGTH),answer=row.answer.slice(0,700);
    return safeForHistory(question,answer)?[{question,answer}]:[];
  }):[];
  return {question:v.question.trim(),context:safeContext(v.context),history};
}

// The local receptionist is deliberately limited to site information and
// non-clinical navigation. It also supplies the safe offline fallback for live chat.
import { locations, practices } from "./clinic";

type PracticeId = (typeof practices)[number]["id"];
type LocationId = (typeof locations)[number]["id"];
type Topic = "booking" | "locations" | "practice" | "coverage" | "fees" | "handoff" | "hours" | "general";
export type ChatContext = {
  location?: LocationId;
  practice?: PracticeId;
  topic?: Topic;
  pending?: "practice" | "location" | "planner" | "handoff";
};
export type ChatAction = { label: string; href: string };
export type Reply = {
  text: string;
  context: ChatContext;
  suggestions?: string[];
  actions?: ChatAction[];
  handoff?: { clinic: string; practice: string; reason: string };
  urgent?: boolean;
  localOnly?: boolean;
};

const practicePatterns: Record<PracticeId, RegExp> = {
  fam: /\b(family medicine|family doctor|general (practitioner|practice|doctor|medicine|checkup)|check[- ]?ups?|routine (check|visit)|gp|primary care)\b/,
  ped: /\b(pa?ediatr(?:ic|ics|ician|icians)|children|child|kids?|baby|infant|toddler)\b/,
  car: /\b(cardiolog(?:y|ist|ists)|heart health|heart specialist|blood pressure review|hypertension (review|care))\b/,
  dent: /\b(dentistry|dentist|dental|teeth|tooth|oral health)\b/,
  opt: /\b(optometr(?:y|ist|ists)|eye (check|test|exam|care|doctor|clinic)|vision|glasses|contact lenses)\b/,
  phy: /\b(physio(?:therapy|therapist|therapists)?|physical therapy|rehabilitation|mobility)\b/,
};
const locationPatterns: Record<LocationId, RegExp> = {
  "accra-1": /\b(cantonments?|flagship)\b/,
  "accra-2": /\b(east legon|legon)\b/,
  "kumasi": /\b(kumasi|nhyiaeso|ashanti)\b/,
};
export const brandKnowledge = {
  overview: "Klaria is a Ghanaian outpatient healthcare network founded in Accra in 2016. Its approach is to make healthcare easier to access, understand and navigate, with time to listen, clear information, thoughtful spaces and coordinated follow-up.",
  mission: "Healthcare you'd recommend to your closest friend. Care should fit everyday life, with more human conversations, clarity about practical arrangements and continuity beyond the first visit.",
  values: ["Empathy first", "Quiet innovation", "Radical transparency", "Safety as a craft", "Whole-person care", "Joy in healing"],
  practiceTopics: {
    fam: ["Routine health consultations", "Preventive care and wellness visits", "Ongoing condition reviews", "Appropriate specialist referrals"],
    ped: ["Child health consultations", "Growth and development reviews", "Preventive child health visits", "Parent and caregiver guidance"],
    car: ["Blood pressure reviews", "Cardiovascular health consultations", "Clinician-led assessment and follow-up", "Ongoing care coordination"],
    dent: ["Routine dental checks", "Preventive oral care", "Assessment of dental concerns", "Restorative treatment discussions"],
    opt: ["Vision assessments", "Routine eye health checks", "Corrective lens discussions", "Appropriate eye care referrals"],
    phy: ["Mobility and movement assessments", "Individual rehabilitation planning", "Support for recovery and function", "Progress reviews"],
  },
  listedTeam: [
    {name:"Dr. Akosua Mensah",practice:"Family Medicine"},
    {name:"Dr. Adaeze Okafor",practice:"Paediatrics"},
    {name:"Dr. Kofi Addo",practice:"Cardiology"},
    {name:"Dr. Abena Osei",practice:"Dentistry"},
    {name:"Dr. Henrik Lange",practice:"Optometry"},
    {name:"Dr. Kwame Owusu",practice:"Physiotherapy"},
  ],
  organisations: "Corporate outpatient care, continuing care programme design and healthcare partnerships (employers, providers, insurers and benefits partners). Agree eligible services, scope, capacity, coverage and referral responsibilities before delivery. Hypertension is a continuing-care programme area in development; no active programme or outcome is guaranteed. Clinical decisions and individual patient information stay separate from employer reporting; agree aggregate service-level reporting separately.",
  visitExperience: "Choose a location, practice and preferred visit time, have a conversation with a practitioner and understand the next steps, follow-up and practical arrangements. The site helps prepare visit preferences; it does not reserve appointments.",
} as const;
const generalSuggestions = ["About Klaria", "Our specialties", "Plan a visit", "Find a clinic", "Insurance & fees"];
const locationSuggestions = locations.map(l => l.name.replace("Klaria ", ""));
const practiceSuggestions = practices.map(p => p.name);
export const welcomeReply: Reply = {
  text: "Hi there! Welcome to Klaria. 👋\n\nI'm your virtual receptionist. Ask me about Klaria, the care we offer, finding a clinic or planning your visit. What would you like to know?",
  context: {},
  suggestions: generalSuggestions,
};
const clean = (s: string) => s.toLowerCase().replace(/[’‘']/g,"").replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim();
const match = (s: string, pattern: RegExp) => pattern.test(s);
const findPractice = (s: string) => practices.find(p => practicePatterns[p.id].test(s));
const findLocation = (s: string) => locations.find(l => locationPatterns[l.id].test(s));
const topicAction = (context: ChatContext): ChatAction => {
  const params = new URLSearchParams();
  if (context.location) params.set("location", context.location);
  if (context.practice) params.set("service", context.practice);
  return {label: "Open visit planner", href: "/contact" + (params.size ? "?" + params.toString() : "")};
};
function makeReply(text: string, context: ChatContext, suggestions?: string[], actions?: ChatAction[]): Reply {
  return { text, context, ...(suggestions?.length ? {suggestions} : {}), ...(actions?.length ? {actions} : {}) };
}
function book(context: ChatContext): Reply {
  const p = practices.find(x => x.id === context.practice);
  const l = locations.find(x => x.id === context.location);
  if (!p) return makeReply(
    l ? `Of course. Let's plan your visit at ${l.name}. Which practice would you like to visit?` : "Of course. Let's start with the type of care you’re looking for. Which practice would you like to visit?",
    {...context, topic:"booking", pending:"practice"}, [...practiceSuggestions, "I'm not sure"], [{label:"Browse all practices",href:"/services"}]);
  if (!l) return makeReply(
    `Great, ${p.name}. Which clinic is most convenient for you? There are two in Accra and one in Kumasi.`,
    {...context, topic:"booking", pending:"location"}, locationSuggestions, [{label:"See all clinics",href:"/locations"}]);
  return makeReply(
    `I've got it: ${p.name} at ${l.name}. You can choose a preferred date and time in the visit planner. It will open with those choices already filled in.\n\nYour preference is not a confirmed appointment.`,
    {...context, topic:"booking", pending:"planner"}, ["Insurance & fees","What should I bring?","Talk to a person"], [topicAction(context)]);
}
function locationsReply(s: string, context: ChatContext): Reply {
  const l = locations.find(x => x.id === context.location);
  if (l && !match(s, /\b(all|other|every|list|three)\b/) && !(s.includes("accra") && l.city !== "Accra")) {
    return makeReply(`${l.name} is in ${l.district}, ${l.city}. Our locations page has its address and a neighbourhood map.\n\nWould you like to plan a visit there?`,
      {...context, topic:"locations", pending:"planner"}, ["Yes, plan a visit","Opening hours","Other clinics"], [{label:"View clinic locations",href:"/locations"},topicAction(context)]);
  }
  const accraOnly = /\baccra\b/.test(s) && !/\bkumasi\b/.test(s);
  return makeReply(
    accraOnly ? "We have two clinics in Accra: Klaria Cantonments and Klaria East Legon. Which neighbourhood is easier for you?"
      : "Klaria has three clinics in Ghana: Cantonments and East Legon in Accra, and Nhyiaeso in Kumasi. Which would you like to know more about?",
    {...context, location:undefined, topic:"locations", pending:undefined}, accraOnly ? ["Cantonments","East Legon"] : locationSuggestions, [{label:"Explore locations",href:"/locations"}]);
}
function handoff(context: ChatContext): Reply {
  const l = locations.find(x => x.id === context.location);
  const p = practices.find(x => x.id === context.practice);
  return {
    text:"Of course. Let’s get your enquiry ready for Klaria’s reception team. I’ve included the details we’ve discussed so you won’t have to start from scratch.",
    context:{...context,topic:"handoff",pending:undefined},
    localOnly:true,
    handoff:{clinic:l?.name ?? "Not selected",practice:p?.name ?? "Not selected",reason:context.topic === "booking" ? "Visit planning" : context.topic === "coverage" || context.topic === "fees" ? "Coverage and fees" : "General enquiry"},
    suggestions:["Plan a visit","Ask another question"],
  };
}

export function answerReceptionist(input: string, previous: ChatContext = {}): Reply {
  const s = clean(input.slice(0,400));
  const foundPractice = findPractice(s);
  const foundLocation = findLocation(s);
  let context: ChatContext = {...previous,...(foundPractice ? {practice:foundPractice.id} : {}),...(foundLocation ? {location:foundLocation.id} : {})};

  // Direct potentially urgent or personal medical questions to appropriate care;
  // the chat does not evaluate, diagnose, prescribe or provide symptom triage.
  if (match(s, /\b(emergenc(?:y|ies)|urgent medical|accident|road crash|car crash|seriously injured|badly injured|faint(?:ed|ing)|passed out|not breathing|choking|chest pain|cant breathe|cannot breathe|difficulty breathing|unconscious|severe bleeding|overdose|stroke|heart attack|suicid(?:al|e)|kill myself)\b/)) {
    return {...makeReply("If someone is seriously injured or this may be a medical emergency, call your local emergency service now. In Ghana, call 112. Please don’t wait for a chat reply or reception handoff. This chat cannot assess symptoms or dispatch emergency help.", {...previous,pending:undefined}, undefined, [{label:"Call emergency services (Ghana)",href:"tel:112"}]), urgent:true,localOnly:true};
  }
  if (match(s, /\b(talk|speak|chat|connect|contact|call|message|reach|transfer)\b.*\b(person|human|reception|receptionist|agent|staff|someone|doctor|nurse|team|whatsapp)\b|\b(real person|human agent|whatsapp|phone number|telephone|talk to someone|customer support|live agent|email address)\b/) || s === "human" || s === "receptionist" || s === "agent" || s === "phone" || s === "contact") {
    return handoff(context);
  }
  if (match(s, /\b(diagnos(?:e|is)|prescri(?:be|ption)|dosage|dose|what (medicine|drug|medication)|is it safe|what should i take|how to treat|symptom[s]?|i (feel (sick|unwell|dizzy|ill)|am feeling (sick|unwell|dizzy)|am experiencing|have (a fever|a headache|pain|a rash|nausea|cough|a cough))|my (head|chest|stomach|back|leg|arm|child|baby|blood pressure) (hurts|is|has|feels|isnt)|pain in|fever|headache|dizziness|sore throat|rash|blood pressure is|can i take|should i take)\b/)) {
    return {...makeReply("I'm sorry you're dealing with that. I'm a virtual receptionist, not a clinician, so I can't assess symptoms or recommend treatment. A qualified healthcare professional can advise you based on your situation.\n\nIf you already know the practice you want, I can help you find it or plan a visit.", {...previous,pending:undefined}, ["Our specialties","Plan a visit","Talk to a person"], [{label:"Explore practices",href:"/services"}]),localOnly:true};
  }

  if (match(s, /^(?:about klaria|what is klaria(?: all about)?|who (?:is|are) klaria|what kind of (?:brand|company|organisation|organization|business) is klaria|tell me (?:more )?about klaria|what (?:does|do) klaria do|what do you do|who are you guys|introduce klaria)$/) || match(s,/\b(?:klaria|your) (?:mission|vision|values|story|history|background|purpose|approach|philosophy)\b|\b(?:when was klaria founded|how did klaria start|what makes klaria different|what makes you different|what does klaria stand for)\b/)) {
    return makeReply(`${brandKnowledge.overview} We bring six practices together across three clinics in Accra and Kumasi, with NHIS, private and corporate coverage, and direct payment. Our goal is care that respects your time and makes the next step clearer.`,{...context,topic:"general",pending:undefined},["Our specialties","Find a clinic","Organisation partnerships"],[{label:"Discover Klaria",href:"/about"},{label:"Explore our practices",href:"/services"}]);
  }

  if (match(s, /\b(nigeria|nigerian|lagos|abuja|ibadan|port harcourt|kenya|nairobi|south africa|outside ghana)\b/)) {
    return makeReply("Our clinic network currently operates in Ghana, with locations in Accra and Kumasi. We don't list an open clinic in Nigeria or elsewhere at the moment.\n\nAre you looking for a clinic in Ghana, or asking about an organisation partnership?",{...context,topic:"locations",pending:undefined},["Find a clinic","Organisation partnerships"], [{label:"View Ghana locations",href:"/locations"},{label:"For organisations",href:"/for-organisations"}]);
  }

  if (match(s, /\b(organisation[s]?|organization[s]?|employer[s]?|company|corporate partnership|partner(?:ship|ships)?|referral partner|employee care|workplace)\b/) && !match(s, /\b(insurance|cover|coverage|nhis|payment)\b/)) {
    return makeReply("Klaria works with organisations on outpatient care arrangements, referral partnerships and potential continuing-care programmes. Take a look at our partnership page to explore the options and prepare an enquiry.", {...context,topic:"general",pending:undefined}, ["Talk to a person","Find a clinic"],[{label:"Explore organisation partnerships",href:"/for-organisations"}]);
  }

  if (match(s, /\b(insurance|nhis|hmo|insured|coverage|cover|private insurance|corporate cover|payment methods?|cash|card payment|mobile money|momo)\b/)) {
    const p=practices.find(x=>x.id===context.practice);
    return makeReply(`Klaria’s Ghana clinics offer NHIS, private and corporate cover, and direct payment. ${p ? `For ${p.name}, eligibility` : "Eligibility"}, covered services and any out-of-pocket fees depend on your plan and clinic, so it’s worth confirming those before your visit.\n\nDo you need help planning a visit or preparing a question for reception?`,
      {...context,topic:"coverage",pending:undefined},["Plan a visit","Talk to a person","What should I bring?"],[topicAction(context)]);
  }

  if (match(s, /\b(price[s]?|pricing|cost[s]?|fee[s]?|how much|charge[s]?|afford|consultation fee|expensive|pay for|tariff|rate[s]?)\b/)) {
    const p=practices.find(x=>x.id===context.practice);
    return makeReply(`I don't have a verified fee list${p ? ` for ${p.name}` : ""}. The cost can depend on the practice, your clinician's assessment and your coverage. It's best to confirm the consultation fee and any additional charges with reception before going ahead.`,
      {...context,topic:"fees",pending:undefined},["Insurance & fees","Talk to a person","Plan a visit"],[topicAction(context)]);
  }

  if (match(s, /\b(opening hours|working hours|opening times?|clinic hours|business hours|are (you|they) open|is (it|the clinic) open|what time .*open|close at|open at|when (do|does) .*open|weekend[s]?|saturday|sunday|open today|open tomorrow|open now|24 hours|what time .*close)\b/)) {
    const l=locations.find(x=>x.id===context.location);
    return makeReply(`I don't have confirmed opening hours${l ? ` for ${l.name}` : " for each clinic"} in this chat. Hours may vary by clinic and practice. You can explore preferred visit times in the planner, but please confirm your appointment before travelling.`,{...context,topic:"hours",pending:undefined},["Plan a visit","Find a clinic","Talk to a person"],[topicAction(context)]);
  }

  if (match(s, /\b(cancel|cancellation|reschedule|move my (appointment|visit)|change my (appointment|booking)|appointment status|confirmation|confirmed|check my appointment)\b/)) {
    return makeReply("I can help you prepare new visit preferences, but I cannot look up, confirm, cancel or reschedule an existing booking. That would need the reception team. No appointment has been submitted or reserved here.", {...context,topic:"booking",pending:undefined},["Talk to a person","Plan a new visit"],[topicAction(context)]);
  }

  if (match(s, /\b(what should i bring|what to bring|bring|first (visit|appointment|time)|prepare|documents|records|before i arrive)\b/)) {
    return makeReply("For your first visit, bring any relevant medical records, a list of medicines you take and your insurance or coverage information if applicable. It also helps to write down the questions you want to discuss.\n\nIf you’re visiting with a child, bring their relevant records too.", {...context,topic:"general",pending:undefined},["Plan a visit","Insurance & fees"],[topicAction(context)]);
  }

  if (match(s, /\b(telehealth|telemedicine|virtual consultation|remote (visit|consultation|appointment)|video (visit|call|consultation)|online consultation|follow[- ]?up remotely)\b/)) {
    return makeReply("A remote follow-up may be appropriate in some situations, but it depends on what your care team advises. Some visits require an in-person assessment. Reception can help clarify the next step.", {...context,topic:"general",pending:undefined},["Talk to a person","Plan a visit"]);
  }

  if (match(s,/\b(walk in|walk-in|without an appointment|without booking|come without|just show up)\b/)) {
    return makeReply("I’d recommend checking with the clinic first, because availability can vary by location and practice. You can prepare your preferred visit in the planner or ask reception about a walk-in.",{...context,topic:"booking",pending:undefined},["Plan a visit","Talk to a person"],[topicAction(context)]);
  }

  if (match(s, /\b(book|booking|appointment|appointments|plan (a|my|your|new) visit|make a visit|schedule|see a doctor|visit planner|book for|available times?|availability|tomorrow|today|next week)\b/)) {
    if (match(s,/\b(available times?|availability|tomorrow|today|next week)\b/) && context.practice && context.location) {
      return makeReply("You can select a preferred date and time in the planner. I’ll carry your clinic and practice choices across, but the times shown are sample preferences, not live appointment inventory.",{...context,topic:"booking",pending:"planner"},["Talk to a person","Insurance & fees"],[topicAction(context)]);
    }
    return book(context);
  }

  if (previous.pending === "location" && match(s, /\b(not sure|dont know|unsure|help me choose|which clinic)\b/)) return makeReply("No problem. Cantonments and East Legon are in Accra, and Nhyiaeso is in Kumasi. You can compare the neighbourhoods on our locations page, then tell me which suits you.",context,locationSuggestions,[{label:"Compare clinic locations",href:"/locations"}]);

  if (match(s, /\b(not sure|dont know|unsure|help me choose|which doctor|what doctor|which practice|which specialist|where to start)\b/)) {
    return makeReply("No worries. You can browse the six practices by the kind of care they provide. If you're not sure which is right for your situation, a qualified clinician or reception team can help you choose. I can't assess medical symptoms here.", {...context,topic:"practice",pending:undefined},[...practiceSuggestions,"Talk to a person"],[{label:"Explore our practices",href:"/services"}]);
  }

  if (foundLocation && previous.topic === "booking" && previous.pending === "location") return book(context);
  if (previous.topic === "booking" && previous.pending === "location" && s==="accra") return makeReply("Of course. Would Cantonments or East Legon be more convenient for you?", {...context,location:undefined}, ["Cantonments","East Legon"]);
  if (foundPractice && previous.topic === "booking" && previous.pending === "practice") return book(context);
  if (foundPractice && foundLocation && previous.topic === "booking") return book(context);

  if (match(s, /\b(locations?|clinics?|branches?|address|where (are|is|can|do)|direction[s]?|nearest|closest|map|accra|kumasi|other clinics)\b/) || foundLocation) {
    if (match(s,/\b(other clinics|all clinics|all locations)\b/)) context={...context,location:undefined};
    return locationsReply(s,context);
  }

  if (foundPractice) {
    return makeReply(`Yes, we have ${foundPractice.name}. ${foundPractice.description} Would you like to explore that practice or plan a visit?`,{...context,topic:"practice",pending:"planner"},["Plan a visit","Insurance & fees","Talk to a person"],[{label:`Explore ${foundPractice.name}`,href:`/services?practice=${foundPractice.id}`},topicAction(context)]);
  }

  if (match(s, /\b(specialt(?:y|ies)|specialists?|practices?|services?|departments?|what (do|does) .*offer|care options)\b/)) {
    return makeReply("We have six outpatient practices: Family Medicine, Paediatrics, Cardiology, Dentistry, Optometry and Physiotherapy. Which would you like to explore?",{...context,topic:"practice",pending:undefined},practiceSuggestions,[{label:"See all practices",href:"/services"}]);
  }

  if (match(s, /^(yes|yeah|yep|sure|okay|ok|please|sounds good|go ahead)( please)?$/) && context.pending === "planner") return book(context);
  if (match(s, /^(yes|yeah|sure|okay|ok|please)( please)?$/) && context.pending === "location") return makeReply("Which of the three clinics would work best for you?",context,locationSuggestions);
  if (match(s, /^(yes|yeah|sure|okay|ok|please)( please)?$/) && context.pending === "practice") return makeReply("Which practice would you like to choose?",context,practiceSuggestions);
  if (match(s, /^(no|no thanks|not now|ask another question|something else)$/)) return makeReply("That's alright. What else would you like to know?", {...context,pending:undefined}, generalSuggestions);
  if (match(s, /\b(thanks|thank you|cheers|appreciate)\b/)) return makeReply("You're very welcome! If there's anything else I can help with, just ask.",{...context,pending:undefined},["Plan a visit","Find a clinic","Talk to a person"]);
  if (match(s,/^(hi|hello|hey|good morning|good afternoon|good evening|how are you)( there)?$/)) return makeReply("Hello! Lovely to have you here. How can I help you today?",context,generalSuggestions);
  if (match(s,/\b(are you (ai|a bot|real|human)|who are you|what are you|automated|chatbot)\b/)) return makeReply("I'm Klaria’s automated virtual receptionist. I can answer common questions about clinics, practices and visits. I'm not a human or a clinician.",context,["Talk to a person","Find a clinic","Plan a visit"]);

  return makeReply("I don’t have a reliable answer to that question in my basic information. You can explore Klaria’s story, practices, clinics and visit planning below, or try asking again.", {...context,pending:undefined},[...generalSuggestions,"Talk to a person"]);
}

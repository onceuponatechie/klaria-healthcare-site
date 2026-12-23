import type { StaticImageData } from "next/image";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import clinic from "@/assets/blog-hero.jpg";
import consult from "@/assets/journal-child-visit.webp";
import bp from "@/assets/journal-blood-pressure.webp";
import vision from "@/assets/journal-eye-care.webp";

export type PostData = {
  title: string; cat: string; date: string; read: string; img: StaticImageData;
  excerpt: string; body: string[];
};

export const POSTS: Record<string, PostData> = {
  "modern-clinics": {
    title: "Why the waiting room matters", cat: "Inside Klaria", date: "May 2, 2026", read: "2 min", img: clinic,
    excerpt: "The experience of care starts before a clinician enters the room.",
    body: [
      "The first thing you notice when you arrive at a clinic often isn't a medical device. It's the way you're greeted, whether you know where to go, and whether someone has explained what happens next.",
      "At Klaria, the idea is simple: make healthcare less difficult to navigate. Thoughtful spaces are part of that, but so are clear information, a conversation about costs, a practitioner who listens and an agreed next step.",
      "A beautiful room cannot replace good clinical care. It can, however, be designed so that patients feel welcome. That is the experience we aim to build across our outpatient network.",
    ],
  },
  "nutrition-101": {
    title:"A more thoughtful conversation about food",cat:"Nutrition",date:"Apr 24, 2026",read:"2 min",img:b1,
    excerpt:"Start with your everyday routine, not somebody else's perfect plate.",
    body:["Food is part of our lives, families and cultures. A conversation about your health is more useful when it takes into account the food you can access, enjoy and prepare.","If you're discussing nutrition with your clinician, bring questions about your preferences, medicines and what a realistic plan might look like. Advice should fit your individual needs rather than a generic online checklist."],
  },
  "morning-routine": {
    title:"Make time for a quieter morning",cat:"Wellbeing",date:"Apr 18, 2026",read:"2 min",img:b2,
    excerpt:"Small routines worth making room for, without the pressure of perfection.",
    body:["Some mornings start with traffic, family, the phone and a long list of things to do. Others allow a little time for yourself. Your routine doesn't need to look like anyone else's.","If there is a concern about your sleep, energy or wellbeing that you want to discuss, write it down. A useful conversation with a clinician starts with what is happening in your actual day."],
  },
  "ai-and-care": {
    title:"What thoughtful technology should do for care",cat:"Digital care",date:"Apr 9, 2026",read:"2 min",img:b3,
    excerpt:"Better information and clearer next steps, with the clinician still at the centre.",
    body:["Digital booking, visit reminders and clearer follow-up information can make healthcare easier to navigate. The point of technology is to support the connection between patients and the people caring for them.","Technology should have a clear role in a clinic, with appropriate privacy safeguards and clinician oversight. Ask what information is collected, why it is needed and who can access it. A digital tool is not a substitute for clinical judgement."],
  },
  "kids-checkups": {
    title:"Preparing for your child's clinic visit",cat:"Paediatrics",date:"Mar 28, 2026",read:"2 min",img:consult,
    excerpt:"Make space for their questions, and yours.",
    body:["A clinic visit can feel unfamiliar to a child and their parent. A simple explanation of where you're going and an opportunity to ask questions can help you both prepare.","Take any relevant records and note what you'd like to discuss. If you're unsure what the visit involves, ask the clinic in advance. The care team can explain what to expect for your child's circumstances."],
  },
  "eye-strain": {
    title:"Questions to bring to your next eye appointment",cat:"Optometry",date:"Mar 14, 2026",read:"2 min",img:vision,
    excerpt:"Talk about your work, your daily routine and how your vision affects them.",
    body:["What does your day look like? How much time do you spend reading, working on a screen or travelling? If you're visiting an optometrist, these are useful details to discuss.","Bring your current glasses or contact lens information if relevant, and note any changes you've noticed. A qualified clinician can assess your individual needs and explain the appropriate next step."],
  },
  "blood-pressure-visit": {
    title:"Before your next blood pressure review",cat:"Heart health",date:"May 8, 2026",read:"2 min",img:bp,
    excerpt:"Make the next visit a chance to understand your care plan.",
    body:["If you're arranging a blood pressure review, bring any relevant readings, records and a list of your medicines so you can discuss them with your clinician.","Ask what your individual care plan means, when a review is appropriate, and what to do if you have questions between visits. Your clinician can advise you on treatment and any changes to it.","An appointment is one part of continuing care. Knowing who to contact and what happens next matters, too."],
  },
};

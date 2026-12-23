import { createHash } from "node:crypto";
import { parseConversationRequest, protectedReply } from "@/lib/receptionist-conversation";
import { conversationalReply } from "@/lib/receptionist-gateway";
import { answerReceptionist } from "@/lib/receptionist";

export const runtime="nodejs";
export const maxDuration=15;
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store","Content-Type":"application/json"};
const buckets=new Map<string,{count:number;until:number}>();
let instanceBudget={count:0,until:0};
const MAX_BODY=7000;
function rateAllowed(request:Request):boolean {
  const now=Date.now();
  // Local instance guard against automated bursts. The Vercel project budget is
  // the deployment-wide spend safeguard; this map is not a distributed limit.
  if(now>=instanceBudget.until)instanceBudget={count:0,until:now+60_000};
  if(instanceBudget.count>=60)return false;
  const forwarded=request.headers.get("x-vercel-forwarded-for")??request.headers.get("x-forwarded-for")??"local";
  const id=createHash("sha256").update(forwarded.split(",")[0].trim()).digest("hex").slice(0,24);
  if(buckets.size>=500)for(const [key,bucket] of buckets){if(bucket.until<=now)buckets.delete(key);}
  if(buckets.size>=500&&!buckets.has(id))return false;
  let bucket=buckets.get(id);
  if(!bucket||now>=bucket.until){bucket={count:0,until:now+60_000};buckets.set(id,bucket);}
  if(bucket.count>=10)return false;
  bucket.count++;instanceBudget.count++;
  return true;
}
export async function POST(request:Request) {
  // Same-origin only; no browser credential or cross-origin access.
  const origin=request.headers.get("origin");
  const host=request.headers.get("host");
  if(request.headers.get("sec-fetch-site")==="cross-site"||!origin||!host||
    ![ `https://${host}`, `http://${host}` ].includes(origin))return Response.json({error:"forbidden"},{status:403,headers});
  if(!request.headers.get("content-type")?.startsWith("application/json"))return Response.json({error:"invalid_request"},{status:415,headers});
  if(Number(request.headers.get("content-length")||0)>MAX_BODY)return Response.json({error:"invalid_request"},{status:413,headers});
  let body:unknown;
  try{const raw=await request.text();if(raw.length>MAX_BODY)return Response.json({error:"invalid_request"},{status:413,headers});body=JSON.parse(raw);}catch{return Response.json({error:"invalid_request"},{status:400,headers});}
  const input=parseConversationRequest(body);
  if(!input)return Response.json({error:"invalid_request"},{status:400,headers});
  const local=protectedReply(input.question,input.context);
  if(local)return Response.json({reply:local,source:"local",reason:"protected"},{headers});
  const fallback=answerReceptionist(input.question,input.context);
  // Opt in only after a project-level budget and credit eligibility are verified.
  if(process.env.KLARIA_LIVE_CHAT!=="true")return Response.json({reply:fallback,source:"local",reason:"not_enabled"},{headers});
  if(!rateAllowed(request))return Response.json({reply:fallback,source:"local",reason:"rate_limited"},{headers});
  // Vercel injects a short-lived project OIDC token into Function invocations.
  // Avoid accepting a visitor-supplied token on non-Vercel hosts.
  const token=process.env.VERCEL==="1"?request.headers.get("x-vercel-oidc-token")??process.env.VERCEL_OIDC_TOKEN:process.env.AI_GATEWAY_API_KEY;
  const result=await conversationalReply(input,token,fetch,request.signal);
  return Response.json(result,{headers});
}

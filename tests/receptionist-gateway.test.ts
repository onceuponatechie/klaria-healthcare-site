import { test } from "node:test";
import { strict as assert } from "node:assert";
import { parseConversationRequest, protectedReply, safeContext } from "../lib/receptionist-conversation";
import { conversationalReply, decodeModelReply, modelToReply, GATEWAY_MODEL } from "../lib/receptionist-gateway";

const question="Do you have wheelchair access at your East Legon location?";
const input={question,context:{},history:[]};
const generated={text:"I don't have verified accessibility details for East Legon. Please confirm access arrangements before travelling.",intent:"info",destination:"locations",practice:null,location:"accra-2"};
function response(payload:unknown){return new Response(JSON.stringify({choices:[{message:{content:JSON.stringify(payload)}}]}),{status:200});}

test("a novel general question is sent to the configured model, with the answer preserved",async()=>{
  let called=0;
  const mocked=(async(url:RequestInfo|URL,init?:RequestInit)=>{
    called++;
    assert.equal(url,"https://ai-gateway.vercel.sh/v1/chat/completions");
    const body=JSON.parse(init?.body as string);
    assert.equal(body.model,GATEWAY_MODEL);
    assert.equal(body.max_tokens,850);
    assert.match(body.messages[0].content,/PUBLIC FACTS/);
    const visitor=JSON.parse(body.messages[1].content);
    assert.equal(visitor.question,question);
    assert.equal(visitor.recentGeneralConversation[0].question,"Do you have two clinics in Accra?");
    return response(generated);
  }) as typeof fetch;
  const result=await conversationalReply({...input,history:[{question:"Do you have two clinics in Accra?",answer:"Yes, Cantonments and East Legon."}]},"test-token",mocked);
  assert.equal(called,1);
  assert.equal(result.source,"live");
  assert.equal(result.reply.text,generated.text);
  assert.equal(result.reply.context.location,"accra-2");
  assert.equal(result.reply.actions?.[0].href,"/locations");
});
test("emergency, medical, handoff and obvious personal information remain local",async()=>{
  const forbidden=(async()=>{throw new Error("Model must not be invoked");}) as typeof fetch;
  for(const question of ["I cannot breathe","My name is Test Person","My email is someone@example.com","I have diabetes","I have a fever","Talk to a person"]){
    const result=await conversationalReply({question,context:{},history:[]},"test-token",forbidden);
    assert.equal(result.source,"local",question);
    assert.equal(result.reason,"protected",question);
  }
  assert.equal(protectedReply("Someone passed out",{})?.urgent,true);
});
test("only safe known IDs and a short safe history cross the gateway boundary",()=>{
  const parsed=parseConversationRequest({question,context:{location:"forged",practice:"car",topic:"bogus",pending:"location"},history:[{question:"I have hypertension",answer:"Private"},{question:"How many clinics are there?",answer:"Three."}]});
  assert.deepEqual(parsed?.context,{practice:"car",pending:"location"});
  assert.deepEqual(parsed?.history,[{question:"How many clinics are there?",answer:"Three."}]);
  assert.equal(parseConversationRequest({question:"x".repeat(401)}),null);
  assert.deepEqual(safeContext({arbitrary:"value"}),{});
});
test("bad model output, missing credentials and quota errors fall back without throwing",async()=>{
  for(const mocked of [async()=>response({text:"Visit https://malicious.example",intent:"info",destination:"locations"}),async()=>new Response("no credits",{status:402}),async()=>{throw new Error("network");}]){
    assert.equal((await conversationalReply(input,"test-token",mocked as typeof fetch)).source,"local");
  }
  assert.equal((await conversationalReply(input,undefined)).reason,"not_configured");
  assert.equal(decodeModelReply(JSON.stringify({text:"Take 50 mg of medicine",intent:"info",destination:"none"})),null);
});
test("model cannot create arbitrary navigation or confirm an appointment",()=>{
  assert.equal(decodeModelReply(JSON.stringify({...generated,destination:"https://example.com"})),null);
  const model=decodeModelReply(JSON.stringify({...generated,intent:"booking",practice:"ped",location:"accra-2"}))!;
  const r=modelToReply(model,input);
  const href=r.actions?.[0]?.href;
  assert.match(href??"",/^\/contact\?/);
  assert.equal(new URL(href!,"https://site.test").searchParams.get("service"),"ped");
  assert.match(r.text,/not a confirmed appointment/);
});

test("network-wide practices do not imply clinic-level availability",()=>{
  const request={question:"And can I explore care for my eyes there as well?",context:{location:"kumasi" as const},history:[]};
  const model=decodeModelReply(JSON.stringify({text:"Yes, Klaria Nhyiaeso offers Optometry.",intent:"info",destination:"locations",practice:"opt",location:"kumasi"}))!;
  const reply=modelToReply(model,request);
  assert.match(reply.text,/Availability at Klaria Nhyiaeso needs to be confirmed/);
  assert.equal(reply.actions?.[0].href,"/contact?service=opt&location=kumasi");
});

test("the model receives brand story, values, services and partnership context, not just booking scripts",async()=>{
  const q="What is Klaria all about?";
  const generated={text:"Klaria is a Ghanaian outpatient network founded in Accra in 2016. It offers six practices and aims to make care easier to understand.",intent:"info",destination:"about",practice:null,location:null};
  const mock=(async(_url:RequestInfo|URL,init?:RequestInit)=>{
    const body=JSON.parse(init?.body as string);
    assert.match(body.messages[0].content,/Empathy first/);
    assert.match(body.messages[0].content,/Growth and development reviews/);
    assert.match(body.messages[0].content,/Corporate outpatient care/);
    return response(generated);
  }) as typeof fetch;
  const result=await conversationalReply({question:q,context:{},history:[]},"test-token",mock);
  assert.equal(result.source,"live");
  assert.equal(result.reply.text,generated.text);
  assert.equal(result.reply.actions?.[0].href,"/about");
});
test("an offline brand question still gets useful information",async()=>{
  const result=await conversationalReply({question:"What is Klaria all about?",context:{},history:[]},undefined);
  assert.equal(result.source,"local");
  assert.match(result.reply.text,/founded in Accra in 2016/);
  assert.equal(result.reply.actions?.[0].href,"/about");
});

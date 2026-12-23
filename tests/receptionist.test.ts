import { test } from "node:test";
import { strict as assert } from "node:assert";
import { answerReceptionist as reply } from "../lib/receptionist";

test("a free-text booking conversation remembers practice and clinic",()=>{
  let r=reply("Can I book for my child?");
  assert.equal(r.context.practice,"ped");
  assert.equal(r.context.pending,"location");
  r=reply("Accra",r.context);
  assert.deepEqual(r.suggestions,["Cantonments","East Legon"]);
  r=reply("East Legon",r.context);
  assert.equal(r.actions?.[0]?.href,"/contact?location=accra-2&service=ped");
  r=reply("How much would that cost?",r.context);
  assert.match(r.text,/Paediatrics/);
  assert.equal(r.context.location,"accra-2");
});

test("insurance and pricing are presented as needing confirmation",()=>{
  assert.match(reply("I have NHIS, can I use it?").text,/NHIS/);
  assert.match(reply("What is the fee for Dentistry?").text,/don't have a verified fee list/);
});

test("human handoff is a demo and retains only selected routing details",()=>{
  const r=reply("Talk to a person",{practice:"phy",location:"kumasi",topic:"booking"});
  assert.deepEqual(r.handoff,{clinic:"Klaria Nhyiaeso",practice:"Physiotherapy",reason:"Visit planning"});
  assert.match(r.text,/won't be sent/);
});

test("clinical requests stay within non-clinical scope",()=>{
  assert.match(reply("What medicine should I take for a headache?").text,/can't assess symptoms/);
  assert.match(reply("I have chest pain").text,/emergency service/);
});

test("the assistant does not invent other clinics, fees, opening hours or bookings",()=>{
  assert.match(reply("Are there clinics in Lagos?").text,/Ghana/);
  assert.match(reply("When are you open on Saturday?").text,/don't have confirmed opening hours/);
  assert.match(reply("Can I cancel my appointment?").text,/cannot look up, confirm, cancel or reschedule/);
  assert.match(reply("Are you a bot?").text,/automated virtual receptionist/);
});

import test from "node:test";
import assert from "node:assert/strict";

import {
  emptyCheckout,normalizePhone,
  validateContact,validateDelivery,validateStep
} from "../../src/store/preview/checkoutModel.js";

const valid=()=>({
  ...emptyCheckout(),
  name:"Demo Customer",
  phone:"050-1234567",
  town:"Demo Town",
  address:"Demo street 12"
});

test("local mobile number",()=>{
  assert.equal(normalizePhone("0501234567"),"+972501234567");
});

test("formatted mobile number",()=>{
  assert.equal(normalizePhone("050-123 4567"),"+972501234567");
});

test("international mobile number",()=>{
  assert.equal(normalizePhone("+972501234567"),"+972501234567");
});

test("international dialing prefix",()=>{
  assert.equal(normalizePhone("00972501234567"),"+972501234567");
});

test("Arabic digits",()=>{
  assert.equal(normalizePhone("٠٥٠١٢٣٤٥٦٧"),"+972501234567");
});

test("invalid phone inputs",()=>{
  for(const value of [
    "","123","05012345678","050ABC4567",
    "+1501234567","041234567"
  ])assert.equal(normalizePhone(value),null);
});

test("empty contact is rejected",()=>{
  assert.deepEqual(validateContact(emptyCheckout()),{
    name:"name",phone:"phone"
  });
});

test("valid contact",()=>{
  assert.deepEqual(validateContact(valid()),{});
});

test("whitespace name is rejected",()=>{
  assert.equal(
    validateContact({...valid(),name:"   "}).name,
    "name"
  );
});

test("empty delivery is rejected",()=>{
  assert.deepEqual(validateDelivery(emptyCheckout()),{
    town:"town",address:"address"
  });
});

test("valid delivery without optional notes",()=>{
  assert.deepEqual(validateDelivery(valid()),{});
});

test("oversized note is rejected",()=>{
  assert.equal(
    validateDelivery({...valid(),note:"a".repeat(301)}).note,
    "note"
  );
});

test("first step does not require delivery",()=>{
  assert.deepEqual(validateStep({
    ...emptyCheckout(),name:"Demo",phone:"0501234567"
  },0),{});
});

test("second step validates address",()=>{
  assert.equal(
    validateStep({...valid(),address:""},1).address,
    "address"
  );
});

test("review validates both sections",()=>{
  assert.deepEqual(validateStep(valid(),2),{});
  assert.equal(
    Object.keys(validateStep(emptyCheckout(),2)).length,
    4
  );
});

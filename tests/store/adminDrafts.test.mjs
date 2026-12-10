import test from "node:test";
import assert from "node:assert/strict";

import {
  blankDraft,normalizeDigits,priceToMinor,
  integerValue,validateDraft,makeDraft,
  decodeDrafts,upsertDraft
} from "../../src/store/admin/draftModel.js";

const form=()=>({
  ...blankDraft(),name:"Test product"
});

test("name is required",()=>{
  assert(validateDraft(blankDraft()).name);
});

test("name alone can create a draft",()=>{
  assert.deepEqual(validateDraft(form()),{});
});

test("price is optional in a draft",()=>{
  assert.equal(
    makeDraft(form(),"a","now").priceMinor,
    null
  );
});

test("decimal price uses integer minor units",()=>{
  assert.equal(priceToMinor("49.90"),4990);
  assert.equal(priceToMinor("0.10"),10);
});

test("Arabic digits are normalized",()=>{
  assert.equal(normalizeDigits("٤٩٫٩٠"),"49.90");
  assert.equal(priceToMinor("۴۹.۹۰"),4990);
});

test("invalid numeric syntax is rejected",()=>{
  for(const value of [
    "-1","1e5","1.123","NaN","Infinity","1,000"
  ])assert.equal(priceToMinor(value),null);
});

test("zero price is rejected when entered",()=>{
  assert(validateDraft({...form(),price:"0"}).price);
});

test("quantity requires a bounded integer",()=>{
  assert.equal(integerValue("12",999999),12);
  assert.equal(integerValue("-1",999999),null);
  assert.equal(integerValue("1.5",999999),null);
});

test("stock quantity is conditional",()=>{
  assert(validateDraft({
    ...form(),availability:"stock",quantity:"-1"
  }).quantity);

  assert.deepEqual(validateDraft({
    ...form(),availability:"unavailable",quantity:"-1"
  }),{});
});

test("supplier lead days are bounded",()=>{
  assert(validateDraft({
    ...form(),availability:"supplier",leadDays:"366"
  }).leadDays);
});

test("irrelevant inventory fields are cleared",()=>{
  const draft=makeDraft({
    ...form(),availability:"supplier",
    quantity:"15",leadDays:"3"
  },"a","now");

  assert.equal(draft.quantity,"");
  assert.equal(draft.leadDays,"3");
});

test("draft cannot be published by form data",()=>{
  assert.equal(makeDraft({
    ...form(),status:"published"
  },"a","now").status,"draft");
});

test("saved draft round trip",()=>{
  const data=[makeDraft(form(),"a","now")];

  assert.deepEqual(
    decodeDrafts(JSON.stringify(data)),data
  );
});

test("empty storage creates empty list",()=>{
  assert.deepEqual(decodeDrafts(null),[]);
});

test("corrupted storage does not silently reset",()=>{
  assert.throws(()=>decodeDrafts("{broken"));
  assert.throws(()=>decodeDrafts("{}"));
});

test("duplicate stored IDs are rejected",()=>{
  const draft=makeDraft(form(),"a","now");

  assert.throws(()=>decodeDrafts(
    JSON.stringify([draft,draft])
  ));
});

test("editing replaces instead of duplicating",()=>{
  const a=makeDraft(form(),"a","now");
  const b={...a,name:"Updated"};

  assert.deepEqual(upsertDraft([a],b),[b]);
  assert.equal(a.name,"Test product");
});

test("new drafts are added first",()=>{
  const a=makeDraft(form(),"a","now");
  const b=makeDraft(form(),"b","later");

  assert.deepEqual(upsertDraft([a],b),[b,a]);
});

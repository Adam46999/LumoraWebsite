import test from "node:test";
import assert from "node:assert/strict";

import {
  parseMinor,
  assertMinor,
  lineTotal,
  sumMinor,
  formatMoney
} from "../../src/store/domain/money.js";

import {
  validatePublishedProduct,
  validateVariant,
  effectiveAvailability,
  assessQuantity,
  toPublicProduct,
  getLocalizedText
} from "../../src/store/domain/catalog.js";

function variant(overrides={}) {
  return {
    id:"default",
    priceMinor:4990,
    availability:"in_stock",
    stockQuantity:5,
    ...overrides
  };
}

function product(overrides={}) {
  return {
    id:"cleaner",
    categoryId:"cleaning",
    publication:"published",
    name:{
      ar:"Test AR",
      he:"Test HE",
      en:"Test EN"
    },
    variants:[variant()],
    ...overrides
  };
}

test("parse exact decimal amount",()=>{
  assert.equal(parseMinor("49.90"),4990);
  assert.equal(parseMinor("0.01"),1);
  assert.equal(parseMinor("12.5"),1250);
  assert.equal(parseMinor("100"),10000);
});

test("reject malformed amounts",()=>{
  for (const value of [
    "", "-1","1.001","1e3","NaN","Infinity",
    "1,000","12.5.4"
  ]) assert.throws(()=>parseMinor(value));
});

test("reject non-string money input",()=>{
  assert.throws(()=>parseMinor(49.9));
});

test("reject negative or unsafe integer money",()=>{
  for (const amount of [
    -1,0.1,NaN,Infinity,Number.MAX_SAFE_INTEGER+1
  ]) assert.throws(()=>assertMinor(amount));
});

test("exact line totals",()=>{
  assert.equal(lineTotal(4990,3),14970);
  assert.equal(lineTotal(10,3),30);
});

test("reject invalid quantities",()=>{
  for (const quantity of [0,-1,1.5,NaN,Infinity]) {
    assert.throws(()=>lineTotal(100,quantity));
  }
});

test("reject monetary overflow",()=>{
  assert.throws(()=>lineTotal(Number.MAX_SAFE_INTEGER,2));
  assert.throws(()=>parseMinor("999999999999999999999"));
});

test("exact sum and overflow protection",()=>{
  assert.equal(sumMinor([10,20,30]),60);
  assert.equal(sumMinor([]),0);
  assert.throws(()=>sumMinor([Number.MAX_SAFE_INTEGER,1]));
  assert.throws(()=>sumMinor([100,-1]));
});

test("format currency in all supported languages",()=>{
  for (const lang of ["ar","he","en"]) {
    assert.equal(typeof formatMoney(4990,lang),"string");
    assert(formatMoney(4990,lang).length>0);
  }
});

test("valid published product",()=>{
  assert.equal(validatePublishedProduct(product()),true);
});

test("draft and archived products cannot be projected",()=>{
  for (const publication of ["draft","archived"]) {
    assert.throws(()=>toPublicProduct(product({publication})));
  }
});

test("publication requires all three names",()=>{
  assert.throws(()=>validatePublishedProduct(
    product({name:{ar:"Only Arabic"}})
  ));
});

test("product requires variants",()=>{
  assert.throws(()=>validatePublishedProduct(
    product({variants:[]})
  ));
});

test("variant IDs must be unique",()=>{
  assert.throws(()=>validatePublishedProduct(
    product({variants:[variant(),variant()]})
  ));
});

test("invalid variant price and stock are rejected",()=>{
  assert.throws(()=>validateVariant(variant({priceMinor:-1})));
  assert.throws(()=>validateVariant(variant({stockQuantity:-1})));
  assert.throws(()=>validateVariant(variant({stockQuantity:1.2})));
});

test("invalid availability is rejected",()=>{
  assert.throws(()=>validateVariant(
    variant({availability:"unknown"})
  ));
});

test("zero local stock means unavailable",()=>{
  assert.equal(
    effectiveAvailability(variant({stockQuantity:0})),
    "unavailable"
  );
});

test("local quantity eligibility is bounded",()=>{
  assert.equal(assessQuantity(variant(),5).eligible,true);
  assert.equal(assessQuantity(variant(),6).eligible,false);
  assert.throws(()=>assessQuantity(variant(),0));
});

test("unavailable product is not eligible",()=>{
  assert.equal(
    assessQuantity(variant({availability:"unavailable"}),1)
      .eligible,false
  );
});

test("supplier requires positive lead time",()=>{
  assert.throws(()=>validateVariant(
    variant({availability:"supplier"})
  ));
  assert.equal(validateVariant(
    variant({availability:"supplier",leadTimeDays:3})
  ),true);
});

test("supplier availability is never guaranteed",()=>{
  const result = assessQuantity(
    variant({availability:"supplier",leadTimeDays:3}),1
  );
  assert.equal(result.eligible,false);
  assert.equal(result.reason,"SUPPLIER_CONFIRMATION_REQUIRED");
});

test("public projection excludes private properties",()=>{
  const result = toPublicProduct(product({
    costMinor:1000,
    supplierName:"PRIVATE",
    variants:[
      variant({
        costMinor:1200,
        supplierSku:"PRIVATE"
      })
    ]
  }));

  assert(!("costMinor" in result));
  assert(!("supplierName" in result));
  assert(!("costMinor" in result.variants[0]));
  assert(!("supplierSku" in result.variants[0]));
  assert(!("stockQuantity" in result.variants[0]));
});

test("localized text respects selected language",()=>{
  assert.equal(getLocalizedText(product().name,"he"),"Test HE");
  assert.equal(getLocalizedText(product().name,"en"),"Test EN");
  assert.equal(getLocalizedText({},"ar"),"");
});

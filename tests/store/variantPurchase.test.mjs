import test from "node:test";
import assert from "node:assert/strict";

import {
  buildPublicProductDetails
} from "../../src/store/domain/productDetails.js";

import {
  purchaseKey,
  resolveVariant,
  compatibleVariants,
  variantPriceRange,
  purchaseStatus,
  createPurchaseIntent,
  mergePurchaseIntent,
  validatePurchaseIntent,
  quotePurchaseIntents
} from "../../src/store/domain/variantPurchase.js";

const tr=text=>({
  ar:text,he:text,en:text
});

function sample(){
  return {
    id:"qa-cleaner",
    categoryId:"cleaning",
    publication:"published",
    slug:"qa-cleaner",
    name:tr("QA cleaner"),
    optionGroups:[{
      id:"size",
      label:tr("Size"),
      values:[
        {id:"small",label:tr("500 ml")},
        {id:"large",label:tr("1000 ml")},
        {id:"empty",label:tr("2000 ml")},
        {id:"supplier",label:tr("3000 ml")}
      ]
    }],
    variants:[
      {
        id:"v1",
        priceMinor:4990,
        stockQuantity:8,
        availability:"in_stock",
        selections:{size:"small"}
      },
      {
        id:"v2",
        priceMinor:7990,
        stockQuantity:3,
        availability:"in_stock",
        selections:{size:"large"}
      },
      {
        id:"v3",
        priceMinor:12990,
        stockQuantity:0,
        availability:"in_stock",
        selections:{size:"empty"}
      },
      {
        id:"v4",
        priceMinor:15990,
        stockQuantity:0,
        availability:"supplier",
        leadTimeDays:3,
        selections:{size:"supplier"}
      }
    ]
  };
}

const pub=()=>buildPublicProductDetails(sample());

const intent=(variantId="v1",quantity=1)=>({
  productId:"qa-cleaner",
  variantId,
  quantity
});

test("stable identity",()=>{
  assert.equal(
    purchaseKey("p","v"),"p:v"
  );
});

test("different variants have independent identity",()=>{
  assert.notEqual(
    purchaseKey("p","v1"),
    purchaseKey("p","v2")
  );
});

test("unsafe identity rejected",()=>{
  assert.throws(()=>purchaseKey("p:x","v"));
});

test("selection resolves exact variant",()=>{
  assert.equal(
    resolveVariant(pub(),{size:"large"}).id,
    "v2"
  );
});

test("missing selection rejected",()=>{
  assert.equal(resolveVariant(pub(),{}),null);
});

test("unknown option rejected",()=>{
  assert.equal(
    resolveVariant(pub(),{size:"unknown"}),null
  );
});

test("extra option rejected",()=>{
  assert.equal(resolveVariant(pub(),{
    size:"small",other:"x"
  }),null);
});

test("simple product has direct variant resolution",()=>{
  const p=sample();

  p.optionGroups=[];
  p.variants=[{
    ...p.variants[0],
    selections:{}
  }];

  assert.equal(
    resolveVariant(
      buildPublicProductDetails(p),{}
    ).id,"v1"
  );
});

test("empty partial selection shows all combinations",()=>{
  assert.equal(
    compatibleVariants(pub(),{}).length,4
  );
});

test("partial selection matches only actual variants",()=>{
  assert.equal(
    compatibleVariants(pub(),{
      size:"small"
    })[0].id,"v1"
  );
});

test("invalid partial selection returns no variants",()=>{
  assert.deepEqual(
    compatibleVariants(pub(),{other:"x"}),[]
  );
});

test("available price range",()=>{
  assert.deepEqual(
    variantPriceRange(pub()),{
      minMinor:4990,
      maxMinor:15990,
      varies:true
    }
  );
});

test("unavailable cheap variant excluded from price range",()=>{
  const p=sample();
  p.variants[2].priceMinor=100;

  assert.equal(
    variantPriceRange(
      buildPublicProductDetails(p)
    ).minMinor,4990
  );
});

test("no available prices returns null",()=>{
  assert.equal(variantPriceRange({
    variants:[{
      priceMinor:100,
      availability:"unavailable"
    }]
  }),null);
});

test("missing selection has explicit status",()=>{
  assert.equal(
    purchaseStatus(null).reason,
    "SELECTION_REQUIRED"
  );
});

test("in stock still requires trusted stock validation",()=>{
  assert.equal(
    purchaseStatus(pub().variants[0]).reason,
    "STOCK_VALIDATION_REQUIRED"
  );
});

test("zero stock cannot request purchase",()=>{
  assert.equal(
    purchaseStatus(pub().variants[2]).canRequest,
    false
  );
});

test("supplier requires separate confirmation",()=>{
  assert.deepEqual(
    purchaseStatus(pub().variants[3]),{
      canRequest:false,
      reason:"SUPPLIER_CONFIRMATION_REQUIRED",
      leadTimeDays:3
    }
  );
});

test("purchase intent contains no trusted price",()=>{
  assert.deepEqual(
    createPurchaseIntent(pub(),{size:"small"},2),
    intent("v1",2)
  );
});

test("invalid quantity rejected",()=>{
  for(const q of [0,-1,1.5,100,NaN,"2"]){
    assert.throws(()=>
      createPurchaseIntent(pub(),{size:"small"},q)
    );
  }
});

test("unavailable variant cannot enter intent",()=>{
  assert.throws(()=>
    createPurchaseIntent(pub(),{size:"empty"},1),
    /UNAVAILABLE/
  );
});

test("supplier variant cannot enter ordinary cart intent",()=>{
  assert.throws(()=>
    createPurchaseIntent(pub(),{size:"supplier"},1),
    /SUPPLIER_CONFIRMATION_REQUIRED/
  );
});

test("same variant quantities merge",()=>{
  assert.deepEqual(
    mergePurchaseIntent([intent("v1",2)],intent("v1",3)),
    [intent("v1",5)]
  );
});

test("different variants remain separate",()=>{
  assert.deepEqual(
    mergePurchaseIntent([intent("v1",2)],intent("v2",1)),
    [intent("v1",2),intent("v2",1)]
  );
});

test("duplicate existing intents aggregate safely",()=>{
  assert.deepEqual(
    mergePurchaseIntent([
      intent("v1",2),
      intent("v1",3)
    ],intent("v1",1)),
    [intent("v1",6)]
  );
});

test("merge does not mutate original intents",()=>{
  const original=[Object.freeze(intent("v1",2))];

  Object.freeze(original);

  mergePurchaseIntent(original,intent("v1",1));

  assert.equal(original[0].quantity,2);
});

test("line maximum cannot be exceeded by merging",()=>{
  assert.throws(()=>
    mergePurchaseIntent([intent("v1",99)],intent()),
    /QUANTITY_LIMIT/
  );
});

test("exact stock quantity accepted",()=>{
  const result=validatePurchaseIntent(
    [sample()],intent("v1",8)
  );

  assert.equal(result.eligible,true);
  assert.equal(result.subtotalMinor,39920);
});

test("quantity exceeding stock rejected",()=>{
  assert.deepEqual(
    validatePurchaseIntent(
      [sample()],intent("v1",9)
    ),{
      eligible:false,
      reason:"INSUFFICIENT_STOCK"
    }
  );
});

test("trusted price replaces manipulated client price",()=>{
  const result=validatePurchaseIntent(
    [sample()],{
      ...intent("v1",2),
      unitPriceMinor:1,
      subtotalMinor:2
    }
  );

  assert.equal(result.unitPriceMinor,4990);
  assert.equal(result.subtotalMinor,9980);
});

test("changed catalog price is used",()=>{
  const p=sample();

  p.variants[0].priceMinor=5990;

  assert.equal(
    validatePurchaseIntent([p],intent()).unitPriceMinor,
    5990
  );
});

test("draft product cannot be purchased",()=>{
  const p=sample();
  p.publication="draft";

  assert.equal(
    validatePurchaseIntent([p],intent()).reason,
    "PRODUCT_UNAVAILABLE"
  );
});

test("archived product cannot be purchased",()=>{
  const p=sample();
  p.publication="archived";

  assert.equal(
    validatePurchaseIntent([p],intent()).eligible,
    false
  );
});

test("deleted product cannot be purchased",()=>{
  assert.equal(
    validatePurchaseIntent([],intent()).reason,
    "PRODUCT_UNAVAILABLE"
  );
});

test("unknown variant cannot be purchased",()=>{
  assert.equal(
    validatePurchaseIntent(
      [sample()],intent("deleted")
    ).reason,
    "VARIANT_NOT_FOUND"
  );
});

test("out of stock validation rejects purchase",()=>{
  assert.equal(
    validatePurchaseIntent(
      [sample()],intent("v3")
    ).eligible,
    false
  );
});

test("supplier validation requires confirmation",()=>{
  assert.equal(
    validatePurchaseIntent(
      [sample()],intent("v4")
    ).reason,
    "SUPPLIER_CONFIRMATION_REQUIRED"
  );
});

test("quote calculates independent variant totals",()=>{
  const result=quotePurchaseIntents(
    [sample()],[intent("v1",2),intent("v2",1)]
  );

  assert.equal(result.eligible,true);
  assert.equal(result.subtotalMinor,17970);
});

test("duplicate lines cannot bypass stock limits",()=>{
  assert.throws(()=>
    quotePurchaseIntents(
      [sample()],[intent("v1",5),intent("v1",5)]
    ),
    /DUPLICATE_PURCHASE_LINE/
  );
});

test("empty order intent rejected",()=>{
  assert.throws(()=>
    quotePurchaseIntents([sample()],[])
  );
});

test("invalid line invalidates entire quote",()=>{
  const result=quotePurchaseIntents(
    [sample()],[intent("v1"),intent("v2",4)]
  );

  assert.equal(result.eligible,false);
  assert.equal(result.reason,"INSUFFICIENT_STOCK");
  assert(!Object.hasOwn(result,"subtotalMinor"));
});

test("stock validation does not reserve or modify stock",()=>{
  const p=sample();
  const before=JSON.stringify(p);

  validatePurchaseIntent([p],intent("v1",2));

  assert.equal(JSON.stringify(p),before);
});

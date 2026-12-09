import test from "node:test";
import assert from "node:assert/strict";

import {
  buildPublicProductDetails,
  validateSlug
} from "../../src/store/domain/productDetails.js";

const tr = text=>({ar:text,he:text,en:text});

function variant(overrides={}) {
  return {
    id:"v1",
    priceMinor:4990,
    stockQuantity:5,
    availability:"in_stock",
    ...overrides
  };
}

function product(overrides={}) {
  return {
    id:"p1",
    categoryId:"cleaning",
    publication:"published",
    name:tr("Test product"),
    slug:"test-product",
    variants:[variant()],
    ...overrides
  };
}

function groups() {
  return [{
    id:"size",
    label:tr("Size"),
    values:[
      {id:"small",label:tr("500 ml")},
      {id:"large",label:tr("1000 ml")}
    ]
  },{
    id:"scent",
    label:tr("Scent"),
    values:[
      {id:"vanilla",label:tr("Vanilla")},
      {id:"fresh",label:tr("Fresh")}
    ]
  }];
}

function image(overrides={}) {
  return {
    id:"image1",
    type:"image",
    url:"https://example.com/product.jpg",
    alt:tr("Product image"),
    ...overrides
  };
}

test("simple product needs no optional fields",()=>{
  const result = buildPublicProductDetails(product());
  assert.equal(result.brand,null);
  assert.equal(result.description,null);
  assert.deepEqual(result.optionGroups,[]);
  assert.deepEqual(result.media,[]);
});

test("valid localized description",()=>{
  const result = buildPublicProductDetails(product({
    description:tr("Description")
  }));

  assert.equal(result.description.en,"Description");
});

test("incomplete description translation is rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    description:{en:"Description"}
  })),/INVALID_TEXT/);
});

test("safe product slug",()=>{
  assert.equal(validateSlug("fabric-cleaner-500"),"fabric-cleaner-500");
});

test("invalid slugs are rejected",()=>{
  for (const slug of [
    "", "../test","/test","a b","a--b",
    "<script>","a?b","-product"
  ]) assert.throws(()=>validateSlug(slug));
});

test("multiple size and scent combinations",()=>{
  const result = buildPublicProductDetails(product({
    optionGroups:groups(),
    variants:[
      variant({
        selections:{size:"small",scent:"vanilla"}
      }),
      variant({
        id:"v2",
        priceMinor:8990,
        selections:{size:"large",scent:"fresh"}
      })
    ]
  }));

  assert.equal(result.variants.length,2);
  assert.equal(result.variants[1].priceMinor,8990);
  assert.equal(result.variants[1].selections.length,2);
});

test("missing option selections rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:groups()
  })),/VARIANT_SELECTION_COUNT_MISMATCH/);
});

test("unknown option value rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:groups(),
    variants:[variant({
      selections:{size:"unknown",scent:"fresh"}
    })]
  })),/UNKNOWN_OPTION_VALUE/);
});

test("duplicate variant combinations rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:groups(),
    variants:[
      variant({
        selections:{size:"small",scent:"fresh"}
      }),
      variant({
        id:"v2",
        selections:{size:"small",scent:"fresh"}
      })
    ]
  })),/DUPLICATE_VARIANT_COMBINATION/);
});

test("duplicate option groups rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:[groups()[0],groups()[0]]
  })),/DUPLICATE_OPTION_GROUP/);
});

test("duplicate option values rejected",()=>{
  const list = groups();
  list[0].values.push(list[0].values[0]);

  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:list
  })),/DUPLICATE_OPTION_VALUE/);
});

test("empty option group rejected",()=>{
  const list = groups();
  list[0].values=[];

  assert.throws(()=>buildPublicProductDetails(product({
    optionGroups:list
  })),/EMPTY_OPTION_GROUP/);
});

test("single product cannot contain duplicate default variants",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    variants:[variant(),variant({id:"v2"})]
  })),/DUPLICATE_VARIANT_COMBINATION/);
});

test("valid normalized product measure",()=>{
  const result = buildPublicProductDetails(product({
    variants:[variant({
      measure:{amount:500,unit:"ml"}
    })]
  }));

  assert.deepEqual(
    result.variants[0].measure,
    {amount:500,unit:"ml"}
  );
});

test("invalid measurement units and quantities rejected",()=>{
  for (const measure of [
    {amount:0,unit:"ml"},
    {amount:-1,unit:"g"},
    {amount:1.5,unit:"piece"},
    {amount:500,unit:"unknown"}
  ]) assert.throws(()=>buildPublicProductDetails(product({
    variants:[variant({measure})]
  })));
});

test("primary image is automatically selected",()=>{
  const result = buildPublicProductDetails(product({
    media:[image()]
  }));

  assert.equal(result.primaryMediaId,"image1");
});

test("explicit primary image is respected",()=>{
  const result = buildPublicProductDetails(product({
    media:[image(),image({id:"image2"})],
    primaryMediaId:"image2"
  }));

  assert.equal(result.primaryMediaId,"image2");
});

test("missing primary image rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    media:[image()],
    primaryMediaId:"missing"
  })),/INVALID_PRIMARY_IMAGE/);
});

test("video cannot be selected as primary image",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    media:[image({type:"video"})],
    primaryMediaId:"image1"
  })),/INVALID_PRIMARY_IMAGE/);
});

test("unsafe media protocols and credentials rejected",()=>{
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "file:///secret",
    "http://example.com/a.jpg",
    "https://user:password@example.com/a.jpg"
  ]) assert.throws(()=>buildPublicProductDetails(product({
    media:[image({url})]
  })));
});

test("duplicate media IDs rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    media:[image(),image()]
  })),/DUPLICATE_MEDIA_ID/);
});

test("usage safety and FAQs preserved",()=>{
  const result = buildPublicProductDetails(product({
    usage:tr("Usage"),
    safety:tr("Warning"),
    suitableFor:[tr("Suitable surface")],
    faq:[{
      question:tr("Question"),
      answer:tr("Answer")
    }]
  }));

  assert.equal(result.safety.en,"Warning");
  assert.equal(result.faq.length,1);
});

test("private product and media fields excluded",()=>{
  const result = buildPublicProductDetails(product({
    supplierName:"PRIVATE_SUPPLIER",
    costMinor:1000,
    media:[image({internalNote:"PRIVATE_NOTE"})],
    variants:[variant({costMinor:1200})]
  }));

  const output = JSON.stringify(result);

  assert(!output.includes("PRIVATE_SUPPLIER"));
  assert(!output.includes("PRIVATE_NOTE"));
  assert(!output.includes("costMinor"));
  assert(!output.includes("stockQuantity"));
});

test("draft products cannot use public projection",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    publication:"draft"
  })),/PRODUCT_NOT_PUBLISHED/);
});

test("oversized text rejected",()=>{
  assert.throws(()=>buildPublicProductDetails(product({
    description:tr("x".repeat(6001))
  })),/TEXT_TOO_LONG/);
});

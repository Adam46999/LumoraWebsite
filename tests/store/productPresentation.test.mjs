import test from "node:test";
import assert from "node:assert/strict";

import {
  presentationLanguage,
  localizedPresentationText,
  safeImageSource,
  prepareProductPresentation,
  getProductImages,
  getPrimaryProductImage,
  getProductInformation
} from "../../src/store/preview/productPresentation.js";

const translated=text=>({
  ar:text,he:text,en:text
});

const sample=()=>({
  id:"qa-product",
  categoryId:"cleaning",
  publication:"published",
  slug:"qa-product",
  name:translated("QA product"),
  brand:"QA brand",
  privateCostMinor:1000,
  variants:[{
    id:"qa-variant",
    priceMinor:4500,
    stockQuantity:2,
    availability:"in_stock"
  }]
});

test("supported language",()=>{
  assert.equal(presentationLanguage("he"),"he");
});

test("invalid language falls back safely",()=>{
  assert.equal(presentationLanguage("invalid"),"ar");
});

test("localized text is trimmed",()=>{
  assert.equal(
    localizedPresentationText({ar:" QA "},"ar"),
    "QA"
  );
});

test("missing translation is not invented",()=>{
  assert.equal(
    localizedPresentationText({ar:"QA"},"he"),
    ""
  );
});

test("HTTPS image allowed",()=>{
  assert.equal(
    safeImageSource("https://example.com/a.webp"),
    "https://example.com/a.webp"
  );
});

test("insecure HTTP image denied",()=>{
  assert.equal(
    safeImageSource("http://example.com/a.jpg"),
    null
  );
});

test("javascript image denied",()=>{
  assert.equal(
    safeImageSource("javascript:alert(1)"),
    null
  );
});

test("data URL denied",()=>{
  assert.equal(
    safeImageSource("data:image/png;base64,AA"),
    null
  );
});

test("embedded URL credentials denied",()=>{
  assert.equal(
    safeImageSource("https://user:pw@example.com/a"),
    null
  );
});

test("invalid and relative URL denied",()=>{
  assert.equal(safeImageSource("invalid"),null);
  assert.equal(safeImageSource("/image.jpg"),null);
});

test("missing images safe",()=>{
  assert.deepEqual(getProductImages({}),[]);
  assert.equal(getPrimaryProductImage({}),null);
});

test("video excluded from image gallery",()=>{
  const p={
    media:[{
      id:"v",
      type:"video",
      url:"https://example.com/v.mp4"
    }]
  };

  assert.deepEqual(getProductImages(p),[]);
});

test("primary image placed first",()=>{
  const p={
    primaryMediaId:"b",
    media:[
      {
        id:"a",type:"image",
        url:"https://example.com/a.jpg"
      },
      {
        id:"b",type:"image",
        url:"https://example.com/b.jpg"
      }
    ]
  };

  assert.equal(getPrimaryProductImage(p).id,"b");
});

test("duplicate image IDs excluded",()=>{
  const p={
    media:[
      {
        id:"a",type:"image",
        url:"https://example.com/a.jpg"
      },
      {
        id:"a",type:"image",
        url:"https://example.com/b.jpg"
      }
    ]
  };

  assert.equal(getProductImages(p).length,1);
});

test("invalid image entries excluded",()=>{
  const p={
    media:[
      null,
      {type:"image",url:"https://example.com/a"},
      {
        id:"a",type:"image",
        url:"http://example.com/a"
      }
    ]
  };

  assert.deepEqual(getProductImages(p),[]);
});

test("commercial model uses existing public contract",()=>{
  const result=prepareProductPresentation(sample());

  assert.equal(result.id,"qa-product");
  assert.equal(result.variants[0].priceMinor,4500);
  assert.equal(result.variants[0].availability,"in_stock");
});

test("private product fields not exposed",()=>{
  const result=prepareProductPresentation(sample());

  assert(!Object.hasOwn(result,"privateCostMinor"));
  assert(!Object.hasOwn(result.variants[0],"stockQuantity"));
});

test("draft product not eligible for public presentation",()=>{
  assert.throws(()=>prepareProductPresentation({
    ...sample(),
    publication:"draft"
  }));
});

test("missing information produces no empty sections",()=>{
  assert.deepEqual(getProductInformation({},"ar"),{
    brand:"",
    description:"",
    sections:[]
  });
});

test("description uses selected language",()=>{
  const result=getProductInformation({
    description:{
      ar:"Arabic",
      he:"Hebrew",
      en:"English"
    }
  },"he");

  assert.equal(result.description,"Hebrew");
});

test("empty benefit entries omitted",()=>{
  const result=getProductInformation({
    benefits:[
      translated("QA benefit"),
      translated(" ")
    ]
  },"en");

  assert.equal(result.sections.length,1);

  assert.deepEqual(
    result.sections[0].value,
    ["QA benefit"]
  );
});

test("safety information retained",()=>{
  const result=getProductInformation({
    safety:translated("QA safety text")
  },"ar");

  assert.equal(result.sections[0].key,"safety");
});

test("incomplete FAQs excluded",()=>{
  const result=getProductInformation({
    faq:[
      {
        question:translated("QA question"),
        answer:translated("QA answer")
      },
      {
        question:translated("Incomplete")
      }
    ]
  },"en");

  assert.equal(result.sections[0].value.length,1);
});

test("product information does not invent claims",()=>{
  const result=getProductInformation({
    name:translated("Cleaner")
  },"en");

  assert.equal(result.description,"");
  assert.deepEqual(result.sections,[]);
});

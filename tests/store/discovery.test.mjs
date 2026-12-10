import test from "node:test";
import assert from "node:assert/strict";

import {
  normalizeSearch,matchesQuery,
  discoverProducts,availableNeeds,getSuggestions
} from "../../src/store/preview/discovery.js";

import {
  products
} from "../../src/store/preview/previewData.js";

test("English search is case insensitive",()=>{
  assert.equal(normalizeSearch(" FABRIC "),"fabric");
});

test("Arabic diacritics are ignored",()=>{
  assert.equal(normalizeSearch("تَنْظِيف"),"تنظيف");
});

test("Arabic alef variants are normalized",()=>{
  assert.equal(normalizeSearch("أسطح"),"اسطح");
});

test("Hebrew marks are ignored",()=>{
  assert.equal(normalizeSearch("נִיקּוּי"),"ניקוי");
});

test("Arabic keywords find matching products",()=>{
  assert.equal(
    discoverProducts(products,{query:"كنب"})[0].id,
    "demo-1"
  );
});

test("Hebrew keywords find matching products",()=>{
  assert.equal(
    discoverProducts(products,{query:"וניל"})[0].id,
    "demo-2"
  );
});

test("English keywords find matching products",()=>{
  assert.equal(
    discoverProducts(products,{query:"SOFA"})[0].id,
    "demo-1"
  );
});

test("Multiple search words are combined",()=>{
  assert(matchesQuery(products[0],"fabric cleaner"));
  assert(!matchesQuery(products[0],"fabric vanilla"));
});

test("Unknown query has no results",()=>{
  assert.deepEqual(
    discoverProducts(products,{query:"zzzzzzz"}),[]
  );
});

test("Category filter works",()=>{
  assert.equal(
    discoverProducts(products,{category:"cleaning"}).length,
    2
  );
});

test("Need filter works",()=>{
  assert.equal(
    discoverProducts(products,{
      need:"homeFragrance"
    }).length,
    2
  );
});

test("Maximum price includes exact boundary",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      maxPrice:3490
    }).map(p=>p.id),
    ["demo-3"]
  );
});

test("Ascending price sort is correct",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      sort:"priceLow"
    }).map(p=>p.priceMinor),
    [3490,3990,4490,4990]
  );
});

test("Descending price sort is correct",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      sort:"priceHigh"
    }).map(p=>p.priceMinor),
    [4990,4490,3990,3490]
  );
});

test("Favorites combine with other filters",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      favorites:["demo-1","demo-2"],
      category:"fragrance"
    }).map(p=>p.id),
    ["demo-2"]
  );
});

test("Empty favorite selection returns no results",()=>{
  assert.deepEqual(
    discoverProducts(products,{favorites:[]}),[]
  );
});

test("Search and price filters combine",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      query:"fragrance",maxPrice:4000
    }).map(p=>p.id),
    ["demo-2"]
  );
});

test("Only supported needs appear",()=>{
  assert.deepEqual(
    availableNeeds([products[0]]),["fabrics"]
  );
  assert.deepEqual(availableNeeds([]),[]);
});

test("Suggestions require at least two characters",()=>{
  assert.deepEqual(getSuggestions(products,"a"),[]);
});

test("Suggestions respect result limit",()=>{
  assert.equal(
    getSuggestions(products,"cleaner",1).length,
    1
  );
});

test("Sorting does not mutate source products",()=>{
  const before=JSON.stringify(products);

  discoverProducts(products,{sort:"priceHigh"});

  assert.equal(JSON.stringify(products),before);
});

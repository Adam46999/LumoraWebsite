import test from "node:test";
import assert from "node:assert/strict";
import {discoverProducts} from "../../src/store/preview/discovery.js";

const products=[
  {id:"demo-1",category:"cleaning",priceMinor:2590,name:{en:"Alpha"}},
  {id:"demo-2",category:"fragrance",priceMinor:3990,name:{en:"Beta"}},
  {id:"demo-3",category:"cleaning",priceMinor:5990,name:{en:"Gamma"}}
];

test("V24 price bounds are inclusive",()=>{
  assert.deepEqual(
    discoverProducts(products,{minPrice:2590,maxPrice:3990})
      .map(p=>p.id),
    ["demo-1","demo-2"]
  );
});

test("V24 minimum alone",()=>{
  assert.deepEqual(
    discoverProducts(products,{minPrice:3990}).map(p=>p.id),
    ["demo-2","demo-3"]
  );
});

test("V24 maximum alone",()=>{
  assert.deepEqual(
    discoverProducts(products,{maxPrice:2590}).map(p=>p.id),
    ["demo-1"]
  );
});

test("V24 reset preserves complete catalog",()=>{
  assert.deepEqual(
    discoverProducts(products,{minPrice:null,maxPrice:null}),
    products
  );
});

test("V24 empty results",()=>{
  assert.equal(
    discoverProducts(products,{minPrice:6000}).length,0
  );
});

test("V24 exact price",()=>{
  assert.deepEqual(
    discoverProducts(products,{minPrice:3990,maxPrice:3990})
      .map(p=>p.id),
    ["demo-2"]
  );
});

test("V24 combines category and price",()=>{
  assert.deepEqual(
    discoverProducts(products,{category:"cleaning",minPrice:3000})
      .map(p=>p.id),
    ["demo-3"]
  );
});

test("V24 combines sorting and price",()=>{
  assert.deepEqual(
    discoverProducts(products,{minPrice:2590,sort:"priceHigh"})
      .map(p=>p.id),
    ["demo-3","demo-2","demo-1"]
  );
});

test("V24 combines favorites and price",()=>{
  assert.deepEqual(
    discoverProducts(products,{
      favorites:["demo-1","demo-3"],maxPrice:5000
    }).map(p=>p.id),
    ["demo-1"]
  );
});

test("V24 source products are not mutated",()=>{
  const before=JSON.stringify(products);
  discoverProducts(products,{sort:"priceHigh",minPrice:1000});
  assert.equal(JSON.stringify(products),before);
});
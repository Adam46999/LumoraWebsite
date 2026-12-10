import test from "node:test";
import assert from "node:assert/strict";

import {
  variantPreviewProduct,
  variantPreviewLines,
  resolvePreviewLine,
  previewQuantityLimit,
  previewPurchaseAllowed,
  clampPreviewCart
} from "../../src/store/preview/variantPreviewData.js";

const lines=variantPreviewLines;

test("four independent sample variants",()=>{
  assert.equal(lines.length,4);
  assert.equal(new Set(lines.map(p=>p.id)).size,4);
});

test("private stock fields absent from public projection",()=>{
  for(const v of variantPreviewProduct.variants){
    assert(!Object.hasOwn(v,"stockQuantity"));
  }
});

test("size resolves correct price",()=>{
  assert.equal(
    resolvePreviewLine({size:"1000"}).priceMinor,
    7990
  );
});

test("unknown size rejected",()=>{
  assert.equal(
    resolvePreviewLine({size:"unknown"}),null
  );
});

test("independent quantity limits",()=>{
  assert.equal(previewQuantityLimit(lines[0].id),8);
  assert.equal(previewQuantityLimit(lines[1].id),3);
});

test("original products retain maximum quantity",()=>{
  assert.equal(previewQuantityLimit("demo-1"),99);
});

test("available quantity accepted",()=>{
  assert(previewPurchaseAllowed(lines[0].id,8));
});

test("excess quantity rejected",()=>{
  assert(!previewPurchaseAllowed(lines[0].id,9));
});

test("out of stock cannot be purchased",()=>{
  assert(!previewPurchaseAllowed(lines[2].id,1));
});

test("supplier item cannot enter ordinary cart",()=>{
  assert(!previewPurchaseAllowed(lines[3].id,1));
});

test("supplier lead time retained",()=>{
  assert.equal(lines[3].leadTimeDays,3);
});

test("stored cart is clamped to current sample limits",()=>{
  assert.deepEqual(
    clampPreviewCart({
      [lines[0].id]:99,
      [lines[1].id]:2,
      [lines[2].id]:1,
      [lines[3].id]:1
    },lines),{
      [lines[0].id]:8,
      [lines[1].id]:2
    }
  );
});

test("unknown persisted entries ignored",()=>{
  assert.deepEqual(
    clampPreviewCart({unknown:2},lines),{}
  );
});

test("invalid quantity ignored",()=>{
  assert.deepEqual(
    clampPreviewCart({[lines[0].id]:1.5},lines),{}
  );
});

test("invalid purchase quantity rejected",()=>{
  for(const q of [-1,0,1.5,100,"2"]){
    assert(!previewPurchaseAllowed(lines[0].id,q));
  }
});

test("two variants coexist in cart",()=>{
  assert.deepEqual(
    clampPreviewCart({
      [lines[0].id]:2,
      [lines[1].id]:1
    },lines),{
      [lines[0].id]:2,
      [lines[1].id]:1
    }
  );
});

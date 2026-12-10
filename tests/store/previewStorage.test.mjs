import test from "node:test";
import assert from "node:assert/strict";

import {
  sanitizeCart,
  sanitizeFavorites,
  loadPreviewState,
  savePreviewState
} from "../../src/store/preview/previewStorage.js";

const ids=["a","b"];

test("valid cart is restored",()=>{
  assert.deepEqual(
    sanitizeCart({a:2,b:1},ids),
    {a:2,b:1}
  );
});

test("unknown and invalid cart items are removed",()=>{
  assert.deepEqual(
    sanitizeCart({a:-2,b:1.5,c:5},ids),
    {}
  );
});

test("quantities are capped at 99",()=>{
  assert.deepEqual(
    sanitizeCart({a:10000},ids),
    {a:99}
  );
});

test("invalid saved carts fail safely",()=>{
  for(const v of [null,[],5,"test",false]){
    assert.deepEqual(sanitizeCart(v,ids),{});
  }
});

test("favorites are unique and known",()=>{
  assert.deepEqual(
    sanitizeFavorites(["a","a","b","c",5],ids),
    ["a","b"]
  );
});

test("invalid favorites fail safely",()=>{
  assert.deepEqual(
    sanitizeFavorites({a:true},ids),
    []
  );
});

test("unavailable storage does not crash",()=>{
  const descriptor=Object.getOwnPropertyDescriptor(
    globalThis,"localStorage"
  );

  try{
    Object.defineProperty(globalThis,"localStorage",{
      configurable:true,
      value:{
        getItem(){throw new Error("BLOCKED");},
        setItem(){throw new Error("BLOCKED");}
      }
    });

    assert.deepEqual(
      loadPreviewState("test",{}),{}
    );

    assert.equal(
      savePreviewState("test",{}),false
    );
  }finally{
    if(descriptor){
      Object.defineProperty(
        globalThis,"localStorage",descriptor
      );
    }else{
      delete globalThis.localStorage;
    }
  }
});

test("invalid JSON falls back safely",()=>{
  const descriptor=Object.getOwnPropertyDescriptor(
    globalThis,"localStorage"
  );

  try{
    Object.defineProperty(globalThis,"localStorage",{
      configurable:true,
      value:{
        getItem(){return "{invalid";}
      }
    });

    assert.deepEqual(
      loadPreviewState("test",[]),[]
    );
  }finally{
    if(descriptor){
      Object.defineProperty(
        globalThis,"localStorage",descriptor
      );
    }else{
      delete globalThis.localStorage;
    }
  }
});

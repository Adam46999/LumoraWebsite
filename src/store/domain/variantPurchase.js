import {
  assessQuantity,
  AVAILABILITY,
  PUBLICATION
} from "./catalog.js";

import {
  buildPublicProductDetails
} from "./productDetails.js";

import {
  assertQuantity,
  lineTotal,
  sumMinor
} from "./money.js";

const ID=/^[a-zA-Z0-9_-]{1,100}$/;
export const MAX_LINE_QUANTITY=99;

function validId(value){
  if(typeof value!=="string"||!ID.test(value)){
    throw new Error("INVALID_PURCHASE_ID");
  }

  return value;
}

function quantity(value){
  assertQuantity(value);

  if(value>MAX_LINE_QUANTITY){
    throw new Error("QUANTITY_LIMIT");
  }

  return value;
}

/*
 * Stable and independent identity per product variant.
 */

export function purchaseKey(productId,variantId){
  return validId(productId)+":"+validId(variantId);
}

/*
 * Accept an already validated public product projection.
 * No private stock quantity or cost is required here.
 */

export function resolveVariant(product,selection={}){
  if(!product||!Array.isArray(product.variants)){
    return null;
  }

  if(!selection||
    typeof selection!=="object"||
    Array.isArray(selection)){
    return null;
  }

  const groups=product.optionGroups||[];

  if(Object.keys(selection).length!==groups.length){
    return null;
  }

  if(!groups.every(group=>
    Object.hasOwn(selection,group.id)&&
    group.values.some(
      value=>value.id===selection[group.id]
    )
  )){
    return null;
  }

  return product.variants.find(variant=>{
    const choices=variant.selections||[];

    return choices.length===groups.length&&
      choices.every(choice=>
        Object.hasOwn(selection,choice.groupId)&&
        selection[choice.groupId]===choice.valueId
      );
  })||null;
}

/*
 * Discover combinations matching the current
 * partial selection without inventing variants.
 */

export function compatibleVariants(product,selection={}){
  if(!product||!Array.isArray(product.variants)){
    return [];
  }

  if(!selection||
    typeof selection!=="object"||
    Array.isArray(selection)){
    return [];
  }

  const groups=product.optionGroups||[];

  for(const [key,value] of Object.entries(selection)){
    const group=groups.find(g=>g.id===key);

    if(!group||!group.values.some(v=>v.id===value)){
      return [];
    }
  }

  return product.variants.filter(variant=>
    Object.entries(selection).every(([key,value])=>
      (variant.selections||[]).some(choice=>
        choice.groupId===key&&choice.valueId===value
      )
    )
  );
}

export function variantPriceRange(product){
  const variants=product?.variants||[];

  const eligible=variants.filter(v=>
    v.availability===AVAILABILITY.IN_STOCK||
    v.availability===AVAILABILITY.SUPPLIER
  );

  if(!eligible.length)return null;

  const prices=eligible.map(v=>{
    lineTotal(v.priceMinor,1);
    return v.priceMinor;
  });

  const min=Math.min(...prices);
  const max=Math.max(...prices);

  return {
    minMinor:min,
    maxMinor:max,
    varies:min!==max
  };
}

/*
 * Public browsing status is not an inventory guarantee.
 */

export function purchaseStatus(variant){
  if(!variant){
    return {
      canRequest:false,
      reason:"SELECTION_REQUIRED"
    };
  }

  if(variant.availability===AVAILABILITY.IN_STOCK){
    return {
      canRequest:true,
      reason:"STOCK_VALIDATION_REQUIRED"
    };
  }

  if(variant.availability===AVAILABILITY.SUPPLIER){
    return {
      canRequest:false,
      reason:"SUPPLIER_CONFIRMATION_REQUIRED",
      leadTimeDays:variant.leadTimeDays
    };
  }

  return {
    canRequest:false,
    reason:"UNAVAILABLE"
  };
}

/*
 * Build an untrusted shopping intent.
 * Prices are intentionally excluded from persisted intent.
 */

export function createPurchaseIntent(
  publicProduct,
  selection,
  requestedQuantity
){
  quantity(requestedQuantity);

  const variant=resolveVariant(
    publicProduct,selection
  );

  const status=purchaseStatus(variant);

  if(!status.canRequest){
    throw new Error(status.reason);
  }

  return {
    productId:validId(publicProduct.id),
    variantId:validId(variant.id),
    quantity:requestedQuantity
  };
}

export function mergePurchaseIntent(
  intents,incoming
){
  if(!Array.isArray(intents)){
    throw new Error("INVALID_PURCHASE_INTENTS");
  }

  const merged=new Map();

  function add(intent){
    const key=purchaseKey(
      intent.productId,intent.variantId
    );

    const previous=merged.get(key);

    const nextQuantity=quantity(
      quantity(intent.quantity)+
      (previous?.quantity||0)
    );

    merged.set(key,{
      productId:intent.productId,
      variantId:intent.variantId,
      quantity:nextQuantity
    });
  }

  for(const intent of intents)add(intent);
  add(incoming);

  return [...merged.values()];
}

/*
 * Reference calculation for a future trusted boundary.
 * The catalog must come from a trusted source.
 * This function does not reserve stock or create orders.
 */

export function validatePurchaseIntent(
  catalog,intent
){
  quantity(intent.quantity);

  purchaseKey(intent.productId,intent.variantId);

  const product=catalog.find(
    p=>p.id===intent.productId
  );

  if(!product||
    product.publication!==PUBLICATION.PUBLISHED){
    return {
      eligible:false,
      reason:"PRODUCT_UNAVAILABLE"
    };
  }

  buildPublicProductDetails(product);

  const variant=product.variants.find(
    v=>v.id===intent.variantId
  );

  if(!variant){
    return {
      eligible:false,
      reason:"VARIANT_NOT_FOUND"
    };
  }

  const assessment=assessQuantity(
    variant,intent.quantity
  );

  if(!assessment.eligible)return assessment;

  return {
    eligible:true,
    productId:product.id,
    variantId:variant.id,
    quantity:intent.quantity,
    unitPriceMinor:variant.priceMinor,
    subtotalMinor:lineTotal(
      variant.priceMinor,intent.quantity
    )
  };
}

/*
 * Reject duplicate lines to prevent bypassing
 * quantity and stock limits across repeated entries.
 */

export function quotePurchaseIntents(
  catalog,intents
){
  if(!Array.isArray(intents)||!intents.length){
    throw new Error("EMPTY_PURCHASE_INTENTS");
  }

  const seen=new Set();
  const lines=[];

  for(const intent of intents){
    const key=purchaseKey(
      intent.productId,intent.variantId
    );

    if(seen.has(key)){
      throw new Error("DUPLICATE_PURCHASE_LINE");
    }

    seen.add(key);

    const result=validatePurchaseIntent(
      catalog,intent
    );

    if(!result.eligible){
      return {
        eligible:false,
        failedKey:key,
        reason:result.reason
      };
    }

    lines.push(result);
  }

  return {
    eligible:true,
    lines,
    subtotalMinor:sumMinor(
      lines.map(line=>line.subtotalMinor)
    )
  };
}

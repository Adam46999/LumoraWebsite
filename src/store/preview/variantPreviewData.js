import {
  buildPublicProductDetails
} from "../domain/productDetails.js";

import {
  purchaseKey,
  resolveVariant,
  validatePurchaseIntent
} from "../domain/variantPurchase.js";

const tr=(ar,he,en)=>({ar,he,en});

const parent={
  id:"qa-size-cleaner",
  categoryId:"cleaning",
  publication:"published",
  slug:"qa-size-cleaner",
  name:tr(
    "منظف مفروشات متعدد الأحجام",
    "מנקה ריפודים בגדלים שונים",
    "Multi-size fabric cleaner"
  ),
  description:tr(
    "منتج افتراضي لاختبار اختيار الحجم والسعر والتوفر.",
    "מוצר להדגמת בחירת גודל, מחיר וזמינות.",
    "Sample product for testing size, price and availability."
  ),
  optionGroups:[{
    id:"size",
    label:tr("الحجم","גודל","Size"),
    values:[
      {
        id:"500",
        label:tr("500 مل","500 מ״ל","500 ml")
      },
      {
        id:"1000",
        label:tr("1 لتر","1 ליטר","1 litre")
      },
      {
        id:"2000",
        label:tr("2 لتر","2 ליטר","2 litres")
      },
      {
        id:"3000",
        label:tr("3 لتر","3 ליטר","3 litres")
      }
    ]
  }],
  variants:[
    {
      id:"size-500",
      priceMinor:4990,
      stockQuantity:8,
      availability:"in_stock",
      selections:{size:"500"},
      measure:{amount:500,unit:"ml"}
    },
    {
      id:"size-1000",
      priceMinor:7990,
      stockQuantity:3,
      availability:"in_stock",
      selections:{size:"1000"},
      measure:{amount:1000,unit:"ml"}
    },
    {
      id:"size-2000",
      priceMinor:12990,
      stockQuantity:0,
      availability:"in_stock",
      selections:{size:"2000"},
      measure:{amount:2000,unit:"ml"}
    },
    {
      id:"size-3000",
      priceMinor:15990,
      stockQuantity:0,
      availability:"supplier",
      leadTimeDays:3,
      selections:{size:"3000"},
      measure:{amount:3000,unit:"ml"}
    }
  ]
};

export const variantPreviewProduct=
  buildPublicProductDetails(parent);

export const variantPreviewLines=
  variantPreviewProduct.variants.map(v=>({
    id:purchaseKey(parent.id,v.id),
    parentId:parent.id,
    variantId:v.id,
    category:parent.categoryId,
    name:variantPreviewProduct.name,
    description:variantPreviewProduct.description,
    priceMinor:v.priceMinor,
    availability:v.availability,
    leadTimeDays:v.leadTimeDays,
    size:v.measure.amount+" ml",
    media:variantPreviewProduct.media,
    type:"spray",
    tone:"#dce8dd",
    accent:"#456b50"
  }));

export const variantPreviewCard={
  ...variantPreviewLines[0],
  isVariantPreviewCard:true
};

export function resolvePreviewLine(selection){
  const variant=resolveVariant(
    variantPreviewProduct,selection
  );

  return variantPreviewLines.find(
    line=>line.variantId===variant?.id
  )||null;
}

export function previewQuantityLimit(id){
  const line=variantPreviewLines.find(
    item=>item.id===id
  );

  if(!line)return 99;

  const variant=parent.variants.find(
    item=>item.id===line.variantId
  );

  return variant.availability==="in_stock"
    ?Math.min(99,variant.stockQuantity)
    :0;
}

export function previewPurchaseAllowed(id,quantity){
  if(!Number.isSafeInteger(quantity)||
    quantity<1||quantity>99)return false;

  const line=variantPreviewLines.find(
    item=>item.id===id
  );

  if(!line)return true;

  return validatePurchaseIntent(
    [parent],{
      productId:parent.id,
      variantId:line.variantId,
      quantity
    }
  ).eligible;
}

export function clampPreviewCart(cart,products){
  const result={};

  for(const product of products){
    const raw=Object.hasOwn(cart,product.id)
      ?cart[product.id]:0;

    if(!Number.isSafeInteger(raw)||raw<=0){
      continue;
    }

    const quantity=Math.min(
      raw,previewQuantityLimit(product.id)
    );

    if(quantity>0)result[product.id]=quantity;
  }

  return result;
}

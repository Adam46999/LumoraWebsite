import {
  buildPublicProductDetails
} from "../domain/productDetails.js";

const supportedLanguages=["ar","he","en"];

export function presentationLanguage(lang){
  return supportedLanguages.includes(lang)
    ?lang:"ar";
}

export function localizedPresentationText(
  value,lang
){
  if(!value||typeof value!=="object")return "";

  const text=value[presentationLanguage(lang)];

  return typeof text==="string"
    ?text.trim():"";
}

export function safeImageSource(value){
  if(typeof value!=="string")return null;

  const source=value.trim();

  if(!source||source.length>2048)return null;

  try{
    const parsed=new URL(source);

    if(
      parsed.protocol!=="https:"||
      parsed.username||
      parsed.password
    )return null;

    return parsed.href;

  }catch{
    return null;
  }
}

export function prepareProductPresentation(product){
  return buildPublicProductDetails(product);
}

export function getProductImages(product){
  if(!Array.isArray(product?.media))return [];

  const result=[];
  const seen=new Set();

  for(const item of product.media){
    if(item?.type!=="image")continue;

    if(
      typeof item.id!=="string"||
      !item.id||
      seen.has(item.id)
    )continue;

    const url=safeImageSource(item.url);

    if(!url)continue;

    seen.add(item.id);

    result.push({
      id:item.id,
      url,
      alt:item.alt
    });
  }

  const primary=result.findIndex(
    item=>item.id===product.primaryMediaId
  );

  if(primary>0){
    const [image]=result.splice(primary,1);
    result.unshift(image);
  }

  return result;
}

export function getPrimaryProductImage(product){
  return getProductImages(product)[0]||null;
}

export function getProductInformation(product,lang){
  if(!product||typeof product!=="object"){
    return {
      brand:"",
      description:"",
      sections:[]
    };
  }

  const local=value=>
    localizedPresentationText(value,lang);

  const list=value=>
    Array.isArray(value)
      ?value.map(local).filter(Boolean):[];

  const sections=[];

  for(const [key,value] of [
    ["benefits",list(product.benefits)],
    ["suitableFor",list(product.suitableFor)],
    ["unsuitableFor",list(product.unsuitableFor)]
  ]){
    if(value.length){
      sections.push({
        key,
        type:"list",
        value
      });
    }
  }

  for(const [key,value] of [
    ["usage",local(product.usage)],
    ["safety",local(product.safety)]
  ]){
    if(value){
      sections.push({
        key,
        type:"text",
        value
      });
    }
  }

  const faq=Array.isArray(product.faq)
    ?product.faq.map(item=>({
      question:local(item?.question),
      answer:local(item?.answer)
    })).filter(item=>
      item.question&&item.answer
    ):[];

  if(faq.length){
    sections.push({
      key:"faq",
      type:"faq",
      value:faq
    });
  }

  return {
    brand:typeof product.brand==="string"
      ?product.brand.trim():"",
    description:local(product.description),
    sections
  };
}

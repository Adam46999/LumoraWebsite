export const CART_KEY="lumora.preview.v14.cart";
export const FAVORITES_KEY="lumora.preview.v14.favorites";

export function sanitizeCart(input,ids){
  const result={};

  if(!input||typeof input!=="object"||Array.isArray(input)){
    return result;
  }

  for(const id of ids){
    if(!Object.hasOwn(input,id))continue;

    const value=input[id];

    if(Number.isSafeInteger(value)&&value>0){
      result[id]=Math.min(99,value);
    }
  }

  return result;
}

export function sanitizeFavorites(input,ids){
  if(!Array.isArray(input))return [];

  const allowed=new Set(ids);

  return [...new Set(
    input.filter(id=>
      typeof id==="string"&&allowed.has(id)
    )
  )];
}

export function loadPreviewState(key,fallback){
  try{
    const value=globalThis.localStorage.getItem(key);

    return value===null?fallback:JSON.parse(value);
  }catch{
    return fallback;
  }
}

export function savePreviewState(key,value){
  try{
    globalThis.localStorage.setItem(
      key,JSON.stringify(value)
    );
    return true;
  }catch{
    return false;
  }
}

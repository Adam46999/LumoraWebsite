export const discoveryMeta={
  "demo-1":{
    needs:["fabrics"],
    keywords:[
      "كنب","مفروشات","قماش","تنظيف",
      "ספה","ריפודים","בד",
      "sofa","fabric","upholstery","cleaner"
    ]
  },
  "demo-2":{
    needs:["homeFragrance"],
    keywords:[
      "معطر","عطر","فانيلا","رائحة",
      "וניל","מבשם","ריח",
      "vanilla","fragrance","scent","freshener"
    ]
  },
  "demo-3":{
    needs:["surfaces"],
    keywords:[
      "اسطح","أسطح","سطح","تنظيف",
      "משטח","משטחים","ניקוי",
      "surface","cleaning","cleaner"
    ]
  },
  "demo-4":{
    needs:["homeFragrance"],
    keywords:[
      "معطر","عطر","لافندر","رائحة",
      "לבנדר","מבשם","ריח",
      "lavender","fragrance","scent","freshener"
    ]
  }
};

export function normalizeSearch(value){
  if(typeof value!=="string")return "";

  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu,"")
    .replace(/[أإآٱ]/g,"ا")
    .replace(/ى/g,"ي")
    .replace(/ة/g,"ه")
    .replace(/ـ/g,"")
    .replace(/\s+/g," ")
    .trim();
}

export function matchesQuery(product,query){
  const term=normalizeSearch(query);

  if(!term)return true;

  const metadata=discoveryMeta[product.id];

  const searchable=normalizeSearch([
    ...Object.values(product.name||{}),
    ...(metadata?.keywords||[]),
    product.size||""
  ].join(" "));

  return term.split(" ").every(
    word=>searchable.includes(word)
  );
}

export function discoverProducts(products,options={}){
  const {
    query="",
    category="all",
    need="",
    minPrice=null,
    maxPrice=null,
    sort="recommended",
    favorites=null,
    lang="ar"
  }=options;

  const result=products.filter(product=>{
    if(category!=="all"&&product.category!==category){
      return false;
    }

    if(need&&!discoveryMeta[product.id]?.needs.includes(need)){
      return false;
    }

    if(favorites!==null&&!favorites.includes(product.id)){
      return false;
    }

    if(Number.isSafeInteger(minPrice)&&minPrice>=0){
      if(product.priceMinor<minPrice)return false;
    }

    if(Number.isSafeInteger(maxPrice)&&maxPrice>=0){
      if(product.priceMinor>maxPrice)return false;
    }

    return matchesQuery(product,query);
  });

  if(sort==="priceLow"){
    result.sort((a,b)=>a.priceMinor-b.priceMinor);
  }else if(sort==="priceHigh"){
    result.sort((a,b)=>b.priceMinor-a.priceMinor);
  }else if(sort==="nameOrder"){
    const collator=new Intl.Collator(
      ["ar","he","en"].includes(lang)?lang:"en"
    );

    result.sort((a,b)=>collator.compare(
      a.name[lang]||a.name.en||"",
      b.name[lang]||b.name.en||""
    ));
  }

  return result;
}

export function availableNeeds(products){
  const needs=new Set();

  for(const product of products){
    for(const need of discoveryMeta[product.id]?.needs||[]){
      needs.add(need);
    }
  }

  return [...needs];
}

export function getSuggestions(products,query,limit=4){
  if(normalizeSearch(query).length<2)return [];

  const safeLimit=Number.isSafeInteger(limit)
    ?Math.max(0,Math.min(limit,10)):4;

  return products
    .filter(product=>matchesQuery(product,query))
    .slice(0,safeLimit);
}

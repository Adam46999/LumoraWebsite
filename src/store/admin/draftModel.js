export const DRAFT_KEY="lumora.store.admin.demo.drafts.v1";

export const blankDraft=()=>({
  id:"",
  name:"",
  price:"",
  availability:"unset",
  quantity:"",
  leadDays:"",
  description:"",
  category:"",
  status:"draft",
  updatedAt:""
});

export function normalizeDigits(value){
  return String(value??"")
    .replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-0x660))
    .replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-0x6f0))
    .replace(/٫/g,".");
}

export function priceToMinor(value){
  const text=normalizeDigits(value).trim();

  if(!/^\d{1,6}(\.\d{1,2})?$/.test(text)){
    return null;
  }

  const [whole,fraction=""]=text.split(".");

  return Number(whole)*100+
    Number(fraction.padEnd(2,"0"));
}

export function integerValue(value,max){
  const text=normalizeDigits(value).trim();

  if(!/^\d{1,6}$/.test(text))return null;

  const n=Number(text);

  return Number.isSafeInteger(n)&&n<=max?n:null;
}

export function validateDraft(form){
  const errors={};

  if(!String(form.name||"").trim()){
    errors.name="اسم المنتج مطلوب";
  }else if(form.name.trim().length>120){
    errors.name="الاسم طويل جدًا";
  }

  const price=String(form.price??"").trim();

  if(price&&(
    priceToMinor(price)===null||
    priceToMinor(price)<=0
  )){
    errors.price="أدخل سعرًا صحيحًا أكبر من صفر";
  }

  if(!["unset","stock","supplier","unavailable"]
    .includes(form.availability)){
    errors.availability="اختر حالة توفر صحيحة";
  }

  if(form.availability==="stock"&&
    String(form.quantity??"").trim()&&
    integerValue(form.quantity,999999)===null){
    errors.quantity="أدخل كمية صحيحة";
  }

  if(form.availability==="supplier"&&
    String(form.leadDays??"").trim()){
    const days=integerValue(form.leadDays,365);

    if(days===null||days<1){
      errors.leadDays="أدخل مدة من يوم إلى 365 يومًا";
    }
  }

  if(String(form.description||"").length>3000){
    errors.description="الوصف طويل جدًا";
  }

  if(String(form.category||"").length>80){
    errors.category="اسم القسم طويل جدًا";
  }

  return errors;
}

export function makeDraft(form,id,updatedAt){
  if(Object.keys(validateDraft(form)).length){
    throw new Error("INVALID_DRAFT");
  }

  const price=normalizeDigits(form.price).trim();
  const qty=normalizeDigits(form.quantity).trim();
  const days=normalizeDigits(form.leadDays).trim();

  return {
    id,
    name:String(form.name).trim(),
    price,
    priceMinor:price?priceToMinor(price):null,
    availability:form.availability,
    quantity:form.availability==="stock"?qty:"",
    leadDays:form.availability==="supplier"?days:"",
    description:String(form.description||"").trim(),
    category:String(form.category||"").trim(),
    status:"draft",
    updatedAt
  };
}

export function decodeDrafts(raw){
  if(raw===null)return [];

  const data=JSON.parse(raw);

  if(!Array.isArray(data)||data.length>1000){
    throw new Error("INVALID_STORAGE");
  }

  const ids=new Set();

  return data.map(item=>{
    if(!item||typeof item!=="object"||
      typeof item.id!=="string"||
      !item.id||ids.has(item.id)||
      item.status!=="draft"){
      throw new Error("INVALID_STORED_DRAFT");
    }

    for(const field of [
      "name","price","availability","quantity",
      "leadDays","description","category","updatedAt"
    ]){
      if(typeof item[field]!=="string"){
        throw new Error("INVALID_STORED_FIELD");
      }
    }

    ids.add(item.id);

    return makeDraft(item,item.id,item.updatedAt);
  });
}

export function upsertDraft(items,draft){
  const existing=items.some(p=>p.id===draft.id);

  return existing
    ?items.map(p=>p.id===draft.id?draft:p)
    :[draft,...items];
}

export function formatDraftPrice(minor){
  return Number.isSafeInteger(minor)
    ?(minor/100).toFixed(2)+" ₪"
    :"السعر غير محدد";
}

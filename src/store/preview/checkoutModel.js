export const emptyCheckout=()=>({
  name:"",
  phone:"",
  town:"",
  address:"",
  note:""
});

export function normalizeDigits(value){
  return String(value??"")
    .replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660))
    .replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0));
}

export function normalizePhone(value){
  let phone=normalizeDigits(value)
    .trim().replace(/[\s\-()]/g,"");

  if(phone.startsWith("00972")){
    phone="0"+phone.slice(5);
  }else if(phone.startsWith("+972")){
    phone="0"+phone.slice(4);
  }

  return /^05\d{8}$/.test(phone)
    ?"+972"+phone.slice(1)
    :null;
}

export function validateContact(form){
  const errors={};
  const name=String(form.name??"").trim();

  if(name.length<2||name.length>100){
    errors.name="name";
  }

  if(!normalizePhone(form.phone)){
    errors.phone="phone";
  }

  return errors;
}

export function validateDelivery(form){
  const errors={};

  const town=String(form.town??"").trim();
  const address=String(form.address??"").trim();
  const note=String(form.note??"");

  if(town.length<2||town.length>100){
    errors.town="town";
  }

  if(address.length<3||address.length>250){
    errors.address="address";
  }

  if(note.length>300){
    errors.note="note";
  }

  return errors;
}

export function validateStep(form,step){
  if(step===0)return validateContact(form);
  if(step===1)return validateDelivery(form);

  return {
    ...validateContact(form),
    ...validateDelivery(form)
  };
}

import React,{useEffect,useRef,useState} from "react";
import {
  Check,ArrowRight,ArrowLeft,Lock,
  ShoppingBag,Wallet,Truck,User,MapPin,Pencil
} from "lucide-react";

import {
  validateStep
} from "./checkoutModel.js";
import {lineTotal} from "../domain/money.js";

const copy={
  ar:{
    title:"إتمام الطلب",
    steps:["التواصل","التوصيل","المراجعة"],
    contact:"كيف نتواصل معك؟",
    delivery:"وين نوصلك الطلب؟",
    review:"راجع طلبك",
    name:"الاسم الكامل",
    phone:"رقم الهاتف",
    town:"البلد",
    address:"العنوان",
    note:"ملاحظات للتوصيل",
    optional:"اختياري",
    addressHint:"الشارع ورقم البيت",
    nameHint:"الاسم الكامل",
    townHint:"اسم البلد",
    next:"متابعة",
    back:"رجوع",
    cart:"العودة للسلة",
    subtotal:"مجموع المنتجات",
    deliveryFee:"رسوم التوصيل",
    pending:"غير محددة بعد",
    payment:"طريقة الدفع",
    cod:"الدفع عند الاستلام — مخطط",
    guest:"بدون إنشاء حساب",
    preview:"معاينة فقط — استخدم بيانات وهمية",
    blocked:"إرسال الطلب غير متاح حاليًا",
    noItems:"السلة فارغة",
    errors:{
      name:"أدخل اسمًا صحيحًا",
      phone:"أدخل رقم هاتف محمول إسرائيلي صحيح",
      town:"أدخل اسم البلد",
      address:"أدخل عنوانًا واضحًا",
      note:"الملاحظات طويلة جدًا"
    }
  },
  he:{
    title:"השלמת ההזמנה",
    steps:["פרטי קשר","משלוח","בדיקה"],
    contact:"איך ניצור איתך קשר?",
    delivery:"לאן לשלוח את ההזמנה?",
    review:"בדיקת ההזמנה",
    name:"שם מלא",
    phone:"מספר טלפון",
    town:"יישוב",
    address:"כתובת",
    note:"הערות למשלוח",
    optional:"לא חובה",
    addressHint:"רחוב ומספר בית",
    nameHint:"שם מלא",
    townHint:"שם היישוב",
    next:"המשך",
    back:"חזרה",
    cart:"חזרה לסל",
    subtotal:"סכום המוצרים",
    deliveryFee:"דמי משלוח",
    pending:"טרם נקבעו",
    payment:"אמצעי תשלום",
    cod:"תשלום בעת המסירה — מתוכנן",
    guest:"ללא פתיחת חשבון",
    preview:"תצוגה מקדימה בלבד — פרטים דמיוניים",
    blocked:"שליחת הזמנה אינה זמינה כעת",
    noItems:"הסל ריק",
    errors:{
      name:"יש להזין שם תקין",
      phone:"יש להזין מספר נייד ישראלי תקין",
      town:"יש להזין יישוב",
      address:"יש להזין כתובת ברורה",
      note:"ההערה ארוכה מדי"
    }
  },
  en:{
    title:"Checkout",
    steps:["Contact","Delivery","Review"],
    contact:"How can we reach you?",
    delivery:"Where should we deliver?",
    review:"Review your order",
    name:"Full name",
    phone:"Phone number",
    town:"Town or city",
    address:"Address",
    note:"Delivery notes",
    optional:"Optional",
    addressHint:"Street and house number",
    nameHint:"Full name",
    townHint:"Town or city",
    next:"Continue",
    back:"Back",
    cart:"Back to cart",
    subtotal:"Items subtotal",
    deliveryFee:"Delivery fee",
    pending:"Not yet calculated",
    payment:"Payment method",
    cod:"Cash on delivery — planned",
    guest:"No account required",
    preview:"Preview only — use fictional details",
    blocked:"Order submission is unavailable",
    noItems:"Your cart is empty",
    errors:{
      name:"Enter a valid name",
      phone:"Enter a valid Israeli mobile number",
      town:"Enter your town or city",
      address:"Enter a clear address",
      note:"The note is too long"
    }
  }
};


const reviewCopy={
  ar:{
    contact:"معلومات التواصل",
    delivery:"عنوان التوصيل",
    edit:"تعديل",
    order:"منتجات طلبك",
    qty:"الكمية",
    size:"الحجم",
    pieces:"قطع",
    beforeDelivery:"المجموع قبل التوصيل",
    paymentHint:"طريقة الدفع المخططة للإصدار الأول",
    finishEdit:"حفظ التعديل",
    checkoutReview:"مراجعة الطلب",
    unit:"للقطعة"
  },
  he:{
    contact:"פרטי קשר",
    delivery:"כתובת למשלוח",
    edit:"עריכה",
    order:"מוצרי ההזמנה",
    qty:"כמות",
    size:"נפח",
    pieces:"יחידות",
    beforeDelivery:"סכום לפני משלוח",
    paymentHint:"אמצעי התשלום המתוכנן לגרסה הראשונה",
    finishEdit:"שמירת השינוי",
    checkoutReview:"בדיקת ההזמנה",
    unit:"ליחידה"
  },
  en:{
    contact:"Contact details",
    delivery:"Delivery address",
    edit:"Edit",
    order:"Your items",
    qty:"Quantity",
    size:"Size",
    pieces:"items",
    beforeDelivery:"Total before delivery",
    paymentHint:"Payment method planned for the first release",
    finishEdit:"Save changes",
    checkoutReview:"Review order",
    unit:"per item"
  }
};

export default function CheckoutPreview({
  lang,cart,products,total,formatMoney,onBack,
  form,setForm,renderProduct
}){
  const t=copy[lang]||copy.ar;
  const rt=reviewCopy[lang]||reviewCopy.ar;

  const [step,setStep]=useState(0);
  const [returnToReview,setReturnToReview]=useState(false);
  const editSnapshot=useRef(null);
  const [errors,setErrors]=useState({});
  const [notesOpen,setNotesOpen]=useState(false);

  const scrollRef=useRef(null);
  const titleRef=useRef(null);

  const lines=products.filter(p=>cart[p.id]);
  const quantity=Object.values(cart)
    .reduce((a,b)=>a+b,0);

  useEffect(()=>{
    scrollRef.current?.scrollTo({top:0});
    titleRef.current?.focus({preventScroll:true});
  },[step]);

  function change(key,value){
    setForm(previous=>({...previous,[key]:value}));
    setErrors(previous=>({...previous,[key]:undefined}));
  }

  function editStep(target){
    editSnapshot.current={...form};
    setReturnToReview(true);
    setErrors({});
    setStep(target);
  }

  function back(){
    if(returnToReview){
      if(editSnapshot.current){
        setForm(editSnapshot.current);
      }

      editSnapshot.current=null;
      setReturnToReview(false);
      setErrors({});
      setStep(2);
      return;
    }

    if(step===0){
      onBack();
      return;
    }

    setErrors({});
    setStep(previous=>previous-1);
  }

  function next(event){
    event.preventDefault();

    if(step>=2||quantity===0)return;

    const result=validateStep(form,step);
    setErrors(result);

    if(result.note)setNotesOpen(true);

    if(Object.keys(result).length){
      requestAnimationFrame(()=>{
        scrollRef.current
          ?.querySelector('[aria-invalid="true"]')
          ?.focus();
      });

      return;
    }

    if(returnToReview){
      const reviewErrors=validateStep(form,2);

      if(Object.keys(reviewErrors).length){
        setErrors(reviewErrors);

        setStep(
          reviewErrors.name||reviewErrors.phone
            ?0:1
        );

        return;
      }

      editSnapshot.current=null;
      setReturnToReview(false);
      setStep(2);
      return;
    }

    setStep(previous=>Math.min(2,previous+1));
  }

  function field(key,label,placeholder,options={}){
    const invalid=Boolean(errors[key]);

    const props={
      id:"lp-checkout-"+key,
      value:form[key],
      placeholder,
      maxLength:options.max||100,
      "aria-invalid":invalid,
      "aria-describedby":invalid
        ?"lp-checkout-error-"+key:undefined,
      onChange:e=>change(key,e.target.value)
    };

    return (
      <div className="lp-checkout-field">
        <label htmlFor={props.id}>{label}</label>

        {options.multiline?(
          <textarea
            {...props}
            rows={3}
            autoComplete="off"
          />
        ):(
          <input
            {...props}
            type={key==="phone"?"tel":"text"}
            dir={key==="phone"?"ltr":"auto"}
            autoComplete="off"
            inputMode={key==="phone"?"tel":"text"}
          />
        )}

        {invalid&&(
          <small
            id={"lp-checkout-error-"+key}
            role="alert">
            {t.errors[key]}
          </small>
        )}
      </div>
    );
  }

  return (
    <form className="lp-checkout-preview"
      noValidate onSubmit={next}>

      <div className="lp-checkout-progress"
        aria-label={t.title}>
        {t.steps.map((label,i)=>(
          <div key={label}
            className={
              "lp-checkout-progress-step "+
              (i<=step?"is-reached":"")
            }
            aria-current={i===step?"step":undefined}>
            <span>
              {i<step
                ?<Check size={16}/>
                :i+1}
            </span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>

      <div className="lp-checkout-scroll"
        ref={scrollRef}>

        <p className="lp-checkout-disclosure">
          <Lock size={15} aria-hidden="true"/>
          {t.preview}
        </p>

        <h3 ref={titleRef} tabIndex={-1}>
          {step===0?t.contact:
           step===1?t.delivery:t.review}
        </h3>

        {quantity===0?(
          <p>{t.noItems}</p>
        ):step===0?(
          <>
            {field(
              "name",t.name,t.nameHint
            )}

            {field(
              "phone",t.phone,"05X-XXXXXXX",
              {max:24}
            )}

            <p className="lp-checkout-hint">
              <Check size={15}/>
              {t.guest}
            </p>
          </>
        ):step===1?(
          <>
            {field(
              "town",t.town,t.townHint
            )}

            {field(
              "address",t.address,t.addressHint,
              {multiline:true,max:250}
            )}

            <button type="button"
              className="lp-checkout-notes-toggle"
              aria-expanded={notesOpen}
              onClick={()=>setNotesOpen(v=>!v)}>
              {notesOpen?"−":"+"} {t.note}
              {" · "+t.optional}
            </button>

            {notesOpen&&field(
              "note",t.note,"",
              {multiline:true,max:300}
            )}

            <p className="lp-checkout-hint">
              <Truck size={17}/>
              {t.deliveryFee}: {t.pending}
            </p>
          </>
        ):(
          <>

            <section className="lp-review-details">

              <div className="lp-review-detail-section">

                <div className="lp-review-section-heading">
                  <User size={19} aria-hidden="true"/>
                  <h4>{rt.contact}</h4>

                  <button type="button"
                    className="lp-review-edit"
                    aria-label={rt.edit+" — "+rt.contact}
                    onClick={()=>editStep(0)}>
                    <Pencil size={14}/>
                    {rt.edit}
                  </button>
                </div>

                <div className="lp-review-detail-content">
                  <strong>{form.name.trim()}</strong>
                  <span dir="ltr">{form.phone}</span>
                </div>

              </div>

              <div className="lp-review-detail-section">

                <div className="lp-review-section-heading">
                  <MapPin size={19} aria-hidden="true"/>
                  <h4>{rt.delivery}</h4>

                  <button type="button"
                    className="lp-review-edit"
                    aria-label={rt.edit+" — "+rt.delivery}
                    onClick={()=>editStep(1)}>
                    <Pencil size={14}/>
                    {rt.edit}
                  </button>
                </div>

                <div className="lp-review-detail-content">
                  <strong>{form.town.trim()}</strong>
                  <span>{form.address.trim()}</span>

                  {form.note.trim()&&(
                    <small>{form.note.trim()}</small>
                  )}
                </div>

              </div>

            </section>

            <section className="lp-review-order">

              <div className="lp-review-order-heading">
                <h4>{rt.order}</h4>
                <span>{quantity} {rt.pieces}</span>
              </div>

              {lines.map(p=>(
                <article key={p.id}
                  className="lp-review-product">

                  <div className="lp-review-thumbnail">
                    {renderProduct(p)}
                  </div>

                  <div className="lp-review-product-copy">
                    <strong>{p.name[lang]}</strong>

                    <small>
                      <bdi dir="ltr">{p.size}</bdi>
                      {" · "}
                      {rt.qty}: {cart[p.id]}
                    </small>

                    <small>
                      <bdi dir="ltr">
                        {formatMoney(p.priceMinor)}
                      </bdi>
                      {" "}{rt.unit}
                    </small>
                  </div>

                  <strong
                    className="lp-review-product-total"
                    dir="ltr">
                    {formatMoney(
                      lineTotal(p.priceMinor,cart[p.id])
                    )}
                  </strong>

                </article>
              ))}

            </section>

            <div className="lp-checkout-payment">
              <Wallet size={22}/>
              <div>
                <small>{t.payment}</small>
                <strong>{t.cod}</strong>
                <small>{rt.paymentHint}</small>
              </div>
            </div>
          </>
        )}

      </div>

      <footer className="lp-checkout-footer">

        <div className="lp-checkout-delivery">
          <span>{t.deliveryFee}</span>
          <span>{t.pending}</span>
        </div>

        <div className="lp-checkout-subtotal">
          <span>{rt.beforeDelivery}</span>
          <strong dir="ltr">
            {formatMoney(total)}
          </strong>
        </div>

        <div className="lp-checkout-actions">
          <button type="button"
            className="lp-checkout-back"
            onClick={back}>
            {lang==="en"
              ?<ArrowLeft size={18}/>
              :<ArrowRight size={18}/>}
            {step===0?t.cart:t.back}
          </button>

          <button type="submit"
            className="lp-checkout-next"
            disabled={step===2||quantity===0}>
            {step===2
              ?<><Lock size={17}/>{t.blocked}</>
              :<>{returnToReview?rt.finishEdit:t.next}{lang==="en"
                ?<ArrowRight size={18}/>
                :<ArrowLeft size={18}/>}</>}
          </button>
        </div>
      </footer>
    </form>
  );
}

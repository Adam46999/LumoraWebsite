import React,{useState,useEffect,useRef} from "react";
import {
  Package,Plus,ArrowRight,ChevronDown,
  ShoppingBag,Lock,Search,Check,
  FileText,LayoutDashboard,AlertCircle
} from "lucide-react";

import {
  DRAFT_KEY,blankDraft,validateDraft,
  makeDraft,decodeDrafts,upsertDraft,
  formatDraftPrice
} from "./draftModel.js";

import "./simpleAdmin.css";

const availabilityLabels={
  unset:"تحديد لاحقًا",
  stock:"متوفر بالمخزون",
  supplier:"حسب الطلب من المورد",
  unavailable:"غير متوفر"
};

function initialLoad(){
  try{
    return {
      items:decodeDrafts(localStorage.getItem(DRAFT_KEY)),
      error:""
    };
  }catch{
    return {
      items:[],
      error:"تعذر قراءة المسودات المحفوظة. الحفظ متوقف لحماية البيانات السابقة."
    };
  }
}

export default function SimpleAdmin(){
  const [initial]=useState(initialLoad);
  const [items,setItems]=useState(initial.items);
  const [page,setPage]=useState("home");
  const [form,setForm]=useState(blankDraft);
  const [original,setOriginal]=useState(blankDraft);
  const [advanced,setAdvanced]=useState(false);
  const [errors,setErrors]=useState({});
  const [query,setQuery]=useState("");
  const [message,setMessage]=useState("");
  const [saveError,setSaveError]=useState(initial.error);
  const [busy,setBusy]=useState(false);
  const saving=useRef(false);
  const heading=useRef(null);

  const dirty=page==="editor"&&
    JSON.stringify(form)!==JSON.stringify(original);

  useEffect(()=>{
    if(!dirty)return;

    const warn=e=>{
      e.preventDefault();
      e.returnValue="";
    };

    window.addEventListener("beforeunload",warn);

    return ()=>window.removeEventListener(
      "beforeunload",warn
    );
  },[dirty]);

  useEffect(()=>{
    if(!message)return;

    const timer=setTimeout(()=>setMessage(""),3500);

    return ()=>clearTimeout(timer);
  },[message]);

  useEffect(()=>{
    window.scrollTo(0,0);
    heading.current?.focus({preventScroll:true});
  },[page]);

  function navigate(next){
    if(dirty&&!window.confirm(
      "في تعديلات غير محفوظة. بدك تطلع بدون حفظ؟"
    ))return;

    setPage(next);
    setErrors({});
  }

  function openEditor(item=null){
    const next=item?{...item}:blankDraft();

    setForm(next);
    setOriginal({...next});
    setErrors({});
    setAdvanced(false);
    setPage("editor");
  }

  function change(key,value){
    setForm(previous=>({
      ...previous,[key]:value
    }));

    setErrors(previous=>({
      ...previous,[key]:undefined
    }));
  }

  function save(event){
    event.preventDefault();

    if(saving.current||initial.error)return;

    const validation=validateDraft(form);
    setErrors(validation);

    if(Object.keys(validation).length){
      if(Object.keys(validation).some(k=>
        !["name","price"].includes(k)
      ))setAdvanced(true);

      requestAnimationFrame(()=>{
        document.querySelector(
          '[aria-invalid="true"]'
        )?.focus();
      });

      return;
    }

    saving.current=true;
    setBusy(true);
    setSaveError("");

    try{
      const current=decodeDrafts(
        localStorage.getItem(DRAFT_KEY)
      );

      if(JSON.stringify(current)!==JSON.stringify(items)){
        throw new Error("STORAGE_CHANGED");
      }

      const draft=makeDraft(
        form,
        form.id||crypto.randomUUID(),
        new Date().toISOString()
      );

      const next=upsertDraft(current,draft);

      localStorage.setItem(
        DRAFT_KEY,JSON.stringify(next)
      );

      setItems(next);
      setOriginal({...draft});
      setForm({...draft});
      setPage("products");
      setMessage("تم حفظ المسودة");
    }catch(error){
      setSaveError(
        error.message==="STORAGE_CHANGED"
          ?"البيانات تغيرت في نافذة ثانية. احفظ معلوماتك خارج الصفحة ثم حدّثها."
          :"تعذر حفظ المسودة. معلوماتك ما زالت في النموذج."
      );
    }finally{
      saving.current=false;
      setBusy(false);
    }
  }

  const visible=items.filter(item=>
    [item.name,item.category]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  function field(key,label,placeholder,options={}){
    return (
      <label className="lsa-simple-field">
        <span>{label}</span>

        {options.multiline?(
          <textarea
            rows={3}
            value={form[key]}
            placeholder={placeholder}
            maxLength={3000}
            aria-invalid={Boolean(errors[key])}
            onChange={e=>change(key,e.target.value)}
          />
        ):(
          <input
            type="text"
            inputMode={options.mode||"text"}
            value={form[key]}
            placeholder={placeholder}
            maxLength={options.max||120}
            dir={options.dir||"auto"}
            aria-invalid={Boolean(errors[key])}
            onChange={e=>change(key,e.target.value)}
          />
        )}

        {errors[key]&&(
          <small className="lsa-simple-error">
            {errors[key]}
          </small>
        )}
      </label>
    );
  }

  return (
    <div className="lsa-simple" dir="rtl">
      <header className="lsa-header">
        <div className="lsa-header-inner">
          <div className="lsa-brand">
            <img src="/lumora-icon.png"
              alt="" width="42" height="42"/>
            <div>
              <strong>LUMORA</strong>
              <small>STORE ADMIN</small>
            </div>
          </div>

          <a className="lsa-header-link"
            href="/store-preview.html"
            onClick={event=>{
              if(dirty&&!window.confirm(
                "الخروج بدون حفظ التعديلات؟"
              ))event.preventDefault();
            }}>
            <ShoppingBag size={18}/>
            <span>معاينة المتجر</span>
          </a>
        </div>
      </header>

      <main className={
        "lsa-simple-main "+
        (page==="editor"?"is-editor":"")
      }>
        <div className="lsa-simple-notice">
          <Lock size={15} aria-hidden="true"/>
          معاينة محلية — لا تدخل بيانات حقيقية
        </div>

        {saveError&&(
          <div role="alert" className="lsa-simple-alert">
            <AlertCircle size={19}/>
            <span>{saveError}</span>
          </div>
        )}

        {page==="home"&&(
          <>
            <h1 ref={heading} tabIndex={-1}>
              إدارة المتجر
            </h1>

            <section className="lsa-simple-welcome">
              <span className="lsa-simple-kicker">
                خلينا نبلّش
              </span>

              <h2>جهّز منتجات متجرك</h2>

              <p>
                أضف منتجاتك كمسودات.
                بتقدر تكمل تفاصيلها بأي وقت.
              </p>

              <button className="lsa-primary"
                disabled={Boolean(initial.error)}
                onClick={()=>openEditor()}>
                <Plus size={21}/>
                إضافة منتج
              </button>
            </section>

            <button className="lsa-simple-overview"
              onClick={()=>navigate("products")}>
              <Package size={23}/>
              <span>
                <strong>المنتجات</strong>
                <small>{items.length} مسودة</small>
              </span>
              <ChevronDown size={19}
                className="lsa-simple-arrow"/>
            </button>
          </>
        )}

        {page==="products"&&(
          <>
            <div className="lsa-simple-heading">
              <h1 ref={heading} tabIndex={-1}>
                المنتجات
              </h1>

              <button className="lsa-simple-add"
                disabled={Boolean(initial.error)}
                onClick={()=>openEditor()}>
                <Plus size={19}/>
                إضافة منتج
              </button>
            </div>

            {items.length>0&&(
              <label className="lsa-simple-search">
                <Search size={19} aria-hidden="true"/>
                <input value={query}
                  aria-label="البحث بالمنتجات"
                  placeholder="ابحث عن منتج"
                  onChange={e=>setQuery(e.target.value)}/>
              </label>
            )}

            {!visible.length?(
              <section className="lsa-empty">
                <div className="lsa-empty-icon">
                  <Package size={32}/>
                </div>

                <h2>
                  {items.length
                    ?"ما لقينا منتجات مطابقة"
                    :"ما أضفت منتجات بعد"}
                </h2>

                <p>
                  {items.length
                    ?"جرّب اسمًا ثانيًا."
                    :"أضف أول منتج واحفظه كمسودة."}
                </p>

                {items.length>0?(
                  <button className="lsa-secondary"
                    onClick={()=>setQuery("")}>
                    عرض كل المنتجات
                  </button>
                ):(
                  <button className="lsa-primary"
                    disabled={Boolean(initial.error)}
                    onClick={()=>openEditor()}>
                    <Plus size={20}/>
                    إضافة أول منتج
                  </button>
                )}
              </section>
            ):(
              <div className="lsa-draft-list">
                {visible.map(item=>(
                  <button key={item.id}
                    className="lsa-draft-row"
                    onClick={()=>openEditor(item)}>
                    <span className="lsa-draft-icon">
                      <Package size={23}/>
                    </span>
                    <span className="lsa-draft-info">
                      <strong>{item.name}</strong>
                      <small>
                        {item.category||"بدون قسم"}
                      </small>
                      <small dir="auto">
                        {formatDraftPrice(item.priceMinor)}
                      </small>
                    </span>
                    <span className="lsa-draft-state">
                      مسودة
                    </span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {page==="editor"&&(
          <>
            <div className="lsa-simple-heading">
              <div className="lsa-editor-title">
                <button className="lsa-back"
                  aria-label="العودة للمنتجات"
                  onClick={()=>navigate("products")}>
                  <ArrowRight size={20}/>
                </button>

                <h1 ref={heading} tabIndex={-1}>
                  {form.id?"تعديل المنتج":"منتج جديد"}
                </h1>
              </div>

              <span className="lsa-draft-state">
                مسودة
              </span>
            </div>

            <form noValidate onSubmit={save}>
              <section className="lsa-simple-panel">
                {field(
                  "name","اسم المنتج",
                  "مثلاً: منظف المفروشات"
                )}

                <div className="lsa-price-field">
                  {field(
                    "price","سعر البيع (₪)",
                    "0.00",
                    {mode:"decimal",max:10,dir:"ltr"}
                  )}
                </div>

                <p className="lsa-simple-hint">
                  الاسم يكفي لحفظ مسودة.
                  بتقدر تحدد السعر لاحقًا.
                </p>
              </section>

              <section className="lsa-simple-panel">
                <button
                  type="button"
                  className="lsa-advanced-toggle"
                  aria-expanded={advanced}
                  aria-controls="lsa-advanced-fields"
                  onClick={()=>setAdvanced(v=>!v)}
                >
                  <FileText size={20}/>
                  <span>
                    <strong>تفاصيل إضافية</strong>
                    <small>اختياري — حسب الحاجة</small>
                  </span>
                  <ChevronDown size={20}
                    style={{
                      transform:advanced
                        ?"rotate(180deg)":"none"
                    }}/>
                </button>

                {advanced&&(
                  <div id="lsa-advanced-fields"
                    className="lsa-advanced-fields">
                    {field(
                      "category","اسم القسم",
                      "مثلاً: المعطرات",
                      {max:80}
                    )}

                    <p className="lsa-simple-hint">
                      اسم مؤقت للفرز.
                      إدارة الأقسام الفعلية ستضاف لاحقًا.
                    </p>

                    <fieldset className="lsa-availability">
                      <legend>توفر المنتج</legend>

                      {Object.entries(
                        availabilityLabels
                      ).map(([value,label])=>(
                        <label key={value}
                          className={
                            form.availability===value
                              ?"selected":""
                          }>
                          <input type="radio"
                            name="availability"
                            value={value}
                            checked={
                              form.availability===value
                            }
                            onChange={()=>
                              change("availability",value)
                            }/>
                          <span>{label}</span>
                          {form.availability===value&&(
                            <Check size={17}
                              aria-hidden="true"/>
                          )}
                        </label>
                      ))}
                    </fieldset>

                    {form.availability==="stock"&&
                      field(
                        "quantity","الكمية المتوفرة",
                        "0",
                        {mode:"numeric",max:6,dir:"ltr"}
                      )}

                    {form.availability==="supplier"&&
                      field(
                        "leadDays","مدة التوريد بالأيام",
                        "عدد الأيام",
                        {mode:"numeric",max:3,dir:"ltr"}
                      )}

                    {field(
                      "description","وصف المنتج",
                      "اكتب وصفًا مختصرًا",
                      {multiline:true}
                    )}
                  </div>
                )}
              </section>

              <div className="lsa-editor-footer">
                <button type="submit"
                  disabled={
                    busy||Boolean(initial.error)
                  }
                  className="lsa-primary">
                  <Check size={21}/>
                  {busy?"جاري الحفظ":"حفظ كمسودة"}
                </button>
                <small>
                  لن يتم نشر المنتج في المتجر
                </small>
              </div>
            </form>
          </>
        )}
      </main>

      {page!=="editor"&&(
        <nav className="lsa-simple-nav"
          aria-label="التنقل الإداري">
          <button
            aria-current={
              page==="home"?"page":undefined
            }
            onClick={()=>navigate("home")}>
            <LayoutDashboard size={22}/>
            الرئيسية
          </button>

          <button
            aria-current={
              page==="products"?"page":undefined
            }
            onClick={()=>navigate("products")}>
            <Package size={22}/>
            المنتجات
          </button>
        </nav>
      )}

      {message&&(
        <div role="status" className="lsa-simple-toast">
          <Check size={19}/>
          {message}
        </div>
      )}
    </div>
  );
}

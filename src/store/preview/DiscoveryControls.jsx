import {discoveryMeta} from "./discovery.js";
import React,{useEffect,useRef,useState} from "react";
import {
  Armchair,Sparkles,Flower2,SlidersHorizontal,
  Check,X
} from "lucide-react";

const needsConfig={
  fabrics:{Icon:Armchair,tone:"fabric"},
  surfaces:{Icon:Sparkles,tone:"surface"},
  homeFragrance:{Icon:Flower2,tone:"fragrance"}
};


const smartNeedCopy={
  ar:{
    title:"تسوّق حسب احتياجك",
    clear:"إلغاء الاختيار",
    one:"منتج",
    many:"منتجات"
  },
  he:{
    title:"קנייה לפי צורך",
    clear:"ביטול הבחירה",
    one:"מוצר",
    many:"מוצרים"
  },
  en:{
    title:"Shop by need",
    clear:"Clear selection",
    one:"product",
    many:"products"
  }
};


const mobileNeedNames={
  ar:{
    fabrics:"تنظيف الأقمشة",
    surfaces:"تنظيف البيت",
    homeFragrance:"روائح للبيت"
  },
  he:{
    fabrics:"ניקוי בדים",
    surfaces:"ניקיון הבית",
    homeFragrance:"ניחוחות לבית"
  },
  en:{
    fabrics:"Fabric cleaning",
    surfaces:"Home cleaning",
    homeFragrance:"Home fragrances"
  }
};

function needCountText(count,lang,copy){
  if(lang==="ar"){
    const number=new Intl.NumberFormat("ar").format(count);

    if(count===1)return "منتج واحد";
    if(count===2)return "منتجان";
    if(count>=3&&count<=10)return number+" منتجات";

    return number+" منتج";
  }

  return count+" "+(count===1?copy.one:copy.many);
}

export function NeedSelector({
  needs,value,onChange,t,products,lang
}){
  const copy=smartNeedCopy[lang]||
    smartNeedCopy.ar;

  const available=needs.map(key=>({
    key,
    count:products.filter(p=>
      discoveryMeta[p.id]?.needs?.includes(key)
    ).length
  })).filter(item=>
    item.count>0&&needsConfig[item.key]
  );

  if(!available.length)return null;

  return (
    <section
      className="lp-needs lp-smart-needs"
      aria-labelledby="lp-smart-needs-title"
    >
      <div className="lp-smart-needs-heading">
        <h2 id="lp-smart-needs-title">
          {copy.title}
        </h2>

        {value&&(
          <button
            type="button"
            className="lp-smart-needs-clear"
            onClick={()=>onChange("")}
          >
            <X size={15} aria-hidden="true"/>
            {copy.clear}
          </button>
        )}
      </div>

      <div className="lp-smart-needs-grid"
        style={{
          "--need-columns":
            Math.min(available.length,3)
        }}
      >
        {available.map(({key,count})=>{
          const config=needsConfig[key];
          const Icon=config.Icon;
          const selected=value===key;

          return (
            <button
              key={key}
              type="button"
              className={
                "lp-smart-need "+config.tone
              }
              data-need={key}
              aria-pressed={selected}
              onClick={()=>onChange(
                selected?"":key
              )}
            >
              <span className="lp-smart-need-icon">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true"/>
              </span>

              <span className="lp-smart-need-copy">
                <strong>{(mobileNeedNames[lang]||mobileNeedNames.ar)[key]||t[key]}</strong>
                <small>
                  {needCountText(count,lang,copy)}
                </small>
              </span>

              {selected&&(
                <Check
                  size={15}
                  className="lp-smart-need-check"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function keepFilterFocus(event){
  if(event.key!=="Tab"||event.defaultPrevented)return;
  if(event.altKey||event.ctrlKey||event.metaKey)return;

  const dialog=event.currentTarget;

  const candidates=Array.from(
    dialog.querySelectorAll(
      'button,input,select,textarea,a[href],[tabindex]'
    )
  ).filter(el=>{
    if(el.disabled||el.tabIndex<0)return false;
    if(el.closest('[inert],[hidden],[aria-hidden="true"]'))return false;
    if(!el.getClientRects().length)return false;

    const style=window.getComputedStyle(el);

    if(
      style.visibility==="hidden"||
      style.display==="none"
    )return false;

    if(el instanceof HTMLInputElement&&el.type==="radio"){
      const checked=Array.from(
        dialog.querySelectorAll('input[type="radio"]')
      ).find(r=>
        r.name===el.name&&r.checked&&!r.disabled
      );

      if(checked&&checked!==el)return false;
    }

    return true;
  });

  if(!candidates.length){
    event.preventDefault();
    dialog.focus({preventScroll:true});
    return;
  }

  const first=candidates[0];
  const last=candidates[candidates.length-1];
  const active=document.activeElement;

  if(!candidates.includes(active)){
    event.preventDefault();
    (event.shiftKey?last:first).focus();
    return;
  }

  if(event.shiftKey&&active===first){
    event.preventDefault();
    last.focus();
  }else if(!event.shiftKey&&active===last){
    event.preventDefault();
    first.focus();
  }
}

const filterCopy={
  ar:{
    range:"نطاق السعر",
    from:"من",
    to:"إلى",
    noPrices:"لا توجد أسعار متاحة",
    show:"عرض المنتجات",
    zero:"عرض النتائج (0)",
    all:"جميع الأسعار",
    count:"عدد النتائج"
  },
  he:{
    range:"טווח מחירים",
    from:"מ-",
    to:"עד",
    noPrices:"אין מחירים זמינים",
    show:"הצגת מוצרים",
    zero:"הצגת תוצאות (0)",
    all:"כל המחירים",
    count:"מספר תוצאות"
  },
  en:{
    range:"Price range",
    from:"From",
    to:"To",
    noPrices:"No prices available",
    show:"Show products",
    zero:"Show results (0)",
    all:"All prices",
    count:"Result count"
  }
};

export function FilterControls({
  t,lang,sort,setSort,minPrice,setMinPrice,
  maxPrice,setMaxPrice,open,setOpen,
  formatMoney,filterProducts
}){
  const dialog=useRef(null);
  const trigger=useRef(null);
  const closeButton=useRef(null);
  const copy=filterCopy[lang]||filterCopy.ar;

  const prices=filterProducts
    .map(p=>p.priceMinor)
    .filter(p=>Number.isSafeInteger(p)&&p>=0);

  const low=prices.length?Math.min(...prices):0;
  const high=prices.length?Math.max(...prices):0;

  const [draftSort,setDraftSort]=useState(sort);
  const [draftMin,setDraftMin]=useState(minPrice);
  const [draftMax,setDraftMax]=useState(maxPrice);

  const activeCount=
    Number(sort!=="recommended")+
    Number(minPrice!==null||maxPrice!==null);

  const shownMin=Math.min(high,Math.max(low,draftMin??low));
  const shownMax=Math.max(shownMin,Math.min(high,draftMax??high));

  const count=filterProducts.filter(p=>
    (draftMin===null||p.priceMinor>=draftMin)&&
    (draftMax===null||p.priceMinor<=draftMax)
  ).length;

  function start(){
    setDraftSort(sort);
    setDraftMin(minPrice);
    setDraftMax(maxPrice);
    setOpen(true);
  }

  function close(){
    setOpen(false);
  }

  function reset(){
    setDraftSort("recommended");
    setDraftMin(null);
    setDraftMax(null);
  }

  function apply(){
    setSort(draftSort);
    setMinPrice(draftMin);
    setMaxPrice(draftMax);
    close();
  }

  useEffect(()=>{
    if(!open)return;
    const el=dialog.current;
    if(!el)return;

    const previousOverflow=document.body.style.overflow;

    if(!el.open)el.showModal();

    document.body.style.overflow="hidden";
    closeButton.current?.focus({preventScroll:true});

    return ()=>{
      if(el.open)el.close();
      document.body.style.overflow=previousOverflow;
      trigger.current?.focus({preventScroll:true});
    };
  },[open]);

  return (
    <div className="lp-filter-wrapper lp-filter-v24">
      <button
        type="button"
        ref={trigger}
        className="lp-filter-trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="lp-filter-panel"
        onClick={start}
      >
        <SlidersHorizontal size={19} aria-hidden="true"/>
        <span>{t.filters}</span>
        {activeCount>0&&(
          <b className="lp-v24-filter-count"
             aria-label={t.activeFilters+": "+activeCount}>
            {activeCount}
          </b>
        )}
      </button>

      {open&&(
        <dialog
          ref={dialog}
          className="lp-v24-filter-dialog"
          id="lp-filter-panel"
          aria-labelledby="lp-v24-filter-title"
          onKeyDown={keepFilterFocus}
          onCancel={e=>{
            e.preventDefault();
            close();
          }}
          onClick={e=>{
            if(e.target===e.currentTarget)close();
          }}
        >
          <div className="lp-v24-filter-shell">
            <header className="lp-v24-filter-header">

              <h2 id="lp-v24-filter-title">{t.filters}</h2>
              <button
                ref={closeButton}
                type="button"
                className="lp-v24-close"
                aria-label={t.close}
                onClick={close}
              >
                <X size={21} aria-hidden="true"/>
              </button>
            </header>

            <div className="lp-v24-filter-body">
              <fieldset className="lp-v24-fieldset">
                <legend>{t.sort}</legend>
                <div className="lp-v25-sort-grid">
                {[
                  "recommended","priceLow",
                  "priceHigh","nameOrder"
                ].map(option=>(
                  <label
                    key={option}
                    className="lp-v24-sort-option"
                    data-selected={draftSort===option}
                  >
                    <input
                      type="radio"
                      name="lp-v24-sort"
                      value={option}
                      checked={draftSort===option}
                      onChange={()=>setDraftSort(option)}
                    />
                    <span>{({
                      ar:{
                        recommended:"الترتيب المقترح",
                        priceLow:"الأقل سعراً",
                        priceHigh:"الأعلى سعراً",
                        nameOrder:"اسم المنتج"
                      },
                      he:{
                        recommended:"מומלץ",
                        priceLow:"מחיר נמוך",
                        priceHigh:"מחיר גבוה",
                        nameOrder:"שם המוצר"
                      },
                      en:{
                        recommended:"Recommended",
                        priceLow:"Price: low to high",
                        priceHigh:"Price: high to low",
                        nameOrder:"Product name"
                      }
                    }[lang]||{})[option]||t[option]}</span>
                    {draftSort===option&&(
                      <Check size={18} aria-hidden="true"/>
                    )}
                  </label>
                ))}
                </div>
              </fieldset>

              <fieldset className="lp-v24-fieldset">
                <legend>{copy.range}</legend>

                {!prices.length?(
                  <p>{copy.noPrices}</p>
                ):(
                  <>
                    <div className="lp-v24-price-values">
                      <div>
                        <small>{copy.from}</small>
                        <strong dir="ltr">
                          {formatMoney(shownMin)}
                        </strong>
                      </div>
                      <span aria-hidden="true">—</span>
                      <div>
                        <small>{copy.to}</small>
                        <strong dir="ltr">
                          {formatMoney(shownMax)}
                        </strong>
                      </div>
                    </div>

                    {high>low&&(
                      <div
                        className="lp-v24-ranges lp-v25-dual-range"
                        dir="ltr"
                        style={{
                          "--range-start":((shownMin-low)/(high-low)*100)+"%",
                          "--range-end":((shownMax-low)/(high-low)*100)+"%"
                        }}
                      >
                        <div className="lp-v25-range-track" aria-hidden="true">
                          <div className="lp-v25-range-active"/>
                        </div>

                        <input
                          className="lp-v25-range-min"
                          type="range"
                          min={low}
                          max={high}
                          step={1}
                          value={shownMin}
                          aria-label={copy.from}
                          aria-valuetext={formatMoney(shownMin)}
                          style={{zIndex:shownMin===high?4:2}}
                          onChange={e=>{
                            const next=Math.min(
                              Number(e.target.value),shownMax
                            );
                            setDraftMin(next===low?null:next);
                          }}
                        />

                        <input
                          className="lp-v25-range-max"
                          type="range"
                          min={low}
                          max={high}
                          step={1}
                          value={shownMax}
                          aria-label={copy.to}
                          aria-valuetext={formatMoney(shownMax)}
                          onChange={e=>{
                            const next=Math.max(
                              Number(e.target.value),shownMin
                            );
                            setDraftMax(next===high?null:next);
                          }}
                        />
                      </div>
                    )}

                    {draftMin===null&&draftMax===null&&(
                      <small className="lp-v24-all-prices">
                        {copy.all}
                      </small>
                    )}
                  </>
                )}
              </fieldset>
            </div>

            <footer className="lp-v24-filter-footer">
              <button
                type="button"
                className="lp-v24-apply"
                onClick={apply}
                aria-live="polite"
              >
                {count?copy.show+" ("+count+")":copy.zero}
              </button>
              <button
                type="button"
                className="lp-v24-reset lp-v25-reset"
                onClick={reset}
              >
                <span aria-hidden="true" className="lp-v25-reset-symbol">↻</span>
                <span>{t.reset}</span>
              </button>
            </footer>
          </div>
        </dialog>
      )}
    </div>
  );
}
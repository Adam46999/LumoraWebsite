import {discoveryMeta} from "./discovery.js";
import React,{useEffect,useRef} from "react";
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

export function FilterControls({
  t,sort,setSort,maxPrice,setMaxPrice,
  open,setOpen,resetFilters,formatMoney
}){
  const ref=useRef(null);
  const trigger=useRef(null);
  const active=sort!=="recommended"||maxPrice!==null;

  useEffect(()=>{
    if(!open)return;

    function closeOutside(event){
      if(ref.current&&!ref.current.contains(event.target)){
        setOpen(false);
      }
    }

    function handleKey(event){
      if(event.key==="Escape"){
        setOpen(false);
        trigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown",closeOutside);
    document.addEventListener("keydown",handleKey);

    return ()=>{
      document.removeEventListener("pointerdown",closeOutside);
      document.removeEventListener("keydown",handleKey);
    };
  },[open,setOpen]);

  return (
    <div className="lp-filter-wrapper" ref={ref}>
      <button
        type="button"
        ref={trigger}
        className="lp-filter-trigger"
        aria-expanded={open}
        aria-controls="lp-filter-panel"
        onClick={()=>setOpen(v=>!v)}
      >
        <SlidersHorizontal size={18}/>
        <span>{t.filters}</span>
        {active&&<i aria-label={t.activeFilters}/>}
      </button>

      {open&&(
        <div className="lp-filter-panel" id="lp-filter-panel">
          <div className="lp-filter-heading">
            <strong>{t.filters}</strong>
            <button
              type="button"
              className="lp-icon"
              aria-label={t.close}
              onClick={()=>{
                setOpen(false);
                trigger.current?.focus();
              }}
            ><X size={19}/></button>
          </div>

          <label>
            {t.sort}
            <select
              value={sort}
              onChange={e=>setSort(e.target.value)}
            >
              {[
                "recommended","priceLow",
                "priceHigh","nameOrder"
              ].map(option=>(
                <option value={option} key={option}>
                  {t[option]}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t.maxPrice}
            <select
              value={maxPrice??""}
              onChange={e=>setMaxPrice(
                e.target.value===""
                  ?null:Number(e.target.value)
              )}
            >
              <option value="">{t.allPrices}</option>
              {[3500,4000,4500,5000].map(price=>(
                <option value={price} key={price}>
                  {formatMoney(price)}
                </option>
              ))}
            </select>
          </label>

          <div className="lp-filter-actions">
            <button
              type="button"
              className="lp-filter-reset"
              onClick={resetFilters}
            >{t.reset}</button>

            <button
              type="button"
              className="lp-add"
              onClick={()=>{
                setOpen(false);
                trigger.current?.focus();
              }}
            >{t.apply}</button>
          </div>
        </div>
      )}
    </div>
  );
}

import React,{useEffect,useRef} from "react";
import {
  Armchair,Layers,Flower2,SlidersHorizontal,
  Check,X
} from "lucide-react";

const needsConfig={
  fabrics:{Icon:Armchair,tone:"fabric"},
  surfaces:{Icon:Layers,tone:"surface"},
  homeFragrance:{Icon:Flower2,tone:"fragrance"}
};

export function NeedSelector({
  needs,value,onChange,t
}){
  if(!needs.length)return null;

  return (
    <section className="lp-needs">
      <div className="lp-needs-heading">
        <h2>{t.shopByNeed}</h2>
        {value&&(
          <button
            type="button"
            aria-label={t.clearNeed}
            className="lp-need-clear"
            onClick={()=>onChange("")}
          ><X size={17}/></button>
        )}
      </div>

      <div className="lp-needs-grid">
        {needs.map(need=>{
          const config=needsConfig[need];

          if(!config)return null;

          const Icon=config.Icon;

          return (
            <button
              type="button"
              key={need}
              className={
                "lp-need-card "+config.tone
              }
              aria-pressed={value===need}
              onClick={()=>onChange(
                value===need?"":need
              )}
            >
              <span className="lp-need-icon">
                <Icon size={24}/>
              </span>

              <span>{t[need]}</span>

              {value===need&&(
                <Check
                  size={14}
                  className="lp-need-check"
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

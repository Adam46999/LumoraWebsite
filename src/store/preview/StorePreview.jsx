import React,{useState,useMemo,useEffect,useRef} from "react";
import {
  ShoppingBag,Search,Heart,House,LayoutGrid,
  X,Plus,Minus,ArrowUpRight,Sparkles,Check
} from "lucide-react";
import { labels,products } from "./previewData.js";
import {
  discoverProducts,
  availableNeeds,
  getSuggestions
} from "./discovery.js";
import {
  NeedSelector,
  FilterControls
} from "./DiscoveryControls.jsx";
import { lineTotal,sumMinor } from "../domain/money.js";
import {
  CART_KEY,FAVORITES_KEY,
  sanitizeCart,sanitizeFavorites,
  loadPreviewState,savePreviewState
} from "./previewStorage.js";

const productIds=products.map(p=>p.id);

function formatMoney(minor){
  return new Intl.NumberFormat("en-IL",{
    minimumFractionDigits:2,
    maximumFractionDigits:2
  }).format(minor/100)+" \u20AA";
}

function QuantityControl({value,onChange,t}){
  return (
    <div className="lp-inline-stepper"
      role="group" aria-label={t.quantity}>
      <button
        type="button"
        aria-label={t.decrease}
        onClick={()=>onChange(-1)}
      ><Minus size={17}/></button>
      <strong dir="ltr">{value}</strong>
      <button
        type="button"
        aria-label={t.increase}
        disabled={value>=99}
        onClick={()=>onChange(1)}
      ><Plus size={17}/></button>
    </div>
  );
}


function Pack({product}) {
  return (
    <div
      className="lp-pack-stage"
      style={{"--tone":product.tone,"--accent":product.accent}}
      aria-hidden="true"
    >
      <div className="lp-pack-shadow"/>
      <div className={"lp-bottle "+product.type}>
        <div className="lp-cap"/>
        <div className="lp-bottle-label">
          <span>LUMORA</span>
          <i/>
          <small>HOME CARE</small>
          <small>{product.size}</small>
        </div>
      </div>
    </div>
  );
}

export default function StorePreview() {
  const [lang,setLang]=useState(()=>{
    const requested = new URLSearchParams(
      window.location.search
    ).get("lang");

    try{
      const saved = localStorage.getItem(
        "lumora-language"
      );

      if(["ar","he","en"].includes(requested)){
        return requested;
      }

      return ["ar","he","en"].includes(saved)
        ? saved : "ar";
    }catch{
      return ["ar","he","en"].includes(requested)
        ? requested : "ar";
    }
  });
  const [category,setCategory]=useState("all");
  const [query,setQuery]=useState("");
  const [need,setNeed]=useState("");
  const [sort,setSort]=useState("recommended");
  const [maxPrice,setMaxPrice]=useState(null);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [searchOpen,setSearchOpen]=useState(false);
  const searchAreaRef=useRef(null);
  const [favorites,setFavorites]=useState(()=>
    sanitizeFavorites(
      loadPreviewState(FAVORITES_KEY,[]),productIds
    )
  );
  const [onlyFavorites,setOnlyFavorites]=useState(false);
  const [cart,setCart]=useState(()=>
    sanitizeCart(
      loadPreviewState(CART_KEY,{}),productIds
    )
  );
  const [drawer,setDrawer]=useState(false);
  const [notice,setNotice]=useState("");
  const [detail,setDetail]=useState(null);

  const t=labels[lang];

  useEffect(()=>{
    savePreviewState(CART_KEY,cart);
  },[cart]);

  useEffect(()=>{
    savePreviewState(FAVORITES_KEY,favorites);
  },[favorites]);
  const searchRef=useRef(null);
  const catalogRef=useRef(null);
  const dialogRef=useRef(null);
  const cartButton=useRef(null);
  const detailTrigger=useRef(null);

  useEffect(()=>{
    try{
      localStorage.setItem(
        "lumora-language",lang
      );
    }catch{}

    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="en"?"ltr":"rtl";
    document.body.lang=lang;
    document.body.dir=lang==="en"?"ltr":"rtl";
  },[lang]);

  useEffect(()=>{
    if (!notice) return;
    const timer=setTimeout(()=>setNotice(""),1800);
    return ()=>clearTimeout(timer);
  },[notice]);

  const visible=useMemo(()=>discoverProducts(
    products,{
      query,category,need,maxPrice,sort,lang,
      favorites:onlyFavorites?favorites:null
    }
  ),[
    category,query,favorites,onlyFavorites,
    need,maxPrice,sort,lang
  ]);

  const suggestions=useMemo(
    ()=>getSuggestions(products,query),
    [query]
  );

  const needs=useMemo(
    ()=>availableNeeds(products),
    []
  );

  useEffect(()=>{
    function closeOutside(event){
      if(searchAreaRef.current&&
        !searchAreaRef.current.contains(event.target)){
        setSearchOpen(false);
      }
    }

    document.addEventListener("pointerdown",closeOutside);

    return ()=>document.removeEventListener(
      "pointerdown",closeOutside
    );
  },[]);

  function resetFilters(){
    setSort("recommended");
    setMaxPrice(null);
  }

  const quantity=Object.values(cart).reduce((a,b)=>a+b,0);

  const total=sumMinor(products.map(p=>
    cart[p.id]?lineTotal(p.priceMinor,cart[p.id]):0
  ));

  function add(id) {
    setCart(old=>({
      ...old,[id]:Math.min(99,(old[id]||0)+1)
    }));
    setNotice(t.added);
  }

  function change(id,delta) {
    setCart(old=>{
      const next={...old};
      const value=Math.min(99,(old[id]||0)+delta);
      if(value<=0) delete next[id];
      else next[id]=value;
      return next;
    });
  }

  function favorite(id) {
    setFavorites(old=>old.includes(id)
      ?old.filter(x=>x!==id):[...old,id]);
  }

  function browse(next="all",fav=false) {
    setNeed("");
    setSearchOpen(false);
    resetFilters();
    setCategory(next);
    setOnlyFavorites(fav);
    setQuery("");
    catalogRef.current?.scrollIntoView({block:"start"});
  }

  function openCart() {
    setDetail(null);
    setDrawer(true);
  }

  function closeDialog() {
    setDrawer(false);
    setDetail(null);
  }

  useEffect(()=>{
    const dialog=dialogRef.current;

    if(drawer||detail) {
      if(!dialog.open) dialog.showModal();

      const previous=document.body.style.overflow;
      document.body.style.overflow="hidden";

      return ()=>{
        document.body.style.overflow=previous;
        if(dialog.open) dialog.close();
      };
    }
  },[drawer,detail]);

  function showDetails(p,event) {
    detailTrigger.current=event.currentTarget;
    setDetail(p);
  }

  function restoreFocus() {
    if(detailTrigger.current) {
      detailTrigger.current.focus();
      detailTrigger.current=null;
    } else {
      cartButton.current?.focus();
    }
  }

  return (
    <div className="lp-app">
      <div className="lp-preview-banner">
        {t.preview}
        <a
          href="/"
          style={{
            display:"inline-flex",
            alignItems:"center",
            minHeight:44,
            marginInlineStart:10,
            color:"inherit",
            textDecoration:"underline",
            fontWeight:750
          }}
        >{t.backToServices}</a>
      </div>

      <header className="lp-header">
        <div className="lp-header-inner">
          <a href="/" className="lp-logo" aria-label={t.backToServices} title={t.backToServices}>
            <img
              src="/lumora-icon.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="lp-brand-image"
            />
            <span className="lp-brand-wordmark">
              <strong>LUMORA</strong>
              <small>STORE</small>
            </span>
          </a>

          <div className="lp-header-actions">
            <select
              aria-label={t.language}
              value={lang}
              onChange={e=>setLang(e.target.value)}
            >
              <option value="ar">عربي</option>
              <option value="he">עברית</option>
              <option value="en">EN</option>
            </select>

            <button
              className="lp-icon"
              aria-label={t.favorite}
              aria-pressed={onlyFavorites}
              onClick={()=>browse("all",!onlyFavorites)}
            >
              <Heart size={21} fill={onlyFavorites?"currentColor":"none"}/>
            </button>

            <button
              ref={cartButton}
              className="lp-icon lp-cart-icon"
              aria-label={t.cart+" "+quantity}
              onClick={openCart}
            >
              <ShoppingBag size={22}/>
              {quantity>0&&<b>{quantity}</b>}
            </button>
          </div>
        </div>
      </header>

      <main className="lp-main">
        <section className="lp-hero">
          <div className="lp-hero-copy">
            <span className="lp-eyebrow">
              <Sparkles size={15}/> LUMORA STORE
            </span>
            <h1>{t.headline}</h1>
            <p>{t.subtitle}</p>
            <button className="lp-primary" onClick={()=>browse()}>
              {t.explore}<ArrowUpRight size={18}/>
            </button>
          </div>

          <div className="lp-hero-art">
            <Pack product={products[0]}/>
            <Pack product={products[1]}/>
          </div>
        </section>

        <div
          className="lp-search-area"
          ref={searchAreaRef}
          onKeyDown={event=>{
            if(event.key==="Escape"){
              setSearchOpen(false);
            }
          }}
          onBlur={event=>{
            if(!event.currentTarget.contains(event.relatedTarget)){
              setSearchOpen(false);
            }
          }}
        >
        <div className="lp-search">
          <Search size={21} aria-hidden="true"/>
          <input
            ref={searchRef}
            value={query}
            placeholder={t.search}
            autoComplete="off"
            aria-controls={
              searchOpen&&suggestions.length
                ?"lp-suggestions":undefined
            }
            onFocus={()=>setSearchOpen(true)}
            aria-label={t.search}
            onChange={e=>{
              setQuery(e.target.value);
              setNeed("");
              resetFilters();
              setSearchOpen(true);
              setOnlyFavorites(false);
              setCategory("all");
            }}
          />
          {query&&(
            <button
              className="lp-icon"
              aria-label={t.clear}
              onClick={()=>setQuery("")}
            ><X size={18}/></button>
          )}
        </div>

        {searchOpen&&suggestions.length>0&&(
          <section
            className="lp-suggestions"
            id="lp-suggestions"
            aria-label={t.suggestions}
          >
            <strong className="lp-suggestion-title">
              {t.suggestions}
            </strong>

            {suggestions.map(p=>(
              <button
                type="button"
                key={p.id}
                className="lp-suggestion"
                onClick={event=>{
                  setSearchOpen(false);
                  showDetails(p,event);
                  detailTrigger.current=searchRef.current;
                }}
              >
                <Pack product={p}/>
                <span>
                  <strong>{p.name[lang]}</strong>
                  <small>{t[p.category]}</small>
                </span>
                <b dir="ltr">
                  {formatMoney(p.priceMinor)}
                </b>
              </button>
            ))}
          </section>
        )}
        </div>

        <NeedSelector
          needs={needs}
          value={need}
          t={t}
          onChange={value=>{
            setNeed(value);
            setCategory("all");
            setOnlyFavorites(false);
            setQuery("");
            setSearchOpen(false);
            resetFilters();
          }}
        />

        <div className="lp-catalog-controls">
        <nav className="lp-categories" aria-label={t.store}>
          {["all","cleaning","fragrance"].map(c=>(
            <button
              key={c}
              aria-pressed={category===c&&!onlyFavorites}
              onClick={()=>browse(c)}
            >{t[c]}</button>
          ))}
        </nav>

          <FilterControls
            t={t}
            sort={sort}
            setSort={setSort}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            open={filtersOpen}
            setOpen={setFiltersOpen}
            resetFilters={resetFilters}
            formatMoney={formatMoney}
          />
        </div>

        <section ref={catalogRef} className="lp-catalog">
          <div className="lp-section-heading">
            <h2>{onlyFavorites
              ?t.favorite
              :need
                ?t[need]
                :category!=="all"
                  ?t[category]
                  :t.selected}</h2>
            <span>{visible.length} {t.count}</span>
          </div>

          <p className="lp-disclosure">{t.demo}</p>

          {visible.length===0?(
            <div className="lp-empty">
              <p>{onlyFavorites?t.favoritesEmpty:t.noResults}</p>
              <button className="lp-primary"
                onClick={()=>browse("all",false)}>
                {t.resetFilters}
              </button>
            </div>
          ):(
            <div className="lp-products">
              {visible.map(p=>(
                <article className="lp-product" key={p.id}>
                  <div className="lp-product-media">
                    <button
                      className="lp-media-trigger"
                      aria-label={t.product+": "+p.name[lang]}
                      onClick={e=>showDetails(p,e)}
                    ><Pack product={p}/></button>
                    <button
                      className="lp-heart lp-icon"
                      aria-label={t.favorite+": "+p.name[lang]}
                      aria-pressed={favorites.includes(p.id)}
                      onClick={()=>favorite(p.id)}
                    >
                      <Heart
                        size={19}
                        fill={favorites.includes(p.id)?"currentColor":"none"}
                      />
                    </button>
                  </div>

                  <div className="lp-product-copy">
                    <span className="lp-product-category">{t[p.category]}</span>
                    <button
                      className="lp-product-name"
                      onClick={e=>showDetails(p,e)}
                    >{p.name[lang]}</button>
                    <small dir="ltr">{p.size}</small>

                    <strong className="lp-price">
                      {formatMoney(p.priceMinor,lang)}
                    </strong>

                    <div className="lp-purchase-control">
                      {cart[p.id]>0?(
                        <>
                          <QuantityControl
                            value={cart[p.id]}
                            onChange={delta=>change(p.id,delta)}
                            t={t}
                          />
                          <span className="lp-in-cart">
                            <Check size={13}/>{t.inCart}
                          </span>
                        </>
                      ):(
                        <button className="lp-add"
                          onClick={()=>add(p.id)}>
                          <Plus size={18}/>
                          <span>{t.add}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {quantity>0&&(
        <button
          className="lp-cart-summary"
          onClick={openCart}
          aria-label={t.viewCart}
        >
          <ShoppingBag size={21}/>
          <span>
            <strong>{t.viewCart}</strong>
            <small>{quantity} {t.count}</small>
          </span>
          <b dir="ltr">{formatMoney(total)}</b>
        </button>
      )}

      <nav className="lp-bottom-nav">
        <button onClick={()=>window.scrollTo({top:0})}>
          <House size={21}/><span>{t.home}</span>
        </button>
        <button onClick={()=>browse()}>
          <LayoutGrid size={21}/><span>{t.store}</span>
        </button>
        <button onClick={()=>{
          searchRef.current?.scrollIntoView({block:"center"});
          searchRef.current?.focus();
        }}>
          <Search size={21}/><span>{t.searchNav}</span>
        </button>
        <button onClick={openCart}>
          <ShoppingBag size={21}/>
          <span>{t.cart} {quantity>0?quantity:""}</span>
        </button>
      </nav>

      <div role="status" className={"lp-toast "+(notice?"visible":"")}>
        {notice&&<><Check size={18}/>{notice}</>}
      </div>

      <dialog
        ref={dialogRef}
        className="lp-dialog"
        onCancel={e=>{e.preventDefault();closeDialog();}}
        onClose={restoreFocus}
        aria-label={drawer?t.cart:t.product}
        onClick={e=>{if(e.target===dialogRef.current)closeDialog();}}
      >
        <div className="lp-dialog-content">
          <div className="lp-dialog-heading">
            <h2>{drawer?t.cart:detail?.name[lang]}</h2>
            <button className="lp-icon" aria-label={t.close}
              onClick={closeDialog}><X size={23}/></button>
          </div>

          {drawer?(
            <>
              {quantity===0&&(
                <div className="lp-empty">
                  <ShoppingBag size={30}/>
                  <p>{t.cartEmpty}</p>
                  <button className="lp-primary"
                    onClick={closeDialog}>
                    {t.continueShopping}
                  </button>
                </div>
              )}
              {products.filter(p=>cart[p.id]).map(p=>(
                <div className="lp-cart-row" key={p.id}>
                  <Pack product={p}/>
                  <div>
                    <strong>{p.name[lang]}</strong>
                    <p>{formatMoney(lineTotal(p.priceMinor,cart[p.id]),lang)}</p>
                    <div className="lp-stepper">
                      <button aria-label={t.decrease}
                        onClick={()=>change(p.id,-1)}><Minus size={16}/></button>
                      <span aria-label={t.quantity}>{cart[p.id]}</span>
                      <button aria-label={t.increase}
                        disabled={cart[p.id]>=99}
                        onClick={()=>change(p.id,1)}><Plus size={16}/></button>
                    </div>
                    <button className="lp-remove"
                      onClick={()=>change(p.id,-cart[p.id])}>{t.remove}</button>
                  </div>
                </div>
              ))}
              <div className="lp-total">
                <span>{t.total}</span>
                <strong>{formatMoney(total,lang)}</strong>
              </div>
              <p className="lp-checkout-note">{t.checkout}</p>
            </>
          ):detail?(
            <div className="lp-detail">
              <Pack product={detail}/>
              <p className="lp-detail-description">{t.demoInfo}</p>
              <strong className="lp-price">
                {formatMoney(detail.priceMinor,lang)}
              </strong>
              <div className="lp-detail-size">
                <span>{t.sizeLabel}</span>
                <strong dir="ltr">{detail.size}</strong>
              </div>
              <div className="lp-detail-actions">
                {cart[detail.id]>0?(
                  <QuantityControl
                    value={cart[detail.id]}
                    onChange={delta=>change(detail.id,delta)}
                    t={t}
                  />
                ):(
                  <button className="lp-add"
                    onClick={()=>add(detail.id)}>
                    <Plus size={18}/>{t.add}
                  </button>
                )}
              </div>
            </div>
          ):null}
        </div>
      </dialog>
    </div>
  );
}

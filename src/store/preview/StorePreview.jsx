import "./visualHarmony.css";
import "./nativeShoppingV24.css";
import "./premiumShoppingV25.css";
import "./productDetailsV26.css";
import {
  SignatureCategories,
  SignatureSubcategories
} from "./SignatureCategories.jsx";

import React,{useState,useMemo,useEffect,useRef} from "react";
import {
  ShoppingBag,Search,Heart,House,LayoutGrid,
  X,Plus,Minus,ArrowUpRight,Sparkles,Check,ChevronDown,ArrowRight
} from "lucide-react";
import { labels,products as demoProducts } from "./previewData.js";

import VariantSelection,{
  variantLabels
} from "./VariantSelection.jsx";

import {
  variantPreviewProduct,
  variantPreviewCard,
  variantPreviewLines,
  previewQuantityLimit,
  previewPurchaseAllowed,
  clampPreviewCart
} from "./variantPreviewData.js";
import CheckoutPreview from "./CheckoutPreview.jsx";
import {
  ProductMedia,
  ProductInformation
} from "./ProductPresentation.jsx";
import {emptyCheckout} from "./checkoutModel.js";
import {
  discoverProducts,
  availableNeeds,
  getSuggestions
} from "./discovery.js";
import {
  FilterControls
} from "./DiscoveryControls.jsx";
import { lineTotal,sumMinor } from "../domain/money.js";
import {
  CART_KEY,FAVORITES_KEY,
  sanitizeCart,sanitizeFavorites,
  loadPreviewState,savePreviewState
} from "./previewStorage.js";


const productDetailLabels={
  ar:{
    itemTotal:"مجموع هذا المنتج",
    units:"الكمية",
    unitPrice:"سعر القطعة",
    viewCart:"عرض السلة",
    saved:"تمت الإضافة للسلة"
  },
  he:{
    itemTotal:"סה״כ למוצר זה",
    units:"כמות",
    unitPrice:"מחיר ליחידה",
    viewCart:"הצגת הסל",
    saved:"נוסף לסל"
  },
  en:{
    itemTotal:"Item subtotal",
    units:"Quantity",
    unitPrice:"Unit price",
    viewCart:"View cart",
    saved:"Added to cart"
  }
};


const compactCartLabels={
  ar:{
    title:"سلة المشتريات",
    pieces:"قطع",
    products:"منتجات",
    unit:"للقطعة",
    subtotal:"مجموع المنتجات",
    delivery:"التوصيل",
    deliveryPending:"يُحدد لاحقًا",
    checkout:"متابعة الطلب",
    checkoutPending:"متابعة للمعاينة فقط — لا يتم إرسال طلب حقيقي",
    removed:"تم حذف المنتج",
    undo:"تراجع",
    restored:"تم استرجاع المنتج",
    continueShopping:"متابعة التسوق"
  },
  he:{
    title:"סל הקניות",
    pieces:"יחידות",
    products:"מוצרים",
    unit:"ליחידה",
    subtotal:"סכום המוצרים",
    delivery:"משלוח",
    deliveryPending:"ייקבע בהמשך",
    checkout:"המשך להזמנה",
    checkoutPending:"תצוגה מקדימה בלבד — ללא שליחת הזמנה",
    removed:"המוצר הוסר",
    undo:"ביטול הסרה",
    restored:"המוצר הוחזר",
    continueShopping:"המשך קניות"
  },
  en:{
    title:"Shopping cart",
    pieces:"items",
    products:"products",
    unit:"per item",
    subtotal:"Items subtotal",
    delivery:"Delivery",
    deliveryPending:"Not yet calculated",
    checkout:"Continue to checkout",
    checkoutPending:"Preview checkout only — no order will be submitted",
    removed:"Item removed",
    undo:"Undo",
    restored:"Item restored",
    continueShopping:"Continue shopping"
  }
};

const variantPreviewEnabled =
  import.meta.env.PROD ||
  new URLSearchParams(window.location.search)
    .get("variants")==="1";

const products=variantPreviewEnabled
  ?[...demoProducts,...variantPreviewLines]
  :demoProducts;

const browsingProducts=variantPreviewEnabled
  ?[...demoProducts,variantPreviewCard]
  :demoProducts;

const productIds=products.map(p=>p.id);

const activeCartKey=(variantPreviewEnabled && !import.meta.env.PROD) ? CART_KEY+".variant-preview" : CART_KEY;

const activeFavoritesKey=(variantPreviewEnabled && !import.meta.env.PROD) ? FAVORITES_KEY+".variant-preview" : FAVORITES_KEY;

function formatMoney(minor){
  return new Intl.NumberFormat("en-IL",{
    minimumFractionDigits:2,
    maximumFractionDigits:2
  }).format(minor/100)+" \u20AA";
}

function QuantityControl({value,onChange,t,limit=99}){
  return (
    <div className="lp-inline-stepper"
      role="group" aria-label={t.quantity}>
      <button
        type="button"
        className="lp-quantity-minus" aria-label={t.decrease}
        onClick={()=>onChange(-1)}
      ><Minus size={17}/></button>
      <strong className="lp-quantity-value" dir="ltr" aria-live="polite" aria-atomic="true">{value}</strong>
      <button
        type="button"
        className="lp-quantity-plus" aria-label={t.increase}
        disabled={value>=limit}
        onClick={()=>onChange(1)}
      ><Plus size={17}/></button>
    </div>
  );
}


function Pack({
  product,lang="ar",
  gallery=false,
  priority=false
}) {
  if(!product)return null;

  if(
    !["demo-1","demo-2","demo-3","demo-4"]
      .includes(product.id)||
    Array.isArray(product.media)
  ){
    return (
      <ProductMedia
        key={product.id}
        product={product}
        lang={lang}
        gallery={gallery}
        priority={priority}
      />
    );
  }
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
  const [minPrice,setMinPrice]=useState(null);
  const [maxPrice,setMaxPrice]=useState(null);
  const [filtersOpen,setFiltersOpen]=useState(false);

  const [searchOpen,setSearchOpen]=useState(false);
  const searchAreaRef=useRef(null);
  const [favorites,setFavorites]=useState(()=>
    sanitizeFavorites(
      loadPreviewState(activeFavoritesKey,[]),productIds
    )
  );
  const [onlyFavorites,setOnlyFavorites]=useState(false);
  const [cart,setCart]=useState(()=>
    clampPreviewCart(
      sanitizeCart(
        loadPreviewState(activeCartKey,{}),productIds
      ),
      products
    )
  );
  const [drawer,setDrawer]=useState(false);
  const [checkoutOpen,setCheckoutOpen]=useState(false);
  const [checkoutForm,setCheckoutForm]=useState(emptyCheckout);
  const [removedItem,setRemovedItem]=useState(null);
  const [notice,setNotice]=useState("");
  const [detail,setDetail]=useState(null);

  const t=labels[lang];
  const dt=productDetailLabels[lang];
  const ct=compactCartLabels[lang];
  const detailQuantity=detail?(cart[detail.id]||0):0;
  const detailSubtotal=detail&&detailQuantity>0
    ?lineTotal(detail.priceMinor,detailQuantity):0;
  const dialogOpen=Boolean(drawer||detail);

  useEffect(()=>{
    savePreviewState(activeCartKey,cart);
  },[cart]);

  useEffect(()=>{
    savePreviewState(activeFavoritesKey,favorites);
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
    browsingProducts,{
      query,category,need,minPrice,maxPrice,sort,lang,
      favorites:onlyFavorites?favorites:null
    }
  ),[
    category,query,favorites,onlyFavorites,
    need,minPrice,maxPrice,sort,lang
  ]);

  const filterProducts=useMemo(()=>discoverProducts(
    browsingProducts,{
      query,category,need,lang,
      favorites:onlyFavorites?favorites:null
    }
  ),[query,category,need,lang,favorites,onlyFavorites]);

  const suggestions=useMemo(
    ()=>getSuggestions(visible,query),
    [visible,query]
  );

  const needs=useMemo(
    ()=>availableNeeds(browsingProducts),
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
    setMinPrice(null);
    setMaxPrice(null);
  }

  const quantity=Object.values(cart).reduce((a,b)=>a+b,0);

  const total=sumMinor(products.map(p=>
    cart[p.id]?lineTotal(p.priceMinor,cart[p.id]):0
  ));

  function add(id) {
    if(!previewPurchaseAllowed(
      id,(cart[id]||0)+1
    ))return;

    setCart(old=>{
      const next=(old[id]||0)+1;

      if(!previewPurchaseAllowed(id,next)){
        return old;
      }

      return {...old,[id]:next};
    });

    setNotice(t.added);
  }

  function change(id,delta) {
    setCart(old=>{
      const next={...old};
      const value=Math.min(previewQuantityLimit(id),(old[id]||0)+delta);
      if(value<=0) delete next[id];
      else next[id]=value;
      return next;
    });
  }

  function removeCartItem(id){
    const previousQuantity=cart[id]||0;
    if(previousQuantity<=0)return;

    setRemovedItem({id,quantity:previousQuantity});

    setCart(previous=>{
      if(!previous[id])return previous;
      const next={...previous};
      delete next[id];
      return next;
    });
  }

  function changeCartQuantity(id,delta){
    if(delta<0&&cart[id]===1){
      removeCartItem(id);
      return;
    }

    change(id,delta);
  }

  function undoCartRemoval(){
    if(!removedItem)return;

    const {id,quantity:previousQuantity}=removedItem;

    setCart(previous=>{
      if(previous[id])return previous;
      const restored=Math.min(
        previousQuantity,previewQuantityLimit(id)
      );

      if(restored<=0)return previous;

      return {...previous,[id]:restored};
    });

    setRemovedItem(null);
  }

  function favorite(id) {
    const product=products.find(p=>p.id===id);
    const target=product?.parentId
      ?variantPreviewCard.id:id;

    setFavorites(old=>old.includes(target)
      ?old.filter(x=>x!==target):[...old,target]);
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
    if(!dialogOpen){
      detailTrigger.current=
        document.activeElement instanceof HTMLElement
          ?document.activeElement
          :cartButton.current;
    }

    setDetail(null);
    setDrawer(true);
  }

  function closeDialog() {
    setCheckoutForm(emptyCheckout());
    setCheckoutOpen(false);
    setDrawer(false);
    setDetail(null);
    setRemovedItem(null);
  }

  useEffect(()=>{
    const dialog=dialogRef.current;

    if(dialogOpen&&dialog) {
      if(!dialog.open) dialog.showModal();

      const previous=document.body.style.overflow;
      document.body.style.overflow="hidden";

      return ()=>{
        document.body.style.overflow=previous;
        if(dialog.open) dialog.close();
      };
    }
  },[dialogOpen]);

  useEffect(()=>{
    if(!drawer)return;

    const frame=requestAnimationFrame(()=>{
      const dialog=dialogRef.current;

      if(dialog?.open){
        dialog.scrollTop=0;
        dialog.querySelector(".lp-dialog-heading button:last-child")
          ?.focus({preventScroll:true});
      }
    });

    return ()=>cancelAnimationFrame(frame);
  },[drawer]);

  function showDetails(p,event) {
    detailTrigger.current=event.currentTarget;
    setDetail(p);
  }

  function restoreFocus() {
    const target=detailTrigger.current;
    detailTrigger.current=null;

    if(target?.isConnected){
      target.focus();
    }else{
      cartButton.current?.focus();
    }
  }

  return (
    <div className="lp-app">
      <div className="lp-preview-banner">
        {variantPreviewEnabled&&(
          <span className="lp-variant-demo-label">
            {variantLabels(lang).sample}
          </span>
        )}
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
        ><ArrowRight size={15}
            className="lp-return-icon"
            aria-hidden="true"/>
          {t.backToServices}</a>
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
            <Pack product={products[0]} lang={lang} priority/>
            <Pack product={products[1]} lang={lang} priority/>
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
              setSearchOpen(true);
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
                <Pack product={p} lang={lang}/>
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

        <div className="lp-catalog-controls lp-signature-catalog-controls">
        <SignatureCategories
          products={products}
          category={category}
          onlyFavorites={onlyFavorites}
          t={t}
          lang={lang}
          onChange={next=>{
            setCategory(next);
            setNeed("");
            setOnlyFavorites(false);
            setSearchOpen(false);
          }}
        />

          <FilterControls
            lang={lang}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            filterProducts={filterProducts}
            t={t}
            sort={sort}
            setSort={setSort}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            open={filtersOpen}
            setOpen={setFiltersOpen}

            formatMoney={formatMoney}
          />
        </div>

        <SignatureSubcategories
          products={products}
          category={category}
          value={need}
          onlyFavorites={onlyFavorites}
          t={t}
          lang={lang}
          onChange={next=>{
            setNeed(next);
            setSearchOpen(false);
          }}
        />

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
                    ><Pack product={p} lang={lang}/></button>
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
                    <small dir="ltr">
                      {p.isVariantPreviewCard
                        ?"500–3000 ml":p.size}
                    </small>

                    <strong className="lp-price">
                      {p.isVariantPreviewCard&&(
                        <small className="lp-price-from">
                          {{ar:"من",he:"החל מ",en:"From"}[lang]}
                        </small>
                      )}
                      {formatMoney(p.priceMinor,lang)}
                    </strong>

                    <div className="lp-purchase-control">
                      {p.isVariantPreviewCard?(
                        <button
                          type="button"
                          className="lp-add lp-choose-variant"
                          onClick={e=>showDetails(p,e)}
                        >
                          {variantLabels(lang).select}
                        </button>
                      ):cart[p.id]>0?(
                        <>
                          <QuantityControl
                            value={cart[p.id]}
                            limit={previewQuantityLimit(p.id)}
                            onChange={delta=>change(p.id,delta)}
                            t={t}
                          />
                          <span className="lp-in-cart lp-line-feedback-v21c"
        aria-live="polite" aria-atomic="true">
      <Check size={13} aria-hidden="true"/>
      <bdi dir="ltr">
        {formatMoney(lineTotal(p.priceMinor,cart[p.id]))}
      </bdi>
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

      {quantity>0&&!filtersOpen&&!drawer&&!detail&&!checkoutOpen&&(
        <button
          type="button"
          className="lp-cart-summary lp-cart-pill-v21c lp-cart-v24 lp-cart-v25"
          onClick={openCart}
          aria-label={t.viewCart+": "+quantity+" - "+formatMoney(total)}
        >
          <span className="lp-v24-cart-icon" aria-hidden="true">
            <ShoppingBag size={22}/>
            <b>{quantity}</b>
          </span>

          <span className="lp-v24-cart-copy">
            <strong>{t.viewCart}</strong>
            <small dir="ltr">{formatMoney(total)}</small>
          </span>

          <ArrowRight
            className="lp-v24-cart-arrow"
            size={18}
            aria-hidden="true"
          />
        </button>
      )}

      <nav className="lp-bottom-nav" aria-label={t.store}>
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
        className={"lp-dialog "+(drawer?"lp-cart-dialog":detail?"lp-product-dialog":"")}
        onCancel={e=>{e.preventDefault();closeDialog();}}
        onClose={restoreFocus}
        aria-label={drawer?ct.title:t.product}
        onClick={e=>{if(e.target===dialogRef.current)closeDialog();}}
      >
        <div className="lp-dialog-content">
          <div className={"lp-dialog-heading "+(detail&&!drawer?"lp-product-heading-v21b":"")}>
            <div className="lp-dialog-title-group">
              <h2>{drawer
                ?checkoutOpen?ct.checkout:ct.title
                :detail?.name[lang]}</h2>
              {drawer&&(
                <small className="lp-cart-heading-count">
                  {Object.keys(cart).length} {ct.products}
                  {" · "}
                  {quantity} {ct.pieces}
                </small>
              )}
            </div>
            {detail&&!drawer&&(
                <button
                  type="button"
                  className="lp-icon lp-detail-favorite lp-product-header-button"
                  aria-label={t.favorite+": "+detail.name[lang]}
                  aria-pressed={favorites.includes(detail.parentId?variantPreviewCard.id:detail.id)}
                  onClick={()=>favorite(detail.id)}
                >
                  <Heart size={21}
                    fill={favorites.includes(detail.parentId?variantPreviewCard.id:detail.id)
                      ?"currentColor":"none"}/>
                </button>
              )}
            <div className="lp-detail-header-actions">
              <button type="button"
                className={"lp-icon "+(detail&&!drawer?"lp-product-close lp-product-header-button":"")}
                aria-label={t.close}
                onClick={closeDialog}>
                <X size={23}/>
              </button>
            </div>
          </div>


          {drawer?(
            checkoutOpen?(
              <CheckoutPreview
                lang={lang}
                cart={cart}
                products={products}
                total={total}
                formatMoney={formatMoney}
                form={checkoutForm}
                setForm={setCheckoutForm}
                renderProduct={product=><Pack product={product} lang={lang}/>}
                onBack={()=>setCheckoutOpen(false)}
              />
            ):(
            <div className="lp-cart-v19a">

              <div className="lp-cart-scroll">

                {removedItem&&!cart[removedItem.id]&&(
                  <div className="lp-cart-undo" role="status">
                    <span>
                      {ct.removed}
                      {" — "}
                      {products.find(p=>p.id===removedItem.id)
                        ?.name[lang]}
                    </span>

                    <button type="button"
                      onClick={undoCartRemoval}>
                      {ct.undo}
                    </button>
                  </div>
                )}

                {quantity===0&&(
                  <div className="lp-cart-empty">
                    <div className="lp-cart-empty-icon">
                      <ShoppingBag size={34}/>
                    </div>
                    <h3>{t.cartEmpty}</h3>
                    <button type="button"
                      className="lp-primary"
                      onClick={closeDialog}>
                      {ct.continueShopping}
                    </button>
                  </div>
                )}

                {products.filter(p=>cart[p.id]).map(p=>(
                  <article className="lp-cart-item"
                    key={p.id}>

                    <div className="lp-cart-thumbnail">
                      <Pack product={p} lang={lang}/>
                    </div>

                    <div className="lp-cart-item-body">
                      <div className="lp-cart-item-heading">
                        <strong>{p.name[lang]}</strong>

                        <button type="button"
                          className="lp-cart-remove"
                          aria-label={t.remove+": "+p.name[lang]}
                          onClick={()=>removeCartItem(p.id)}>
                          <X size={18}/>
                        </button>
                      </div>

                      <div className="lp-cart-item-meta">
                        <span dir="ltr">{p.size}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <bdi dir="ltr">
                            {formatMoney(p.priceMinor)}
                          </bdi>
                          {" "}{ct.unit}
                        </span>
                      </div>

                      <div className="lp-cart-item-actions">
                        <div className="lp-cart-item-quantity"
                          role="group"
                          aria-label={ct.title+": "+p.name[lang]}>
                          <QuantityControl
                            value={cart[p.id]}
                            limit={previewQuantityLimit(p.id)}
                            onChange={delta=>
                              changeCartQuantity(p.id,delta)}
                            t={t}
                          />
                        </div>

                        <strong className="lp-cart-line-total"
                          dir="ltr">
                          {formatMoney(
                            lineTotal(p.priceMinor,cart[p.id])
                          )}
                        </strong>
                      </div>
                    </div>

                  </article>
                ))}

              </div>

              {quantity>0&&(
                <footer className="lp-cart-footer">

                  <div className="lp-cart-delivery">
                    <span>{ct.delivery}</span>
                    <span>{ct.deliveryPending}</span>
                  </div>

                  <div className="lp-cart-grand-total"
                    aria-live="polite">
                    <span>{ct.subtotal}</span>
                    <strong dir="ltr">
                      {formatMoney(total)}
                    </strong>
                  </div>

                  <button type="button"
                    className="lp-cart-checkout"
                    onClick={()=>setCheckoutOpen(true)}
                    aria-describedby="lp-cart-checkout-status">
                    <ShoppingBag size={20}/>
                    {ct.checkout}
                  </button>

                  <p id="lp-cart-checkout-status"
                    className="lp-cart-preview-status">
                    {ct.checkoutPending}
                  </p>

                  <button type="button"
                    className="lp-cart-continue"
                    onClick={closeDialog}>
                    {ct.continueShopping}
                  </button>

                </footer>
              )}

            </div>
            )
          ):detail?(
            <div className="lp-detail lp-detail-v18e lp-detail-v26">

              <div className="lp-detail-media">
                <Pack
                  product={detail}
                  lang={lang}
                  gallery
                  priority
                />
              </div>

              <section className="lp-detail-info">
                <span className="lp-detail-category">
                  {t[detail.category]}
                </span>

                <div className="lp-detail-price-row">
                  <div className="lp-detail-unit-price">
                    <small>{dt.unitPrice}</small>
                    <strong className="lp-price" dir="ltr">
                      {formatMoney(detail.priceMinor)}
                    </strong>
                  </div>

                  <div className="lp-detail-volume">
                    <small>{t.sizeLabel}</small>
                    <strong dir="ltr">{detail.size}</strong>
                  </div>
                </div>
              </section>

              {detail.parentId&&(
                <VariantSelection
                  lang={lang}
                  value={{
                    size:variantPreviewProduct
                      .variants.find(
                        v=>v.id===detail.variantId
                      )?.selections[0]?.valueId
                  }}
                  onChange={line=>setDetail(line)}
                  formatMoney={formatMoney}
                />
              )}

              <div className="lp-detail-safety-v26">
                <ProductInformation
                  product={detail}
                  lang={lang}
                  mode="safety"
                />
              </div>

              <section className="lp-detail-buy-panel">

                {detail.parentId&&
                  detail.availability!=="in_stock"?(
                    <button
                      type="button"
                      className="lp-add lp-variant-blocked"
                      disabled
                    >
                      {detail.availability==="supplier"
                        ?variantLabels(lang).confirm
                        :variantLabels(lang).unavailable}
                    </button>
                  ):detailQuantity>0?(
                  <>
                    <div className="lp-detail-quantity-row">
                      <span>{dt.units}</span>

                      <QuantityControl
                        value={detailQuantity}
                        limit={previewQuantityLimit(detail.id)}
                        onChange={delta=>change(detail.id,delta)}
                        t={t}
                      />
                    </div>

                    <div className="lp-detail-subtotal"
                      aria-live="polite">
                      <div>
                        <small>{dt.itemTotal}</small>
                        <strong dir="ltr">
                          {formatMoney(detailSubtotal)}
                        </strong>
                      </div>

                      <span className="lp-detail-added">
                        <Check size={16} aria-hidden="true"/>
                        {dt.saved}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="lp-add lp-detail-cart-button"
                      onClick={openCart}
                    >
                      <ShoppingBag size={20}/>
                      <span>{dt.viewCart}</span>
                    </button>
                  </>
                ):(
                  <button
                    type="button"
                    className="lp-add lp-detail-cart-button"
                    onClick={()=>add(detail.id)}
                    disabled={
                      !previewPurchaseAllowed(
                        detail.id,1
                      )
                    }
                  >
                    <Plus size={20}/>
                    <span>{t.add}</span>
                    <strong dir="ltr">
                      {formatMoney(detail.priceMinor)}
                    </strong>
                  </button>
                )}

              </section>
              <div className="lp-detail-information-v26">
                {["demo-1","demo-2","demo-3","demo-4"]
                  .includes(detail.id)&&(
                  <p className="lp-detail-description">
                    {t.demoInfo}
                  </p>
                )}
                <ProductInformation
                  product={detail}
                  lang={lang}
                  mode="secondary"
                />
              </div>
            </div>
          ):null}
        </div>
      </dialog>
    </div>
  );
}

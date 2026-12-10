import React,{useState,useEffect,useRef} from "react";
import {
  LayoutDashboard,Package,ShoppingBag,Layers,
  Warehouse,Tags,Wallet,BarChart3,Settings,
  Users,Menu,ArrowRight,ChevronLeft,
  ShieldCheck,Lock,Plus,Store,X
} from "lucide-react";

const sections=[
  {
    id:"home",title:"نظرة عامة",
    Icon:LayoutDashboard,
    description:"ملخص وإدارة المتجر"
  },
  {
    id:"products",title:"المنتجات",
    Icon:Package,
    description:"إضافة وتعديل وإدارة المنتجات"
  },
  {
    id:"categories",title:"الأقسام",
    Icon:Layers,
    description:"إدارة التصنيفات وترتيبها"
  },
  {
    id:"orders",title:"الطلبات",
    Icon:ShoppingBag,
    description:"متابعة طلبات الزبائن"
  },
  {
    id:"inventory",title:"المخزون",
    Icon:Warehouse,
    description:"الكميات والتوفر"
  },
  {
    id:"offers",title:"العروض",
    Icon:Tags,
    description:"الخصومات والكوبونات"
  },
  {
    id:"finance",title:"المالية",
    Icon:Wallet,
    description:"مالية المتجر المستقلة"
  },
  {
    id:"customers",title:"الزبائن",
    Icon:Users,
    description:"سجل التعامل والطلبات"
  },
  {
    id:"reports",title:"التقارير",
    Icon:BarChart3,
    description:"المبيعات وأداء المنتجات"
  },
  {
    id:"settings",title:"الإعدادات",
    Icon:Settings,
    description:"حالة المتجر وسياسات التشغيل"
  }
];

const allowed=new Set(sections.map(s=>s.id));

function readSection(){
  const id=window.location.hash.slice(1);
  return allowed.has(id)?id:"home";
}

const metrics=[
  {label:"المنتجات التجريبية الإدارية",value:"0",Icon:Package},
  {label:"الأقسام الإدارية",value:"0",Icon:Layers},
  {label:"الطلبات",value:"—",Icon:ShoppingBag},
  {label:"المبيعات",value:"—",Icon:Wallet}
];

export default function StoreAdmin(){
  const [active,setActive]=useState(readSection);
  const [more,setMore]=useState(false);
  const dialog=useRef(null);
  const heading=useRef(null);
  const moreTrigger=useRef(null);

  const current=sections.find(s=>s.id===active)
    ||sections[0];

  useEffect(()=>{
    function sync(){
      setActive(readSection());
      setMore(false);
    }

    window.addEventListener("popstate",sync);
    window.addEventListener("hashchange",sync);

    return ()=>{
      window.removeEventListener("popstate",sync);
      window.removeEventListener("hashchange",sync);
    };
  },[]);

  useEffect(()=>{
    const node=dialog.current;

    if(more&&node&&!node.open){
      node.showModal();
    }

    if(!more&&node?.open){
      node.close();
    }
  },[more]);

  function navigate(id){
    if(!allowed.has(id))return;

    if(window.location.hash!=="#"+id){
      window.history.pushState(
        null,"","#"+id
      );
    }

    setActive(id);
    setMore(false);

    requestAnimationFrame(()=>{
      window.scrollTo({top:0,behavior:"instant"});
      heading.current?.focus({preventScroll:true});
    });
  }

  function closeMore(){
    setMore(false);
    requestAnimationFrame(()=>{
      moreTrigger.current?.focus();
    });
  }

  const shortcuts=sections.filter(
    s=>s.id!=="home"&&s.id!=="products"
  );

  const nav=[
    {id:"home",label:"الرئيسية",Icon:LayoutDashboard},
    {id:"products",label:"المنتجات",Icon:Package},
    {id:"orders",label:"الطلبات",Icon:ShoppingBag}
  ];

  return (
    <div className="lsa-app" dir="rtl">
      <header className="lsa-header">
        <div className="lsa-header-inner">
          <div className="lsa-brand">
            <img
              src="/lumora-icon.png"
              alt=""
              width="44"
              height="44"
            />
            <div>
              <strong>LUMORA</strong>
              <small>STORE ADMIN</small>
            </div>
          </div>

          <a className="lsa-header-link"
             href="/store-preview.html">
            <Store size={18} aria-hidden="true"/>
            <span>معاينة المتجر</span>
          </a>
        </div>
      </header>

      <div className="lsa-layout">
        <aside className="lsa-sidebar">
          <span className="lsa-sidebar-label">
            إدارة المتجر
          </span>

          {sections.map(({id,title,Icon})=>(
            <button
              key={id}
              type="button"
              className="lsa-side-link"
              aria-current={active===id?"page":undefined}
              onClick={()=>navigate(id)}
            >
              <Icon size={20} aria-hidden="true"/>
              <span>{title}</span>
            </button>
          ))}
        </aside>

        <main className="lsa-main">
          <div className="lsa-preview-notice">
            <ShieldCheck size={21} aria-hidden="true"/>
            <div>
              <strong>معاينة تطوير محلية فقط</strong>
              <p>
                الإدارة غير متصلة بقاعدة البيانات.
                لا توجد صلاحيات أو عمليات تجارية فعلية.
              </p>
            </div>
          </div>

          <div className="lsa-page-heading">
            <div>
              <h1 ref={heading} tabIndex={-1}>
                {current.title}
              </h1>
              <p>{current.description}</p>
            </div>

            {active!=="home"&&(
              <button
                type="button"
                className="lsa-back"
                aria-label="العودة للرئيسية"
                onClick={()=>navigate("home")}
              >
                <ArrowRight size={20}/>
              </button>
            )}
          </div>

          {active==="home"?(
            <>
              <section className="lsa-status">
                <div className="lsa-status-icon">
                  <Lock size={21}/>
                </div>

                <div>
                  <strong>المتجر قيد التطوير</strong>
                  <p>استقبال الطلبات غير مفعّل</p>
                </div>

                <span>معاينة</span>
              </section>

              <section className="lsa-metrics"
                aria-label="ملخص المتجر التجريبي">
                {metrics.map(({label,value,Icon})=>(
                  <article key={label}
                    className="lsa-metric">
                    <div>
                      <Icon size={19}/>
                    </div>
                    <strong dir="ltr">{value}</strong>
                    <span>{label}</span>
                  </article>
                ))}
              </section>

              <section className="lsa-primary-section">
                <div>
                  <h2>ابدأ بتجهيز منتجاتك</h2>
                  <p>إدارة الأسعار والمحتوى والتوفر.</p>
                </div>

                <button
                  className="lsa-primary"
                  type="button"
                  onClick={()=>navigate("products")}
                >
                  <Package size={20}/>
                  إدارة المنتجات
                  <ChevronLeft size={18}/>
                </button>
              </section>

              <h2 className="lsa-section-title">
                أقسام الإدارة
              </h2>

              <div className="lsa-shortcuts">
                {shortcuts.map(({id,title,Icon})=>(
                  <button
                    key={id}
                    type="button"
                    className="lsa-shortcut"
                    onClick={()=>navigate(id)}
                  >
                    <div>
                      <Icon size={24}/>
                    </div>
                    <strong>{title}</strong>
                    <small>قيد التجهيز</small>
                  </button>
                ))}
              </div>
            </>
          ):(
            <section className="lsa-empty">
              <div className="lsa-empty-icon">
                <current.Icon size={34}/>
              </div>

              <h2>
                {active==="products"
                  ?"ما في منتجات إدارية بعد"
                  :active==="categories"
                    ?"ما في أقسام إدارية بعد"
                    :"القسم قيد التجهيز"}
              </h2>

              <p>
                {active==="products"
                  ?"رح نضيف محرر المنتجات والمسودات والصور بالمرحلة القادمة."
                  :"هذا القسم غير مرتبط ببيانات أو عمليات فعلية حاليًا."}
              </p>

              {active==="products"&&(
                <>
                  <button
                    type="button"
                    disabled
                    className="lsa-primary"
                  >
                    <Plus size={20}/>
                    إضافة منتج
                  </button>
                  <small>
                    الإضافة الفعلية غير مفعّلة بعد.
                  </small>
                </>
              )}

              <button
                type="button"
                className="lsa-secondary"
                onClick={()=>navigate("home")}
              >
                العودة للوحة التحكم
              </button>
            </section>
          )}

          <p className="lsa-footer">
            Lumora Store · Development Preview
          </p>
        </main>
      </div>

      <nav className="lsa-bottom"
        aria-label="التنقل الإداري">
        {nav.map(({id,label,Icon})=>(
          <button
            key={id}
            type="button"
            aria-current={active===id?"page":undefined}
            onClick={()=>navigate(id)}
          >
            <Icon size={22}/>
            <span>{label}</span>
          </button>
        ))}

        <button
          ref={moreTrigger}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={more}
          aria-current={
            !nav.some(s=>s.id===active)
              ?"page":undefined
          }
          onClick={()=>setMore(true)}
        >
          <Menu size={22}/>
          <span>المزيد</span>
        </button>
      </nav>

      <dialog
        ref={dialog}
        className="lsa-more"
        aria-labelledby="lsa-more-title"
        onCancel={event=>{
          event.preventDefault();
          closeMore();
        }}
        onClick={event=>{
          if(event.target===dialog.current){
            closeMore();
          }
        }}
      >
        <div className="lsa-more-content">
          <div className="lsa-more-heading">
            <h2 id="lsa-more-title">أقسام الإدارة</h2>

            <button
              type="button"
              aria-label="إغلاق"
              onClick={closeMore}
            >
              <X size={22}/>
            </button>
          </div>

          {shortcuts.map(({id,title,Icon})=>(
            <button
              key={id}
              type="button"
              className="lsa-more-link"
              onClick={()=>navigate(id)}
            >
              <Icon size={22}/>
              <span>{title}</span>
              <ChevronLeft size={17}/>
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}

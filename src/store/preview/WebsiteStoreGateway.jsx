import React from "react";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const copy = {
  ar:{
    title:"تسوّق مع Lumora",
    subtitle:"منتجات التنظيف والمعطرات",
    action:"تسوّق المنتجات",
    preview:"معاينة محلية"
  },
  he:{
    title:"קניות עם Lumora",
    subtitle:"מוצרי ניקוי ובישום",
    action:"למוצרים",
    preview:"תצוגה מקומית"
  },
  en:{
    title:"Shop with Lumora",
    subtitle:"Cleaning products and fragrances",
    action:"Shop products",
    preview:"Local preview"
  }
};

export default function WebsiteStoreGateway(){
  const {lang} = useLanguage();

  if(!import.meta.env.DEV) return null;

  const language = ["ar","he","en"].includes(lang)
    ? lang : "ar";

  const t = copy[language];

  const href =
    "/store-preview.html?lang="+
    encodeURIComponent(language);

  return (
    <section
      id="lumora-store-development-entry"
      dir={language==="en"?"ltr":"rtl"}
      aria-label={t.title}
      className="relative mx-auto w-full max-w-7xl px-4 py-4 sm:px-6"
    >
      <a
        href={href}
        className="group flex min-h-20 items-center gap-3 rounded-2xl border border-[#dbe5d7] bg-gradient-to-br from-white to-[#edf4e8] p-3 text-[#11152f] shadow-sm transition-colors hover:bg-[#f5f7f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24573d] sm:gap-4 sm:p-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf1e6] text-[#24573d]">
          <ShoppingBag size={24} aria-hidden="true"/>
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-base font-extrabold">
            {t.title}
          </span>

          <span className="mt-1 block text-xs font-medium text-slate-600 sm:text-sm">
            {t.subtitle}
          </span>

          <span className="mt-1 block text-[11px] font-semibold text-[#24573d]">
            {t.preview}
          </span>
        </span>

        <span className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#24573d] px-3 text-xs font-bold text-white sm:px-4 sm:text-sm">
          {t.action}
          <ArrowUpRight size={16} aria-hidden="true"/>
        </span>
      </a>
    </section>
  );
}

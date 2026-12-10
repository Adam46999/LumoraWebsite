import React from "react";

import {
  Check,Clock
} from "lucide-react";

import {
  variantPreviewProduct,
  resolvePreviewLine
} from "./variantPreviewData.js";

const copy={
  ar:{
    title:"اختار الحجم",
    available:"متوفر تجريبياً",
    unavailable:"غير متوفر",
    supplier:"حسب الطلب",
    days:"أيام",
    confirm:"يتطلب تأكيد التوفر",
    select:"اختيار الحجم",
    limit:"وصلت للكمية المتوفرة",
    sample:"منتج تجريبي متعدد الخيارات"
  },
  he:{
    title:"בחירת גודל",
    available:"זמין להדגמה",
    unavailable:"לא זמין",
    supplier:"לפי הזמנה",
    days:"ימים",
    confirm:"נדרש אישור זמינות",
    select:"בחירת גודל",
    limit:"הגעת לכמות הזמינה",
    sample:"מוצר להדגמת אפשרויות"
  },
  en:{
    title:"Choose size",
    available:"Demo availability",
    unavailable:"Unavailable",
    supplier:"On request",
    days:"days",
    confirm:"Availability confirmation required",
    select:"Choose size",
    limit:"Available quantity reached",
    sample:"Multi-option sample product"
  }
};

export function variantLabels(lang){
  return copy[lang]||copy.ar;
}

export default function VariantSelection({
  lang,value,onChange,formatMoney
}){
  const t=variantLabels(lang);
  const selected=resolvePreviewLine(value);

  return (
    <section
      className="lp-variant-selector"
      aria-label={t.title}
    >
      <h3>{t.title}</h3>

      <div
        className="lp-variant-grid"
        role="group"
        aria-label={t.title}
      >
        {variantPreviewProduct
          .optionGroups[0].values.map(option=>{
            const line=resolvePreviewLine({
              size:option.id
            });

            const active=
              value.size===option.id;

            return (
              <button
                type="button"
                key={option.id}
                data-variant={line.variantId}
                aria-pressed={active}
                className="lp-variant-option"
                onClick={()=>onChange(line)}
              >
                <strong>{option.label[lang]}</strong>

                <small dir="ltr">
                  {formatMoney(line.priceMinor)}
                </small>

                <span>
                  {line.availability==="in_stock"
                    ?t.available
                    :line.availability==="supplier"
                      ?t.supplier
                      :t.unavailable}
                </span>

                {active&&(
                  <Check
                    size={15}
                    className="lp-variant-check"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
      </div>

      {selected?.availability==="supplier"&&(
        <div
          className="lp-variant-supplier"
          role="status"
        >
          <Clock size={20}/>
          <span>
            <strong>{t.confirm}</strong>
            <small>
              {selected.leadTimeDays} {t.days}
            </small>
          </span>
        </div>
      )}
    </section>
  );
}

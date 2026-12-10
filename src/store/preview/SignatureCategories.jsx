import React from "react";
import {
  LayoutGrid,
  Sparkles,
  Flower2,
  Package
} from "lucide-react";

import {
  getSignatureCategories,
  getSignatureSubcategories
} from "./categoryModel.js";

import "./signatureCategories.css";

const categoryIcons = {
  all: LayoutGrid,
  cleaning: Sparkles,
  fragrance: Flower2
};

const copy = {
  ar: {
    categories: "تصنيفات المنتجات",
    subcategories: "التصنيفات الفرعية",
    all: "الكل"
  },
  he: {
    categories: "קטגוריות מוצרים",
    subcategories: "קטגוריות משנה",
    all: "הכל"
  },
  en: {
    categories: "Product categories",
    subcategories: "Subcategories",
    all: "All"
  }
};

export function SignatureCategories({
  products,
  category,
  onlyFavorites,
  t,
  lang,
  onChange
}) {
  const text = copy[lang] || copy.ar;

  const categories = getSignatureCategories(
    products,
    t
  );

  return (
    <nav
      className="lp-signature-categories"
      aria-label={text.categories}
      data-category-count={categories.length}
    >
      {categories.map(key => {
        const Icon = categoryIcons[key] || Package;

        const selected =
          !onlyFavorites && category === key;

        return (
          <button
            type="button"
            key={key}
            className="lp-signature-category"
            data-category={key}
            aria-pressed={selected}
            onClick={() => onChange(key)}
          >
            <span
              className="lp-signature-category-icon"
              aria-hidden="true"
            >
              <Icon size={21} strokeWidth={1.8}/>
            </span>

            <span className="lp-signature-category-label">
              {t[key]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export function SignatureSubcategories({
  products,
  category,
  value,
  onlyFavorites,
  t,
  lang,
  onChange
}) {
  if (onlyFavorites) return null;

  const text = copy[lang] || copy.ar;

  const children = getSignatureSubcategories(
    products,
    category,
    t
  );

  if (!children.length) return null;

  return (
    <nav
      className="lp-signature-subcategories"
      aria-label={text.subcategories}
    >
      {["", ...children].map(key => (
        <button
          type="button"
          key={key || "all"}
          data-subcategory={key || "all"}
          aria-pressed={value === key}
          className="lp-signature-subcategory"
          onClick={() => onChange(key)}
        >
          <span>
            {key ? t[key] : text.all}
          </span>
        </button>
      ))}
    </nav>
  );
}
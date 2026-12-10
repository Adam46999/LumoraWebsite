import { availableNeeds } from "./discovery.js";

export function getSignatureCategories(products, labels) {
  const keys = [...new Set(
    products.map(p => p.category).filter(Boolean)
  )];

  return ["all", ...keys.filter(key =>
    typeof labels[key] === "string" && key !== "all"
  )];
}

export function getSignatureSubcategories(products, category, labels) {
  if (!category || category === "all") return [];

  const scoped = products.filter(
    p => p.category === category
  );

  const needs = availableNeeds(scoped).filter(
    key => typeof labels[key] === "string"
  );

  return needs.length > 1 ? needs : [];
}
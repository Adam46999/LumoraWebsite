import { assertMinor, assertQuantity } from "./money.js";

export const LANGUAGES =
  Object.freeze(["ar","he","en"]);

export const PUBLICATION =
  Object.freeze({
    DRAFT:"draft",
    PUBLISHED:"published",
    ARCHIVED:"archived"
  });

export const AVAILABILITY =
  Object.freeze({
    IN_STOCK:"in_stock",
    SUPPLIER:"supplier",
    UNAVAILABLE:"unavailable"
  });

function validId(value) {
  return typeof value === "string" &&
    /^[a-zA-Z0-9_-]{1,100}$/.test(value);
}

function localizedText(value) {
  if (!value || typeof value !== "object") {
    throw new TypeError("INVALID_TRANSLATIONS");
  }

  const result = {};

  for (const lang of LANGUAGES) {
    const text = value[lang];

    if (typeof text !== "string" || !text.trim()) {
      throw new TypeError("MISSING_TRANSLATION:"+lang);
    }

    result[lang] = text.trim();
  }

  return result;
}

export function getLocalizedText(value,lang) {
  if (!value || typeof value !== "object") return "";

  const candidate = value[lang];

  return typeof candidate === "string"
    ? candidate
    : "";
}

export function validateVariant(variant) {
  if (!variant || !validId(variant.id)) {
    throw new TypeError("INVALID_VARIANT_ID");
  }

  assertMinor(variant.priceMinor);

  if (!Object.values(AVAILABILITY).includes(
      variant.availability
  )) {
    throw new TypeError("INVALID_AVAILABILITY");
  }

  if (!Number.isSafeInteger(variant.stockQuantity) ||
      variant.stockQuantity < 0) {
    throw new RangeError("INVALID_STOCK_QUANTITY");
  }

  if (variant.availability === AVAILABILITY.SUPPLIER &&
      (!Number.isSafeInteger(variant.leadTimeDays) ||
       variant.leadTimeDays < 1)) {
    throw new RangeError("SUPPLIER_LEAD_TIME_REQUIRED");
  }

  return true;
}

export function validatePublishedProduct(product) {
  if (!product || !validId(product.id)) {
    throw new TypeError("INVALID_PRODUCT_ID");
  }

  if (!validId(product.categoryId)) {
    throw new TypeError("INVALID_CATEGORY_ID");
  }

  if (product.publication !== PUBLICATION.PUBLISHED) {
    throw new Error("PRODUCT_NOT_PUBLISHED");
  }

  localizedText(product.name);

  if (!Array.isArray(product.variants) ||
      !product.variants.length) {
    throw new Error("PRODUCT_VARIANTS_REQUIRED");
  }

  const ids = new Set();

  for (const variant of product.variants) {
    validateVariant(variant);

    if (ids.has(variant.id)) {
      throw new Error("DUPLICATE_VARIANT_ID");
    }

    ids.add(variant.id);
  }

  return true;
}

export function effectiveAvailability(variant) {
  validateVariant(variant);

  if (
    variant.availability === AVAILABILITY.IN_STOCK &&
    variant.stockQuantity === 0
  ) {
    return AVAILABILITY.UNAVAILABLE;
  }

  return variant.availability;
}

export function assessQuantity(variant,quantity) {
  validateVariant(variant);
  assertQuantity(quantity);

  const availability = effectiveAvailability(variant);

  if (availability === AVAILABILITY.UNAVAILABLE) {
    return {
      eligible:false,
      reason:"UNAVAILABLE"
    };
  }

  if (availability === AVAILABILITY.SUPPLIER) {
    return {
      eligible:false,
      reason:"SUPPLIER_CONFIRMATION_REQUIRED"
    };
  }

  if (quantity > variant.stockQuantity) {
    return {
      eligible:false,
      reason:"INSUFFICIENT_STOCK"
    };
  }

  return {
    eligible:true,
    reason:"LOCAL_STOCK_QUANTITY_VALID"
  };
}

/*
 * Explicit allowlist for presentation.
 * This is not a security boundary. Private fields must
 * never be included in publicly readable database records.
 */
export function toPublicProduct(product) {
  validatePublishedProduct(product);

  return {
    id:product.id,
    categoryId:product.categoryId,
    name:localizedText(product.name),
    variants:product.variants.map(variant=>({
      id:variant.id,
      priceMinor:variant.priceMinor,
      availability:effectiveAvailability(variant),
      leadTimeDays:
        variant.availability === AVAILABILITY.SUPPLIER
          ? variant.leadTimeDays
          : null
    }))
  };
}

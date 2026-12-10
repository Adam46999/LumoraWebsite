import test from "node:test";
import assert from "node:assert/strict";

import {
  getSignatureCategories,
  getSignatureSubcategories
} from "../../src/store/preview/categoryModel.js";

import {
  products,
  labels
} from "../../src/store/preview/previewData.js";

import {
  discoverProducts
} from "../../src/store/preview/discovery.js";

test("only populated known categories appear", () => {
  assert.deepEqual(
    getSignatureCategories(products, labels.ar),
    ["all", "cleaning", "fragrance"]
  );
});

test("all products has no secondary categories", () => {
  assert.deepEqual(
    getSignatureSubcategories(products, "all", labels.ar),
    []
  );
});

test("cleaning has two meaningful subcategories", () => {
  assert.deepEqual(
    getSignatureSubcategories(
      products, "cleaning", labels.ar
    ).sort(),
    ["fabrics", "surfaces"]
  );
});

test("redundant fragrance subcategory is hidden", () => {
  assert.deepEqual(
    getSignatureSubcategories(
      products, "fragrance", labels.ar
    ),
    []
  );
});

test("empty catalog is safe", () => {
  assert.deepEqual(
    getSignatureCategories([], labels.ar),
    ["all"]
  );

  assert.deepEqual(
    getSignatureSubcategories([], "cleaning", labels.ar),
    []
  );
});

test("unknown category is safe", () => {
  assert.deepEqual(
    getSignatureSubcategories(
      products, "unknown", labels.ar
    ),
    []
  );
});

test("category and subcategory combine correctly", () => {
  assert.deepEqual(
    discoverProducts(products, {
      category: "cleaning",
      need: "fabrics"
    }).map(p => p.id),
    ["demo-1"]
  );
});

test("subcategory respects search and price filters", () => {
  assert.deepEqual(
    discoverProducts(products, {
      category: "cleaning",
      need: "surfaces",
      query: "surface",
      maxPrice: 3490
    }).map(p => p.id),
    ["demo-3"]
  );
});

test("translations exist for visible navigation", () => {
  for (const lang of ["ar", "he", "en"]) {
    for (const key of getSignatureCategories(
      products, labels[lang]
    )) {
      assert(labels[lang][key]);
    }

    assert.equal(
      getSignatureSubcategories(
        products, "cleaning", labels[lang]
      ).length,
      2
    );
  }
});

test("discovery never mutates the product catalog", () => {
  const before = JSON.stringify(products);

  getSignatureCategories(products, labels.ar);

  getSignatureSubcategories(
    products, "cleaning", labels.ar
  );

  assert.equal(JSON.stringify(products), before);
});
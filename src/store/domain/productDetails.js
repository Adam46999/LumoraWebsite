import {
  validatePublishedProduct,
  toPublicProduct,
  LANGUAGES
} from "./catalog.js";

const ID = /^[a-zA-Z0-9_-]{1,100}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function check(condition,code) {
  if (!condition) throw new Error(code);
}

function plain(value,max,required=false) {
  check(typeof value==="string","INVALID_TEXT");

  const result = value.trim();

  check(result.length<=max,"TEXT_TOO_LONG");

  if (required) {
    check(result.length>0,"REQUIRED_TEXT");
  }

  return result;
}

function id(value) {
  check(
    typeof value==="string" && ID.test(value),
    "INVALID_ID"
  );

  return value;
}

function translated(value,max) {
  check(
    value && typeof value==="object" && !Array.isArray(value),
    "INVALID_LOCALIZED_TEXT"
  );

  return Object.fromEntries(
    LANGUAGES.map(lang=>[
      lang,
      plain(value[lang],max,true)
    ])
  );
}

function optionalTranslated(value,max) {
  return value===undefined || value===null
    ? null
    : translated(value,max);
}

function boundedList(value,max,code) {
  check(
    Array.isArray(value) && value.length<=max,
    code
  );

  return value;
}

export function validateSlug(value) {
  check(
    typeof value==="string" &&
    value.length<=120 &&
    SLUG.test(value),
    "INVALID_PRODUCT_SLUG"
  );

  return value;
}

function safeMediaUrl(value) {
  const text = plain(value,2048,true);

  let parsed;

  try {
    parsed = new URL(text);
  } catch {
    throw new Error("INVALID_MEDIA_URL");
  }

  check(
    parsed.protocol==="https:" &&
    !parsed.username &&
    !parsed.password,
    "UNSAFE_MEDIA_URL"
  );

  return parsed.href;
}

function mediaList(items=[]) {
  const seen = new Set();

  return boundedList(items,20,"INVALID_MEDIA_LIST")
    .map(item=>{
      const mediaId = id(item.id);

      check(!seen.has(mediaId),"DUPLICATE_MEDIA_ID");
      seen.add(mediaId);

      check(
        ["image","video"].includes(item.type),
        "INVALID_MEDIA_TYPE"
      );

      return {
        id:mediaId,
        type:item.type,
        url:safeMediaUrl(item.url),
        alt:translated(item.alt,200)
      };
    });
}

function textList(items=[],max=20) {
  return boundedList(items,max,"INVALID_TEXT_LIST")
    .map(item=>translated(item,1000));
}

function faqList(items=[]) {
  return boundedList(items,20,"INVALID_FAQ_LIST")
    .map(item=>({
      question:translated(item.question,300),
      answer:translated(item.answer,2000)
    }));
}

function optionGroups(groups=[]) {
  const groupIds = new Set();

  return boundedList(groups,6,"INVALID_OPTION_GROUPS")
    .map(group=>{
      const groupId = id(group.id);

      check(
        !groupIds.has(groupId),
        "DUPLICATE_OPTION_GROUP"
      );

      groupIds.add(groupId);

      const valueIds = new Set();

      const values = boundedList(
        group.values,50,"INVALID_OPTION_VALUES"
      ).map(value=>{
        const valueId = id(value.id);

        check(
          !valueIds.has(valueId),
          "DUPLICATE_OPTION_VALUE"
        );

        valueIds.add(valueId);

        return {
          id:valueId,
          label:translated(value.label,120)
        };
      });

      check(values.length>0,"EMPTY_OPTION_GROUP");

      return {
        id:groupId,
        label:translated(group.label,120),
        values
      };
    });
}

function variantSelections(variant,groups) {
  const selections = variant.selections ?? {};

  check(
    selections &&
    typeof selections==="object" &&
    !Array.isArray(selections),
    "INVALID_VARIANT_SELECTIONS"
  );

  check(
    Object.keys(selections).length===groups.length,
    "VARIANT_SELECTION_COUNT_MISMATCH"
  );

  return groups.map(group=>{
    check(
      Object.hasOwn(selections,group.id),
      "MISSING_OPTION_SELECTION"
    );

    const selected = selections[group.id];

    check(
      group.values.some(value=>value.id===selected),
      "UNKNOWN_OPTION_VALUE"
    );

    return {
      groupId:group.id,
      valueId:selected
    };
  });
}

function measure(value) {
  if (value===undefined || value===null) return null;

  check(
    Number.isSafeInteger(value.amount) &&
    value.amount>0 &&
    value.amount<=1000000000,
    "INVALID_MEASURE_AMOUNT"
  );

  check(
    ["ml","g","piece"].includes(value.unit),
    "INVALID_MEASURE_UNIT"
  );

  return {
    amount:value.amount,
    unit:value.unit
  };
}

export function buildPublicProductDetails(product) {
  validatePublishedProduct(product);

  const base = toPublicProduct(product);
  const groups = optionGroups(product.optionGroups);

  check(
    product.variants.length<=250,
    "TOO_MANY_VARIANTS"
  );

  const combinations = new Set();

  const variants = product.variants.map((variant,index)=>{
    const selections = variantSelections(variant,groups);

    const signature = JSON.stringify(
      selections.map(item=>item.valueId)
    );

    check(
      !combinations.has(signature),
      "DUPLICATE_VARIANT_COMBINATION"
    );

    combinations.add(signature);

    return {
      ...base.variants[index],
      selections,
      measure:measure(variant.measure)
    };
  });

  const media = mediaList(product.media);

  let primaryMediaId = null;

  if (product.primaryMediaId != null) {
    primaryMediaId = id(product.primaryMediaId);

    check(
      media.some(item=>
        item.id===primaryMediaId &&
        item.type==="image"
      ),
      "INVALID_PRIMARY_IMAGE"
    );
  } else {
    primaryMediaId =
      media.find(item=>item.type==="image")?.id ?? null;
  }

  return {
    ...base,
    slug:validateSlug(product.slug),
    brand:product.brand==null
      ? null
      : plain(product.brand,120,true),

    description:optionalTranslated(product.description,6000),
    usage:optionalTranslated(product.usage,6000),
    safety:optionalTranslated(product.safety,6000),

    benefits:textList(product.benefits),
    suitableFor:textList(product.suitableFor),
    unsuitableFor:textList(product.unsuitableFor),
    faq:faqList(product.faq),

    media,
    primaryMediaId,
    optionGroups:groups,
    variants
  };
}

/*
 * This validates a local domain representation.
 * It does not authorize publication or database writes.
 * Safety warnings and claims require human verification.
 * Media ownership, upload authorization and content checks
 * must be enforced independently at the trusted boundary.
 */

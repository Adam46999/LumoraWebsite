const MAX_MINOR = Number.MAX_SAFE_INTEGER;

export function assertMinor(value) {
  if (!Number.isSafeInteger(value) ||
      value < 0 || value > MAX_MINOR) {
    throw new RangeError("INVALID_MONEY");
  }
  return value;
}

export function parseMinor(value) {
  if (typeof value !== "string") {
    throw new TypeError("MONEY_TEXT_REQUIRED");
  }

  const text = value.trim();

  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    throw new RangeError("INVALID_MONEY_TEXT");
  }

  const [whole,fraction=""] = text.split(".");
  const amount =
    BigInt(whole)*100n +
    BigInt(fraction.padEnd(2,"0") || "0");

  if (amount > BigInt(MAX_MINOR)) {
    throw new RangeError("MONEY_OVERFLOW");
  }

  return Number(amount);
}

export function assertQuantity(quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError("INVALID_QUANTITY");
  }
  return quantity;
}

export function lineTotal(unitPriceMinor,quantity) {
  assertMinor(unitPriceMinor);
  assertQuantity(quantity);

  const result = BigInt(unitPriceMinor)*BigInt(quantity);

  if (result > BigInt(MAX_MINOR)) {
    throw new RangeError("MONEY_OVERFLOW");
  }

  return Number(result);
}

export function sumMinor(amounts) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("AMOUNTS_REQUIRED");
  }

  let result = 0n;

  for (const amount of amounts) {
    result += BigInt(assertMinor(amount));
  }

  if (result > BigInt(MAX_MINOR)) {
    throw new RangeError("MONEY_OVERFLOW");
  }

  return Number(result);
}

export function formatMoney(amountMinor,language="ar") {
  assertMinor(amountMinor);

  const locale = {
    ar:"ar-IL",
    he:"he-IL",
    en:"en-IL"
  }[language] || "ar-IL";

  return new Intl.NumberFormat(locale,{
    style:"currency",
    currency:"ILS",
    minimumFractionDigits:2,
    maximumFractionDigits:2
  }).format(amountMinor/100);
}

const fs = require("node:fs");
const vm = require("node:vm");

const file = "src/components/admin/FinanceBook.jsx";
const source = fs.readFileSync(file, "utf8");

function extract(name) {
  const start = source.indexOf("function " + name + "(");
  if (start < 0) throw Error("Missing function: " + name);

  const opening = source.indexOf("{", start);
  let depth = 0;

  for (let i = opening; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}") depth--;

    if (depth === 0) return source.slice(start, i + 1);
  }

  throw Error("Unclosed function: " + name);
}

const actualSource =
  extract("remaining") + "\n" + extract("totals") +
  "\n({ remaining, totals })";

const { remaining, totals } = vm.runInNewContext(
  actualSource,
  {},
  { timeout: 2000 }
);

const lines = [];
let passed = 0;
let failed = 0;

function log(s = "") {
  lines.push(s);
}

function check(name, actual, expected) {
  const ok = actual === expected;
  if (ok) passed++;
  else failed++;

  log(
    (ok ? "PASS" : "FAIL") + " | " + name +
    " | actual=" + actual +
    " | expected=" + expected
  );
}

function row(kind, date, total, payments = [], extra = {}) {
  return {
    kind,
    date,
    total,
    payments,
    cancelled: false,
    wallet: 0,
    to: 1,
    category: kind === "cost" ? "مواد تنظيف" : "",
    ...extra
  };
}

function payment(amount, date, wallet = 0) {
  return {
    amount,
    date,
    wallet,
    cancelled: false
  };
}

function all(rows) {
  return totals(rows, () => true);
}

log("LUMORA — ACTUAL FINANCE FORMULA TESTS");
log("Source: " + file);
log("Mode: Local isolated function execution");
log("Amounts: integer agorot (100 = 1 ILS)");
log("No production data accessed");
log("");

const job = row(
  "job",
  "2026-11-22",
  50000,
  [payment(30000, "2026-11-22")]
);

check("Outstanding debt", remaining(job), 20000);

const a = all([job]);

check("Job billed", a.billed, 50000);
check("Actual receipts", a.receipts, 30000);
check("Cash wallet", a.cash[0], 30000);
check("Adam current share", a.shares[0], 15000);
check("Amir current share", a.shares[1], 15000);

const settled = row(
  "job",
  "2026-11-22",
  50000,
  [
    payment(30000, "2026-11-22"),
    payment(20000, "2026-11-24")
  ]
);

check("Debt after settlement", remaining(settled), 0);
check("Total receipts after settlement",
  all([settled]).receipts, 50000);

const expense = row(
  "cost",
  "2026-11-22",
  12000,
  []
);

const b = all([job, expense]);

check("Expense incurred", b.costs, 12000);
check("Unpaid expense", b.paidCosts, 0);
check("Cash unchanged by unpaid expense",
  b.cash[0], 30000);
check("Adam share with incurred expense",
  b.shares[0], 9000);
check("Amir share with incurred expense",
  b.shares[1], 9000);

const cancelledPayment = row(
  "job",
  "2026-11-22",
  50000,
  [{
    ...payment(30000, "2026-11-22"),
    cancelled: true
  }]
);

check("Cancelled payment excluded",
  all([cancelledPayment]).receipts, 0);

check("Debt restored after payment void",
  remaining(cancelledPayment), 50000);

const cancelledJob = row(
  "job",
  "2026-11-22",
  50000,
  [payment(50000, "2026-11-22")],
  { cancelled: true }
);

check("Cancelled ledger entry excluded",
  all([cancelledJob]).receipts, 0);

const bankLikePayment = row(
  "job",
  "2026-11-22",
  20000,
  [{
    ...payment(20000, "2026-11-22", 0),
    method: "bank"
  }]
);

const bankResult = all([bankLikePayment]);

check("Bank-labelled payment credited to wallet 0",
  bankResult.cash[0], 20000);

const laterDay = totals(
  [settled],
  date => date === "2026-11-24"
);

check("Later day receipts", laterDay.receipts, 20000);
check("Later day billed jobs", laterDay.billed, 0);

const transfer = row(
  "move",
  "2026-11-22",
  10000,
  [],
  { wallet: 0, to: 1 }
);

const moved = all([job, transfer]);

check("Transfer decreases source wallet",
  moved.cash[0], 20000);
check("Transfer increases destination wallet",
  moved.cash[1], 10000);
check("Transfer does not create receipts",
  moved.receipts, 30000);

log("");
log("========== RESULTS ==========");
log("TESTS=" + (passed + failed));
log("PASS=" + passed);
log("FAIL=" + failed);
log("");

log("========== POLICY / INTEGRITY REVIEW ==========");
log("1. Current shares derive from receipt-based daily net.");
log("2. Unpaid expenses reduce shares before cash leaves.");
log("3. Payment method alone does not select a wallet.");
log("4. Later collections affect their payment date.");
log("5. Formula tests do not validate Firestore linkage.");
log("6. Existing real balances remain unverified.");
log("7. Correct partner accounting policy requires approval.");
log("");
log("SOURCE_FILES=UNCHANGED");
log("FIRESTORE_WRITES=NONE");
log("COMMIT=NO");
log("PUSH=NO");
log("DEPLOY=NO");

console.log(lines.join("\n"));

if (failed > 0) process.exitCode = 1;

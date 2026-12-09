import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = p => JSON.parse(fs.readFileSync(p, "utf8"));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  const registry = read(path.join(root, "docs/store/criteria.json"));
  const requiredDocs = [
    "MASTER_STANDARD.md",
    "QUALITY_GATE.md",
    "DESIGN_SYSTEM.md",
    "CUSTOMER_EXPERIENCE.md",
    "USE_CASES.md",
    "SECURITY_STANDARD.md",
    "PROJECT_STATUS.md",
    "CHANGE_LOG.md",
    "REPORT_TEMPLATE.json"
  ];

  for (const file of requiredDocs) {
    assert(
      fs.existsSync(path.join(root, "docs/store", file)),
      `MISSING_DOCUMENT: ${file}`
    );
  }

  const ids = registry.criteria.map(c => c.id);

  assert(ids.length > 0, "EMPTY_REGISTRY");
  assert(new Set(ids).size === ids.length, "DUPLICATE_CRITERION_ID");

  for (const c of registry.criteria) {
    assert(
      /^[A-Z0-9]+-\d{2}$/.test(c.id) &&
      c.category &&
      c.requirement?.trim(),
      `INVALID_CRITERION: ${c.id}`
    );
  }

  console.log(`FRAMEWORK_CHECK=PASS`);
  console.log(`CRITERIA_COUNT=${ids.length}`);
  console.log(`STANDARD_VERSION=${registry.version}`);

  const args = process.argv.slice(2);
  if (!args.length) {
    console.log("REPORT_VALIDATION=NOT_REQUESTED");
    console.log("RELEASE_APPROVAL=NOT_EVALUATED");
    process.exit(0);
  }

  const report = read(path.resolve(args[0]));
  const release = args.includes("--release");

  assert(
    report.standardVersion === registry.version,
    "STANDARD_VERSION_MISMATCH"
  );

  for (const field of ["changeId", "scope", "customerGoal", "businessGoal"]) {
    assert(
      typeof report[field] === "string" && report[field].trim(),
      `MISSING_REPORT_FIELD: ${field}`
    );
  }

  for (const field of ["risks", "improvementOpportunities", "decisions"]) {
    assert(Array.isArray(report[field]), `INVALID_FIELD: ${field}`);
  }

  assert(Array.isArray(report.results), "MISSING_RESULTS");

  const seen = new Set();
  const allowed = new Set([
    "PASS", "FAIL", "NOT_TESTED", "BLOCKED", "N/A"
  ]);

  let unresolved = 0;

  for (const result of report.results) {
    assert(ids.includes(result.id), `UNKNOWN_ID: ${result.id}`);
    assert(!seen.has(result.id), `DUPLICATE_RESULT: ${result.id}`);
    assert(allowed.has(result.status), `INVALID_STATUS: ${result.id}`);

    seen.add(result.id);

    if (result.status === "PASS") {
      assert(
        typeof result.evidence === "string" && result.evidence.trim(),
        `MISSING_EVIDENCE: ${result.id}`
      );
    } else {
      assert(
        typeof result.reason === "string" && result.reason.trim(),
        `MISSING_REASON: ${result.id}`
      );
      if (result.status !== "N/A") {
        unresolved++;
        assert(
          typeof result.followUp === "string" && result.followUp.trim(),
          `MISSING_FOLLOW_UP: ${result.id}`
        );
      }
    }
  }

  for (const id of ids) {
    assert(seen.has(id), `MISSING_RESULT: ${id}`);
  }

  console.log("REPORT_STRUCTURE=PASS");
  console.log("EVIDENCE_TRUTHFULNESS=NOT_AUTOMATICALLY_VERIFIED");
  console.log(`UNRESOLVED_CRITERIA=${unresolved}`);
  console.log(
    `DECLARED_STATUS_GATE=${unresolved ? "BLOCKED" : "PASS"}`
  );

  if (release && unresolved) process.exitCode = 1;

} catch (error) {
  console.error(`QUALITY_GATE=FAIL`);
  console.error(error.message);
  process.exitCode = 1;
}
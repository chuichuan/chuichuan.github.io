import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const localeFiles = ["zh-TW.json", "en.json", "ja.json"];

function loadLocale(name) {
  const path = resolve(root, "src/locales", name);
  return JSON.parse(readFileSync(path, "utf8"));
}

function kindOf(value) {
  if (Array.isArray(value)) return "array";
  if (value === null) return "null";
  return typeof value;
}

function compare(left, right, path, diffs) {
  const leftKind = kindOf(left);
  const rightKind = kindOf(right);
  if (leftKind !== rightKind) {
    diffs.push(`${path}: type ${leftKind} vs ${rightKind}`);
    return;
  }

  if (leftKind === "array") {
    if (left.length !== right.length) {
      diffs.push(
        `${path}: array length ${left.length} vs ${right.length}`,
      );
    }
    const limit = Math.min(left.length, right.length);
    for (let index = 0; index < limit; index += 1) {
      compare(left[index], right[index], `${path}[${index}]`, diffs);
    }
    return;
  }

  if (leftKind === "object") {
    const leftKeys = Object.keys(left);
    const rightKeys = Object.keys(right);
    for (const key of leftKeys) {
      if (!(key in right)) diffs.push(`${path}.${key}: missing`);
    }
    for (const key of rightKeys) {
      if (!(key in left)) diffs.push(`${path}.${key}: extra`);
    }
    for (const key of leftKeys) {
      if (key in right) {
        compare(left[key], right[key], `${path}.${key}`, diffs);
      }
    }
  }
}

const locales = Object.fromEntries(
  localeFiles.map((name) => [name, loadLocale(name)]),
);
const baselineName = localeFiles[0];
const baseline = locales[baselineName];
let failed = false;

for (const name of localeFiles.slice(1)) {
  const diffs = [];
  compare(baseline, locales[name], "$", diffs);
  if (diffs.length === 0) {
    console.log(`${baselineName} vs ${name}: OK`);
    continue;
  }
  failed = true;
  console.error(`${baselineName} vs ${name}: ${diffs.length} difference(s)`);
  for (const diff of diffs) console.error(`  - ${diff}`);
}

const expectedPatentIds = ["separation", "spectrum", "blackbox", "recursive"];
for (const name of localeFiles) {
  const ids = locales[name].patentsPage.cases.map((item) => item.id);
  const missing = expectedPatentIds.filter((id) => !ids.includes(id));
  const extra = ids.filter((id) => !expectedPatentIds.includes(id));
  if (ids.length !== expectedPatentIds.length || missing.length || extra.length) {
    failed = true;
    console.error(
      `${name} patentsPage.cases ids mismatch. expected [${expectedPatentIds.join(", ")}], got [${ids.join(", ")}]`,
    );
  }
}

if (failed) {
  process.exit(1);
}

console.log("Locale key structures match across zh-TW, en, and ja.");

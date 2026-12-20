// Reconcile the published aggregates offline. No RPC or wallet data required.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (edition, type) =>
  readFileSync(
    new URL("../reports/" + edition + "/report." + type, import.meta.url),
    "utf8",
  );
const rows = (edition) =>
  read(edition, "csv")
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(","));
const lamports = (s) => {
  assert.match(s, /^\d+\.\d{9}$/);
  return BigInt(s.replace(".", ""));
};
const edition = "2026-12";
const { table } = JSON.parse(read(edition, "json"));
const [header, ...data] = rows(edition);
assert.deepEqual(header, Object.keys(table[0]));
assert.deepEqual(
  data,
  table.map((row) => header.map((k) => String(row[k]))),
);
const [all, ...groups] = table;
assert.equal(all.n, 1000);
assert.equal(groups.length, 4);
for (const r of table) {
  assert.equal(r.percent, ((100 * r.hits) / r.n).toFixed(1));
  assert.equal(
    lamports(r.empty_SOL) + lamports(r.excess_SOL),
    lamports(r.gross_SOL),
  );
  assert.ok(
    r.n >= r.hits && r.hits >= r.above_1_SOL && r.above_1_SOL >= r.above_10_SOL,
  );
}
for (const key of [
  "n",
  "hits",
  "empty_accounts",
  "above_1_SOL",
  "above_10_SOL",
  "zero_balance_with_findings",
  "empty_SOL",
  "excess_SOL",
  "gross_SOL",
]) {
  const val = (r) =>
    typeof r[key] === "number" ? BigInt(r[key]) : lamports(r[key]);
  assert.equal(
    val(all),
    groups.reduce((acc, r) => acc + val(r), 0n),
    key,
  );
}
const zero = "2026-12-zero-sol";
const {
  sample: s,
  estimates_lamports: e,
  cumulative_thresholds: t,
} = JSON.parse(read(zero, "json"));
const expected = [["metric", "value", "unit"]];
for (const [group, unit] of [
  [s, "count"],
  [e, "lamports"],
  [t, "addresses"],
]) {
  for (const [key, value] of Object.entries(group)) {
    if (key !== "positive_percent")
      assert.ok(Number.isSafeInteger(value) && value >= 0);
    expected.push([
      key,
      String(value),
      key === "positive_percent" ? "percent" : unit,
    ]);
  }
}
assert.deepEqual(rows(zero), expected);
assert.equal(s.addresses, 10000);
assert.equal(s.positive + s.none, s.addresses);
assert.equal(
  s.positive,
  s.empty_accounts_addresses + s.excess_rent_addresses - s.both_addresses,
);
assert.equal(s.positive_percent, (100 * s.positive) / s.addresses);
assert.equal(e.gross, e.empty + e.excess);
assert.ok(e.gross >= e.top_ten && e.top_ten >= e.largest);
assert.ok(
  s.positive >= t.at_least_0_01_SOL &&
    t.at_least_0_01_SOL >= t.at_least_0_1_SOL &&
    t.at_least_0_1_SOL >= t.at_least_1_SOL,
);
console.log("Both December 2026 reports reconcile across CSV and JSON.");

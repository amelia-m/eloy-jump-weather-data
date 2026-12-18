// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// scripts/parityArchive.ts
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

// src/domain/normalize.ts
var OPEN_METEO_PRESSURE_LEVELS = [
  1e3,
  975,
  950,
  925,
  900,
  850,
  800,
  750,
  700,
  650,
  600,
  550,
  500
], OPEN_METEO_EXTRA_PRESSURE_LEVELS = [875, 825, 775, 725, 675, 625, 575], OPEN_METEO_ALL_PRESSURE_LEVELS = [
  ...OPEN_METEO_PRESSURE_LEVELS,
  ...OPEN_METEO_EXTRA_PRESSURE_LEVELS
].sort((a, b) => b - a);

// src/domain/surfaceWindSources.ts
var HOUR_MS = 36e5, STEP15_MS = 9e5;
var RULES = {
  nws: { kind: "block", stepMs: HOUR_MS },
  // Half an hour: every moment has an hour step that near, so a farther one
  // means the hour was not in the record.
  omHourly: { kind: "nearest", maxGapMs: HOUR_MS / 2 },
  om15: { kind: "nearest", maxGapMs: STEP15_MS / 2 },
  // Read as the default's hourly wind is, so the two differ by the model.
  rrfsHourly: { kind: "nearest", maxGapMs: HOUR_MS / 2 }
};

// src/domain/paritySummary.ts
function parityLineRecords(text) {
  let out2 = [];
  for (let raw of text.split(`
`)) {
    let i = raw.indexOf("@@parity ");
    if (!(i < 0))
      try {
        let obj = JSON.parse(raw.slice(i + 9));
        (obj.kind === "schulze" || obj.kind === "usairnet") && typeof obj.at == "string" && out2.push({ record: obj, line: raw.slice(i).trimEnd() });
      } catch {
      }
  }
  return out2;
}
function parseParityLines(text) {
  return parityLineRecords(text).map((x) => x.record);
}
var parityRecordKey = (r) => `${r.kind}|${r.at}`;
function unarchivedLines(fresh, archived2) {
  let kept = new Set(parseParityLines(archived2).map(parityRecordKey)), out2 = /* @__PURE__ */ new Map();
  for (let { record, line } of parityLineRecords(fresh)) {
    let key = parityRecordKey(record);
    kept.has(key) || out2.has(key) || out2.set(key, { at: record.at, line });
  }
  return byRunTime([...out2.values()]);
}
function mergeArchiveLines(existing2, added2) {
  let all = [...parityLineRecords(existing2), ...parityLineRecords(added2.join(`
`))];
  return byRunTime(all.map(({ record, line }) => ({ at: record.at, line })));
}
var byRunTime = (xs) => [...xs].sort((a, b) => a.at.localeCompare(b.at)).map((x) => x.line);

// scripts/parityArchive.ts
var args = {}, flag = "";
for (let a of process.argv.slice(2))
  a.startsWith("--") ? args[flag = a.slice(2)] = [] : flag && args[flag].push(a);
var [out] = args.out ?? [];
(!out || !args.fresh) && (console.error("usage: parityArchive.ts --fresh <logs\u2026> [--archives <archives\u2026>] --out <file.jsonl.gz>"), process.exit(2));
var read = (f) => {
  let buf = readFileSync(f);
  return (f.endsWith(".gz") ? gunzipSync(buf) : buf).toString("utf8");
}, existing = existsSync(out) ? read(out) : "", archived = [...new Set(args.archives ?? [])].filter((f) => f !== out).map(read).join(`
`) + `
` + existing, added = unarchivedLines(args.fresh.map(read).join(`
`), archived);
added.length && writeFileSync(out, gzipSync(mergeArchiveLines(existing, added).join(`
`) + `
`, { level: 9 }));
console.log(`${added.length} records added to ${out}`);

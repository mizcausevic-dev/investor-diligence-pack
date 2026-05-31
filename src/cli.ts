import { readFileSync } from "node:fs";

import { analyze } from "./analyze.js";
import type { ExecutiveBoardBriefRecord } from "./types.js";

const [, , filePath = "fixtures/investor-diligence-pack.json", format = "--format", output = "summary"] = process.argv;

if (format !== "--format") {
  console.error("expected --format <summary|json>");
  process.exit(1);
}
if (output !== "summary" && output !== "json") {
  console.error("usage: investor-diligence-pack <file> --format <summary|json>");
  process.exit(1);
}

const raw = JSON.parse(readFileSync(filePath, "utf8")) as { records?: ExecutiveBoardBriefRecord[] } | ExecutiveBoardBriefRecord[];
const records = Array.isArray(raw) ? raw : raw.records ?? [];
const report = analyze(records, { now: "2026-05-31T11:45:00Z" });

if (output === "json") {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`products: ${report.products}`);
  console.log(`averageScore: ${report.averageScore}`);
  console.log(`benchmarkGap: ${report.benchmarkGap}`);
  console.log(`immediatePriorities: ${report.immediatePriorities}`);
  console.log(`missingEvidenceProducts: ${report.missingEvidenceProducts}`);
  console.log(`annualImpactUsd: ${report.annualImpactUsd}`);
  console.log(`modeledSavingsUsd: ${report.modeledSavingsUsd}`);
  console.log(`ok: ${report.ok}`);
}

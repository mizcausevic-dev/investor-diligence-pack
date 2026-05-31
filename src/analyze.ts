import type {
  ExecutiveBoardBriefExport,
  ExecutiveBoardBriefRecord,
  ExecutiveBoardBriefReport,
  Finding
} from "./types.js";

function finding(
  record: ExecutiveBoardBriefRecord,
  code: Finding["code"],
  severity: Finding["severity"],
  message: string
): Finding {
  return {
    code,
    severity,
    message,
    domain: record.domain,
    productName: record.productName
  };
}

function evaluateRecord(record: ExecutiveBoardBriefRecord): Finding[] {
  const findings: Finding[] = [];

  if (record.currentScore <= 50) {
    findings.push(finding(record, "score-gap", "high", "Current product posture is still too weak for clean board-level confidence."));
  }

  if (record.evidenceState !== "CURRENT") {
    findings.push(
      finding(
        record,
        "missing-evidence",
        record.evidenceState === "MISSING" ? "high" : "medium",
        "The evidence chain behind this product is stale or missing, which weakens the board narrative."
      )
    );
  }

  if (record.annualImpactUsd >= 400000) {
    findings.push(finding(record, "high-burn", "medium", "Modeled annual impact is high enough that leadership should treat this as a cost and execution priority."));
  }

  if (record.boardPriority === "NOW") {
    findings.push(finding(record, "board-priority", "high", "This product belongs in the immediate board and investment sequence."));
  }

  if (record.currentScore + 15 < record.benchmarkScore) {
    findings.push(finding(record, "weak-benchmark-position", "medium", "Benchmark position shows this operating layer still trails what disciplined peers would present."));
  }

  if (record.savingsWindow === "LONG_TERM") {
    findings.push(finding(record, "slow-savings-window", "low", "Savings upside exists, but it will not convert fast enough to anchor the first board memo alone."));
  }

  return findings;
}

export function analyze(
  records: ExecutiveBoardBriefRecord[],
  options: { now?: string } = {}
): ExecutiveBoardBriefReport {
  const generatedAt = options.now ?? new Date().toISOString();
  const findingsList = records.flatMap(evaluateRecord);
  const products = records.length;
  const averageScore = Math.round(records.reduce((sum, record) => sum + record.currentScore, 0) / products);
  const averageBenchmark = Math.round(records.reduce((sum, record) => sum + record.benchmarkScore, 0) / products);
  const benchmarkGap = averageBenchmark - averageScore;
  const immediatePriorities = records.filter((record) => record.boardPriority === "NOW").length;
  const missingEvidenceProducts = records.filter((record) => record.evidenceState !== "CURRENT").length;
  const annualImpactUsd = records.reduce((sum, record) => sum + record.annualImpactUsd, 0);
  const modeledSavingsUsd = records.reduce((sum, record) => sum + record.savingsOpportunityUsd, 0);
  const highFindings = findingsList.filter((item) => item.severity === "high").length;
  const mediumFindings = findingsList.filter((item) => item.severity === "medium").length;

  const penalty = benchmarkGap + immediatePriorities * 4 + missingEvidenceProducts * 5 + highFindings * 3 + mediumFindings;
  const ok = averageScore >= 70 && missingEvidenceProducts <= 1;

  return {
    generatedAt,
    products,
    averageScore: Math.max(10, averageScore),
    benchmarkGap: Math.max(0, benchmarkGap),
    immediatePriorities,
    missingEvidenceProducts,
    annualImpactUsd,
    modeledSavingsUsd,
    findingsList,
    ok: ok && penalty < 35
  };
}

export function toExport(records: ExecutiveBoardBriefRecord[], now?: string): ExecutiveBoardBriefExport {
  return {
    generatedAt: now ?? new Date().toISOString(),
    records
  };
}

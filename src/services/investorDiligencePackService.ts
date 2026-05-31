import { analyze } from "../analyze.js";
import { sampleInvestorDiligencePack } from "../data/sampleInvestorDiligencePack.js";

const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });

export function summary() {
  const highFindings = report.findingsList.filter((item) => item.severity === "high").length;
  return {
    products: report.products,
    averageScore: report.averageScore,
    benchmarkGap: report.benchmarkGap,
    immediatePriorities: report.immediatePriorities,
    missingEvidenceProducts: report.missingEvidenceProducts,
    annualImpactUsd: report.annualImpactUsd,
    modeledSavingsUsd: report.modeledSavingsUsd,
    highFindings,
    recommendation:
      "Lead with AI governance, identity evidence, platform margin repair, and regulatory packaging first, then use the bundle to justify a cleaner investment sequence."
  };
}

export function diligenceLane() {
  return sampleInvestorDiligencePack.map((record) => ({
    productName: record.productName,
    owner: record.owner,
    score: record.currentScore,
    status: record.boardPriority === "NOW" ? "red" : record.boardPriority === "NEXT" ? "yellow" : "green",
    investorQuestion: record.decisionQuestion,
    investorNarrative: record.investorNarrative,
    nextAction: record.nextAction
  }));
}

export function riskRegister() {
  const order = { high: 0, medium: 1, low: 2, info: 3 } as const;
  return report.findingsList
    .map((finding) => ({
      ...finding,
      owner:
        finding.domain === "AI_GOVERNANCE" || finding.domain === "IDENTITY" || finding.domain === "REGULATORY"
          ? "Trust cluster"
          : finding.domain === "REVENUE" || finding.domain === "VENDOR"
            ? "Commercial cluster"
            : "Operating cluster"
    }))
    .sort((a, b) => order[a.severity] - order[b.severity] || a.code.localeCompare(b.code));
}

export function benchmarkPack() {
  return sampleInvestorDiligencePack.map((record) => ({
    productName: record.productName,
    currentScore: record.currentScore,
    benchmarkScore: record.benchmarkScore,
    benchmarkGap: Math.max(0, record.benchmarkScore - record.currentScore),
    evidenceState: record.evidenceState,
    boardPriority: record.boardPriority
  }));
}

export function investmentStory() {
  return [
    "The investable story is not one hero product. It is the sequence that tightens AI governance, identity evidence, platform margin, and regulatory packaging together.",
    "The fastest savings narrative sits in platform margin repair, vendor replacement, and revenue-system simplification.",
    "The biggest diligence discount risk sits in missing evidence, ownership drift, and weak benchmark posture across the trust cluster.",
    "The cleanest board memo is to fund the trust cluster and commercial simplification first, then show recurring benchmark improvement quarter over quarter."
  ];
}

export function verification() {
  return [
    "Synthetic sample data only - no live investor memo, board packet, or operating data is included.",
    "Scores, benchmarks, and savings windows are modeled from the sample Wave 22 bundle records in this repo.",
    "The packet is read-only and built for diligence prep, portfolio benchmarking, and executive review.",
    "Annual impact and savings figures are synthetic decision aids, not audited financial results.",
    "Every route and packet is reproducible from the included sample export."
  ];
}

export function payload() {
  return {
    generatedAt: report.generatedAt,
    summary: summary(),
    diligenceLane: diligenceLane(),
    riskRegister: riskRegister(),
    benchmarkPack: benchmarkPack(),
    investmentStory: investmentStory(),
    verification: verification(),
    sample: sampleInvestorDiligencePack
  };
}

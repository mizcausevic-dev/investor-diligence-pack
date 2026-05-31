import type { ExecutiveBoardBriefReport } from "./types.js";

export function formatSummary(report: ExecutiveBoardBriefReport) {
  return [
    `generatedAt: ${report.generatedAt}`,
    `products: ${report.products}`,
    `averageScore: ${report.averageScore}`,
    `benchmarkGap: ${report.benchmarkGap}`,
    `immediatePriorities: ${report.immediatePriorities}`,
    `missingEvidenceProducts: ${report.missingEvidenceProducts}`,
    `annualImpactUsd: ${report.annualImpactUsd}`,
    `modeledSavingsUsd: ${report.modeledSavingsUsd}`
  ].join("\n");
}

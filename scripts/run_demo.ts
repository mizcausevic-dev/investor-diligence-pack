import { summary } from "../src/services/investorDiligencePackService.js";

const result = summary();

console.log(`generatedAt: 2026-05-31T11:45:00Z`);
console.log(`products: ${result.products}`);
console.log(`averageScore: ${result.averageScore}`);
console.log(`benchmarkGap: ${result.benchmarkGap}`);
console.log(`immediatePriorities: ${result.immediatePriorities}`);
console.log(`missingEvidenceProducts: ${result.missingEvidenceProducts}`);
console.log(`annualImpactUsd: ${result.annualImpactUsd}`);
console.log(`modeledSavingsUsd: ${result.modeledSavingsUsd}`);
console.log(`highFindings: ${result.highFindings}`);

export type IntelligenceDomain =
  | "AI_GOVERNANCE"
  | "PLATFORM"
  | "IDENTITY"
  | "REVENUE"
  | "REGULATORY"
  | "VENDOR"
  | "OPERATING_MODEL";

export type EvidenceState = "CURRENT" | "STALE" | "MISSING";
export type SavingsWindow = "IMMEDIATE" | "NEAR_TERM" | "LONG_TERM";

export interface ExecutiveBoardBriefRecord {
  id: string;
  productName: string;
  domain: IntelligenceDomain;
  owner: string;
  decisionQuestion: string;
  currentScore: number;
  benchmarkScore: number;
  annualImpactUsd: number;
  savingsOpportunityUsd: number;
  investmentNeedUsd: number;
  boardPriority: "NOW" | "NEXT" | "WATCH";
  evidenceState: EvidenceState;
  savingsWindow: SavingsWindow;
  investorNarrative: string;
  nextAction: string;
}

export interface ExecutiveBoardBriefExport {
  generatedAt: string;
  records: ExecutiveBoardBriefRecord[];
}

export type FindingCode =
  | "score-gap"
  | "missing-evidence"
  | "high-burn"
  | "board-priority"
  | "weak-benchmark-position"
  | "slow-savings-window";

export interface Finding {
  code: FindingCode;
  severity: "high" | "medium" | "low" | "info";
  message: string;
  domain: IntelligenceDomain;
  productName: string;
}

export interface ExecutiveBoardBriefReport {
  generatedAt: string;
  products: number;
  averageScore: number;
  benchmarkGap: number;
  immediatePriorities: number;
  missingEvidenceProducts: number;
  annualImpactUsd: number;
  modeledSavingsUsd: number;
  findingsList: Finding[];
  ok: boolean;
}

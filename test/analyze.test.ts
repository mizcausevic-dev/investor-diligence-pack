import { describe, expect, it } from "vitest";

import { analyze } from "../src/analyze.js";
import { sampleInvestorDiligencePack } from "../src/data/sampleInvestorDiligencePack.js";

describe("analyze investor diligence pack", () => {
  it("calculates the rollup totals", () => {
    const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });
    expect(report.products).toBe(7);
    expect(report.annualImpactUsd).toBe(2975000);
  });

  it("marks priorities and evidence gaps", () => {
    const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });
    expect(report.immediatePriorities).toBe(4);
    expect(report.missingEvidenceProducts).toBe(4);
  });

  it("produces high-severity findings for score gaps and board-priority items", () => {
    const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });
    const codes = report.findingsList.map((finding) => finding.code);
    expect(codes).toContain("score-gap");
    expect(codes).toContain("board-priority");
  });

  it("keeps the average score bounded", () => {
    const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });
    expect(report.averageScore).toBeGreaterThan(0);
    expect(report.averageScore).toBeLessThanOrEqual(100);
  });

  it("flags the posture as not okay with this sample", () => {
    const report = analyze(sampleInvestorDiligencePack, { now: "2026-05-31T11:45:00Z" });
    expect(report.ok).toBe(false);
  });
});

import { describe, expect, it } from "vitest";

import { benchmarkPack, diligenceLane, investmentStory, riskRegister, summary } from "./investorDiligencePackService.js";

describe("investor diligence pack service", () => {
  it("returns a summary with score and savings fields", () => {
    const result = summary();
    expect(result.products).toBe(7);
    expect(result.averageScore).toBeGreaterThan(0);
    expect(result.modeledSavingsUsd).toBeGreaterThan(0);
  });

  it("returns all bundled products in the diligence lane", () => {
    const products = diligenceLane();
    expect(products).toHaveLength(7);
    expect(products.some((item) => item.status === "red")).toBe(true);
  });

  it("sorts high-severity register findings first", () => {
    const risks = riskRegister();
    expect(risks[0]?.severity).toBe("high");
  });

  it("returns benchmark packet entries", () => {
    const packets = benchmarkPack();
    expect(packets.length).toBe(7);
    expect(packets[0]).toHaveProperty("benchmarkGap");
  });

  it("returns concise investor story lines", () => {
    const memo = investmentStory();
    expect(memo).toHaveLength(4);
  });
});

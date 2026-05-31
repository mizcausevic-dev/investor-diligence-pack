import { describe, expect, it } from "vitest";

import {
  renderBenchmarkPack,
  renderDiligenceLane,
  renderDocs,
  renderInvestmentStory,
  renderOverview,
  renderRiskRegister,
  renderVerification
} from "./render.js";

describe("investor diligence pack renderers", () => {
  it("renders the overview hero", () => {
    expect(renderOverview()).toContain("Investor Diligence Pack");
    expect(renderOverview()).toContain("average score");
  });

  it("renders each detail page", () => {
    expect(renderDiligenceLane()).toContain("Diligence Lane");
    expect(renderRiskRegister()).toContain("Risk Register");
    expect(renderBenchmarkPack()).toContain("Benchmark Pack");
    expect(renderInvestmentStory()).toContain("Investment Story");
    expect(renderVerification()).toContain("Verification");
    expect(renderDocs()).toContain("Public control surface");
  });

  it("keeps the standard footer trio", () => {
    expect(renderDocs()).toContain("github.com/mizcausevic-dev");
    expect(renderDocs()).toContain("linkedin.com/in/mirzacausevic");
    expect(renderDocs()).toContain("kineticgain.com");
  });
});

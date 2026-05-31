import express from "express";

import {
  benchmarkPack,
  diligenceLane,
  investmentStory,
  payload,
  riskRegister,
  summary,
  verification
} from "./services/investorDiligencePackService.js";
import {
  renderBenchmarkPack,
  renderDiligenceLane,
  renderDocs,
  renderInvestmentStory,
  renderOverview,
  renderRiskRegister,
  renderVerification
} from "./services/render.js";

export function createApp() {
  const app = express();

  app.get("/", (_req, res) => res.type("html").send(renderOverview()));
  app.get("/diligence-lane", (_req, res) => res.type("html").send(renderDiligenceLane()));
  app.get("/risk-register", (_req, res) => res.type("html").send(renderRiskRegister()));
  app.get("/benchmark-pack", (_req, res) => res.type("html").send(renderBenchmarkPack()));
  app.get("/investment-story", (_req, res) => res.type("html").send(renderInvestmentStory()));
  app.get("/verification", (_req, res) => res.type("html").send(renderVerification()));
  app.get("/docs", (_req, res) => res.type("html").send(renderDocs()));

  app.get("/api/dashboard/summary", (_req, res) => res.json(summary()));
  app.get("/api/diligence-lane", (_req, res) => res.json(diligenceLane()));
  app.get("/api/risk-register", (_req, res) => res.json(riskRegister()));
  app.get("/api/benchmark-pack", (_req, res) => res.json(benchmarkPack()));
  app.get("/api/investment-story", (_req, res) => res.json(investmentStory()));
  app.get("/api/verification", (_req, res) => res.json(verification()));
  app.get("/api/sample", (_req, res) => res.json(payload()));

  return app;
}

const app = createApp();
export default app;

if (process.env.NODE_ENV !== "test") {
  const port = Number(process.env.PORT || 5590);
  app.listen(port, () => {
    console.log(`investor-diligence-pack listening on http://127.0.0.1:${port}`);
  });
}

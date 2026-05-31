import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import {
  benchmarkPack,
  diligenceLane,
  investmentStory,
  payload,
  riskRegister,
  summary,
  verification
} from "../src/services/investorDiligencePackService.js";
import {
  renderBenchmarkPack,
  renderDiligenceLane,
  renderDocs,
  renderInvestmentStory,
  renderOverview,
  renderRiskRegister,
  renderVerification
} from "../src/services/render.js";

const siteDir = path.resolve("site");

function write(relativePath: string, contents: string) {
  const fullPath = path.join(siteDir, relativePath);
  mkdirSync(path.dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, contents);
}

mkdirSync(siteDir, { recursive: true });

const files: Record<string, string> = {
  "index.html": renderOverview(),
  [path.join("diligence-lane", "index.html")]: renderDiligenceLane(),
  [path.join("risk-register", "index.html")]: renderRiskRegister(),
  [path.join("benchmark-pack", "index.html")]: renderBenchmarkPack(),
  [path.join("investment-story", "index.html")]: renderInvestmentStory(),
  [path.join("verification", "index.html")]: renderVerification(),
  [path.join("docs", "index.html")]: renderDocs(),
  "robots.txt": "User-agent: *\nAllow: /\nSitemap: https://diligence.kineticgain.com/sitemap.xml\n",
  "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://diligence.kineticgain.com/</loc></url>
  <url><loc>https://diligence.kineticgain.com/diligence-lane/</loc></url>
  <url><loc>https://diligence.kineticgain.com/risk-register/</loc></url>
  <url><loc>https://diligence.kineticgain.com/benchmark-pack/</loc></url>
  <url><loc>https://diligence.kineticgain.com/investment-story/</loc></url>
  <url><loc>https://diligence.kineticgain.com/verification/</loc></url>
  <url><loc>https://diligence.kineticgain.com/docs/</loc></url>
</urlset>`,
  [path.join("api", "dashboard-summary.json")]: JSON.stringify(summary(), null, 2),
  [path.join("api", "diligence-lane.json")]: JSON.stringify(diligenceLane(), null, 2),
  [path.join("api", "risk-register.json")]: JSON.stringify(riskRegister(), null, 2),
  [path.join("api", "benchmark-pack.json")]: JSON.stringify(benchmarkPack(), null, 2),
  [path.join("api", "investment-story.json")]: JSON.stringify(investmentStory(), null, 2),
  [path.join("api", "verification.json")]: JSON.stringify(verification(), null, 2),
  [path.join("api", "sample.json")]: JSON.stringify(payload(), null, 2)
};

for (const [relativePath, contents] of Object.entries(files)) {
  write(relativePath, contents);
}

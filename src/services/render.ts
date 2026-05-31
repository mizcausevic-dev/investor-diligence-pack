// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  benchmarkPack,
  diligenceLane,
  investmentStory,
  payload,
  riskRegister,
  summary,
  verification
} from "./investorDiligencePackService.js";

function layout(title: string, active: string, body: string) {
  const nav = [
    { href: "/", label: "Overview" },
    { href: "/diligence-lane", label: "Diligence Lane" },
    { href: "/risk-register", label: "Risk Register" },
    { href: "/benchmark-pack", label: "Benchmark Pack" },
    { href: "/investment-story", label: "Investment Story" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ];

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      :root{
        --bg:#070a0f; --panel:#0b1220; --line:rgba(120,255,170,.18); --line2:rgba(120,255,170,.10);
        --text:#e9f3ff; --muted:rgba(233,243,255,.72); --muted2:rgba(233,243,255,.55);
        --good:#37ff8b; --cyan:#19c7ff; --warn:#ffcc66; --bad:#ff5c7a;
        --shadow:0 18px 60px rgba(0,0,0,.55);
        --mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        --sans:ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
      }
      *{box-sizing:border-box} html,body{height:100%}
      body{margin:0;font-family:var(--sans);color:var(--text);background:
        radial-gradient(1200px 600px at 20% -10%, rgba(55,255,139,.18), transparent 60%),
        radial-gradient(900px 520px at 90% 0%, rgba(25,199,255,.16), transparent 55%),
        radial-gradient(1000px 600px at 50% 110%, rgba(55,255,139,.10), transparent 60%),
        linear-gradient(180deg, #05070c 0%, #070a0f 35%, #05070c 100%);}
      .wrap{max-width:1280px; margin:0 auto; padding:24px 22px 80px}
      .topbar{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;border-bottom:1px solid var(--line2);padding-bottom:14px;margin-bottom:22px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;color:var(--muted);text-transform:uppercase;}
      .topbar .left{color:var(--good)} .topbar .right{text-align:right}.topbar .right div{margin-bottom:4px}
      .herorow{display:grid;grid-template-columns:1.5fr .9fr;gap:18px}
      @media (max-width:1000px){.herorow{grid-template-columns:1fr}}
      .hero,.corr,.bluf{background:linear-gradient(180deg, rgba(11,18,32,.95), rgba(8,14,26,.92)); border:1px solid var(--line); box-shadow:var(--shadow)}
      .hero{border-radius:22px;padding:28px 28px 24px;border-top:2px solid var(--cyan)}
      .hero h1{font-size:56px;line-height:.98;margin:0 0 16px;font-weight:800;letter-spacing:-.5px}
      @media (max-width:700px){.hero h1{font-size:40px}}
      .hero p{color:var(--muted);font-size:15px;line-height:1.55;max-width:680px;margin:0 0 18px}
      .chiprow,.navrow,.footer-links{display:flex;flex-wrap:wrap;gap:8px}
      .meta-chip,.navchip{font-family:var(--mono);font-size:11px;color:var(--muted);padding:8px 12px;border-radius:999px;border:1px solid var(--line);background:rgba(6,10,18,.4);text-decoration:none}
      .navchip.active{color:#071017;background:linear-gradient(135deg,var(--good),var(--cyan));font-weight:700}
      .side{display:flex;flex-direction:column;gap:14px}
      .corr,.bluf{border-radius:14px;padding:16px 18px}
      .corr{border-left:4px solid var(--good)} .bluf{border-left:4px solid var(--warn)}
      .corr .lbl,.bluf .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.18em;text-transform:uppercase}
      .corr .lbl{color:var(--good)} .bluf .lbl{color:var(--warn)}
      .corr p,.bluf p,.ttbl td,.ttbl th{color:var(--muted);line-height:1.55}
      .section{margin-top:34px}
      .sh{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding-bottom:10px;border-bottom:1px solid var(--line2);margin-bottom:14px}
      .sh h2{margin:0;font-size:24px} .sh .note{font-family:var(--mono);font-size:11px;color:var(--muted2);letter-spacing:.16em;text-transform:uppercase}
      .kpis{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
      @media (max-width:1100px){.kpis{grid-template-columns:repeat(3,1fr)}} @media (max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}
      .kpi{border:1px solid var(--line);border-radius:14px;padding:14px;background:linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65))}
      .kpi .v{font-family:var(--mono);font-size:26px;font-weight:600;color:var(--cyan)}
      .kpi .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:6px}
      .kpi .h{font-size:12px;color:var(--muted);margin-top:8px}
      .stack,.board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
      @media (max-width:1000px){.stack,.board{grid-template-columns:1fr}}
      .src,.pcard{border-radius:16px;padding:18px 20px;border:1px solid var(--line);background:linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65))}
      .src .src-name{font-family:var(--mono);font-size:11px;color:var(--good);letter-spacing:.18em;text-transform:uppercase}
      .src .src-tit{margin:8px 0 6px;font-size:18px;font-weight:600}
      .ttbl{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line);border-radius:14px;overflow:hidden}
      .ttbl th,.ttbl td{padding:13px 14px;text-align:left;font-size:13.5px;vertical-align:top}
      .ttbl thead th{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted2);border-bottom:1px solid var(--line);background:rgba(11,18,32,.5)}
      .st{font-family:var(--mono);font-size:10px;padding:4px 9px;border-radius:6px;letter-spacing:.1em;text-transform:uppercase;border:1px solid currentColor;display:inline-block}
      .red{color:var(--bad)} .yellow{color:var(--warn)} .green{color:var(--good)} .info{color:var(--cyan)}
      .pcard .ptop{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
      .pcard .pnum{font-family:var(--mono);font-size:22px;font-weight:600;color:var(--good)}
      .pcard .ppri{font-family:var(--mono);font-size:10px;padding:5px 10px;border-radius:999px;border:1px solid var(--line);color:var(--good)}
      .pcard h3{margin:6px 0 8px;font-size:19px}
      .pcard .pdesc{font-size:13.5px;color:var(--muted);margin:0 0 14px}
      .pcard ul.check{list-style:none;padding:0;margin:0 0 14px}
      .pcard ul.check li{padding:6px 0;font-size:13.5px;color:var(--muted)}
      .footer{margin-top:30px;padding-top:14px;border-top:1px dashed var(--line2);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-family:var(--mono);font-size:11px;color:var(--muted2)}
      a{color:inherit}
      code{font-family:var(--mono);font-size:12px;color:var(--cyan);background:rgba(25,199,255,.08);padding:1px 6px;border-radius:5px;border:1px solid rgba(25,199,255,.18)}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="topbar">
        <div class="left">Kinetic Gain · Investor Diligence Pack</div>
        <div class="right">
          <div>premium diligence layer · synthetic sample data only</div>
          <div>risk register · benchmark packet · investment story</div>
        </div>
      </div>
      <div class="herorow">
        <section class="hero">
          <div class="chiprow">
            <span class="meta-chip">Premium diligence bundle</span>
            <span class="meta-chip">Investor and board packet layer</span>
            <span class="meta-chip">Synthetic sample data only</span>
          </div>
          <h1>One investor-ready packet that turns Wave 22 risk, savings, benchmark, and investment signals into a single diligence story.</h1>
          <p>This surface packages the underlying Kinetic Gain scorecards into one premium packet: where exposure still sits, how the company compares against cleaner peers, where savings can convert fastest, and what investment story can credibly be told to investors and board members.</p>
          <div class="navrow">
            ${nav.map((link) => `<a class="navchip${active === link.href ? " active" : ""}" href="${link.href}">${link.label}</a>`).join("")}
          </div>
        </section>
        <aside class="side">
          <div class="bluf">
            <div class="lbl">Commercial Front Door</div>
            <p><strong>Investor-readable intelligence for CEOs, CFOs, CTOs, COOs, investors, and diligence teams.</strong><br />One surface for exposure, benchmark, savings, and investment sequence.</p>
          </div>
          <div class="corr">
            <div class="lbl">Proof Layer</div>
            <p><strong>Offline analyzer plus diligence control surface.</strong><br />This repo reads synthetic bundle records derived from the Kinetic Gain Executive Intelligence core and packages them into a diligence lane, risk register, benchmark packet, and investor story.</p>
          </div>
          <div class="corr">
            <div class="lbl">Why it matters</div>
            <p>Leaders searching for <strong>investor diligence software, technical diligence pack, portfolio benchmarking, risk register, investment story, and executive intelligence</strong> should see a real product, not disconnected scorecards.</p>
          </div>
        </aside>
      </div>
      ${body}
      <div class="footer">
        <div>investor-diligence-pack · synthetic sample data only</div>
        <div class="footer-links">
          <a class="meta-chip" href="https://github.com/mizcausevic-dev/">GitHub</a>
          <a class="meta-chip" href="https://www.linkedin.com/in/mirzacausevic/">LinkedIn</a>
          <a class="meta-chip" href="https://kineticgain.com/">Kinetic Gain</a>
        </div>
      </div>
    </div>
  </body>
</html>`;
}

function severityClass(value: string) {
  if (value === "high" || value === "red") return "red";
  if (value === "medium" || value === "yellow") return "yellow";
  if (value === "green" || value === "low") return "green";
  return "info";
}

export function renderOverview() {
  const metrics = summary();
  return layout(
    "Investor Diligence Pack",
    "/",
    `<section class="section">
        <div class="sh"><h2>Diligence Snapshot</h2><div class="note">score · gap · savings · priorities</div></div>
        <div class="kpis">
          <div class="kpi"><div class="v">${metrics.averageScore}</div><div class="lbl">average score</div><div class="h">Bundle-wide posture score across the Wave 22 executive intelligence products.</div></div>
          <div class="kpi"><div class="v">${metrics.products}</div><div class="lbl">products</div><div class="h">Scorecards and evidence layers rolled into this diligence packet.</div></div>
          <div class="kpi"><div class="v">${metrics.benchmarkGap}</div><div class="lbl">benchmark gap</div><div class="h">How far the bundle still trails a cleaner peer benchmark.</div></div>
          <div class="kpi"><div class="v">${metrics.immediatePriorities}</div><div class="lbl">now priorities</div><div class="h">Products that belong in the first investment and diligence sequence.</div></div>
          <div class="kpi"><div class="v">${metrics.missingEvidenceProducts}</div><div class="lbl">stale / missing</div><div class="h">Products still running on stale or missing evidence chains.</div></div>
          <div class="kpi"><div class="v">$${Math.round(metrics.modeledSavingsUsd / 1000)}k</div><div class="lbl">modeled savings</div><div class="h">Synthetic savings upside the diligence packet can sequence against real investment asks.</div></div>
        </div>
      </section>
      <section class="section">
        <div class="sh"><h2>What this packet resolves</h2><div class="note">exposure · benchmark · savings · story</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">where exposure sits</div><div class="src-tit">Trust and operating-model gaps still lead</div><p>${metrics.recommendation}</p></div>
          <div class="src"><div class="src-name">where benchmark pressure sits</div><div class="src-tit">Peers look cleaner where evidence and ownership are unified</div><p>The weakest benchmark position still sits in AI governance, identity evidence, and regulatory packaging.</p></div>
          <div class="src"><div class="src-name">investor narrative</div><div class="src-tit">One diligence story beats eight disconnected demos</div><p>This product exists to turn the individual scorecards into one risk register, one benchmark packet, and one investment story.</p></div>
        </div>
      </section>`
  );
}

export function renderDiligenceLane() {
  return layout(
    "Investor Diligence Pack — Diligence Lane",
    "/diligence-lane",
    `<section class="section">
        <div class="sh"><h2>Diligence Lane</h2><div class="note">owner · score · investor question</div></div>
        <table class="ttbl">
          <thead><tr><th>Product</th><th>Owner</th><th>Status</th><th>Score</th><th>Investor question</th><th>Next action</th></tr></thead>
          <tbody>
            ${diligenceLane().map((lane) => `<tr><td><b>${lane.productName}</b><br />${lane.investorNarrative}</td><td>${lane.owner}</td><td><span class="st ${severityClass(lane.status)}">${lane.status}</span></td><td>${lane.score}</td><td>${lane.investorQuestion}</td><td>${lane.nextAction}</td></tr>`).join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderRiskRegister() {
  return layout(
    "Investor Diligence Pack — Risk Register",
    "/risk-register",
    `<section class="section">
        <div class="sh"><h2>Risk Register</h2><div class="note">severity · owner cluster · product</div></div>
        <table class="ttbl">
          <thead><tr><th>Risk</th><th>Owner cluster</th><th>Product</th><th>Message</th></tr></thead>
          <tbody>
            ${riskRegister().map((finding) => `<tr><td><span class="st ${severityClass(finding.severity)}">${finding.severity}</span><br /><b>${finding.code}</b></td><td>${finding.owner}</td><td>${finding.productName}</td><td>${finding.message}</td></tr>`).join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderBenchmarkPack() {
  return layout(
    "Investor Diligence Pack — Benchmark Pack",
    "/benchmark-pack",
    `<section class="section">
        <div class="sh"><h2>Benchmark Pack</h2><div class="note">score · peer gap · evidence</div></div>
        <div class="board">
          ${benchmarkPack().map((packet) => `<article class="pcard">
            <div class="ptop"><div class="pnum">${packet.currentScore}</div><div class="ppri">${packet.boardPriority}</div></div>
            <h3>${packet.productName}</h3>
            <p class="pdesc">Current score versus peer benchmark, plus the evidence posture supporting the diligence read.</p>
            <ul class="check">
              <li>Benchmark score: ${packet.benchmarkScore}</li>
              <li>Benchmark gap: ${packet.benchmarkGap} points</li>
              <li>Evidence state: ${packet.evidenceState}</li>
            </ul>
          </article>`).join("")}
        </div>
      </section>`
  );
}

export function renderInvestmentStory() {
  return layout(
    "Investor Diligence Pack — Investment Story",
    "/investment-story",
    `<section class="section">
        <div class="sh"><h2>Investment Story</h2><div class="note">memo language</div></div>
        <div class="stack">
          ${investmentStory().map((item, index) => `<div class="src"><div class="src-name">story ${index + 1}</div><div class="src-tit">${item}</div><p>Use this language when the packet needs a cleaner investor or board narrative without dropping into disconnected technical detail.</p></div>`).join("")}
        </div>
      </section>`
  );
}

export function renderVerification() {
  return layout(
    "Investor Diligence Pack — Verification",
    "/verification",
    `<section class="section">
        <div class="sh"><h2>Verification</h2><div class="note">diligence-safe claims only</div></div>
        <div class="stack">
          ${verification().map((item, index) => `<div class="src"><div class="src-name">verification ${index + 1}</div><div class="src-tit">${item}</div><p>This bundle stays bounded to synthetic sample data, modeled executive scoring, and reproducible summary outputs.</p></div>`).join("")}
        </div>
      </section>`
  );
}

export function renderDocs() {
  return layout(
    "Investor Diligence Pack — Docs",
    "/docs",
    `<section class="section">
        <div class="sh"><h2>Docs</h2><div class="note">routes · cli · api</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">routes</div><div class="src-tit">Public control surface</div><p><code>/</code>, <code>/diligence-lane</code>, <code>/risk-register</code>, <code>/benchmark-pack</code>, <code>/investment-story</code>, <code>/verification</code>, <code>/docs</code></p></div>
          <div class="src"><div class="src-name">api</div><div class="src-tit">Structured payloads</div><p><code>/api/dashboard/summary</code>, <code>/api/diligence-lane</code>, <code>/api/risk-register</code>, <code>/api/benchmark-pack</code>, <code>/api/investment-story</code>, <code>/api/verification</code>, <code>/api/sample</code></p></div>
          <div class="src"><div class="src-name">cli</div><div class="src-tit">Offline diligence generation</div><p><code>npx investor-diligence-pack fixtures/investor-diligence-pack-clean.json --format summary</code> renders the same posture the dashboard exposes.</p></div>
        </div>
      </section>`
  );
}

export function renderSample() {
  return JSON.stringify(payload(), null, 2);
}

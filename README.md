> ## ⚠️ Archived 2026-05-31 — superseded
>
> This repo is archived. The shape it set out to solve was already covered (and shipped) on the apex tool surface:
>
> **→ [https://kineticgain.com/trust/evidence-locker/](https://kineticgain.com/trust/evidence-locker/)** — Evidence Locker Template + KGE Procurement Packet (kinetic-gain-embedded/docs/sales/PROCUREMENT-PACKET.md)
>
> The apex surface is browser-only, no login, no telemetry, vanilla JS, aligned in vocabulary with NIST AI RMF / EU AI Act / ISO 42001 / SOC 2 / ISO 27018 / GDPR (never "compliant"/"certified" without external attestation).
>
> No migration needed — this repo never had production users; it was Codex-shipped scaffolding that landed in parallel with (and unaware of) the apex executive-tools layer.

---

# Investor Diligence Pack

Premium diligence bundle that rolls Kinetic Gain executive intelligence products into one risk register, benchmark packet, investment narrative, and investor-ready memo.

- Live: `https://diligence.kineticgain.com/`
- Routes: `/`, `/diligence-lane/`, `/risk-register/`, `/benchmark-pack/`, `/investment-story/`, `/verification/`, `/docs/`
- APIs: `/api/dashboard/summary`, `/api/diligence-lane`, `/api/risk-register`, `/api/benchmark-pack`, `/api/investment-story`, `/api/verification`, `/api/sample`

## Why it exists

Leadership and diligence teams do not need eight separate product tours when the deal room opens. They need one packet that answers:

- where the biggest exposure still sits
- how the company compares against a cleaner benchmark
- where savings can show up fastest
- what investment and operating story is credible to the board or investors

This repo packages the Wave 22 products into one investor-facing control surface.

## Local run

```powershell
cd investor-diligence-pack
npm install
npm run verify
npm run prerender
npm run render:assets
node dist/app.js
```

Then open:

- `http://127.0.0.1:5590/`

## CLI

```powershell
npx investor-diligence-pack fixtures/investor-diligence-pack.json --format summary
npx investor-diligence-pack fixtures/investor-diligence-pack-clean.json --format json
```

## README proof assets

- `screenshots/01-overview-proof.png`
- `screenshots/02-diligence-lane-proof.png`
- `screenshots/03-risk-register-proof.png`
- `screenshots/04-benchmark-pack-proof.png`

## Safety

- synthetic sample data only
- read-only diligence surface
- no live board packets or investor materials
- no production operating data
# Architecture

Investor Diligence Pack is a static-friendly TypeScript executive-intelligence bundle surface.

## Inputs

1. `src/data/sampleInvestorDiligencePack.ts`
   - synthetic Wave 22 bundle records

## Core pipeline

1. `src/analyze.ts`
   - computes bundle score, benchmark gap, savings posture, and findings
2. `src/services/investorDiligencePackService.ts`
   - shapes the diligence lane, risk register, benchmark pack, and investment story
3. `src/services/render.ts`
   - renders the public control surface and static pages

## Outputs

- dashboard routes
- JSON packet exports
- prerendered static site in `site/`
- README proof assets in `screenshots/`

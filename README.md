# Negotiation Lab

Independent fictional negotiation training game inspired by tactical empathy and disciplined bargaining. Not affiliated with Chris Voss or the Black Swan Group. Scores are heuristic training feedback.

## Run locally
Open index.html in a modern browser or use a static server. No dependencies, API keys, subscriptions or external inference calls. Progress is saved in the current browser.

## v0.19 — feature branch
- 50 authored buyer missions, five personalities, 12 technique drills, replay, career progression and custom rehearsals.
- Adaptive recommendations, structured preparation worksheet and bargaining trainer.
- Optional browser read-aloud and microphone dictation with manual review before sending; keyboard dictation fallback. Browser providers may process speech externally. Use voice while stationary; avoid confidential material.
- 9,999 reproducible seeds per standard case (499,950 case/seed combinations, not unique authored stories or necessarily unique parameter sets).
- Context-aware deterministic dialogue; no new authority or secret disclosure from fallback.
- Eight guided nonfinancial conflict scenarios.
- Six original seller missions, independent buyer approval limits and conditional packages.
- Four guided multi-party committee cases with three independently constrained stakeholders; agreement requires unanimous votes and verified requirements.
- Three resumable tournaments, three existing cases each, assigned opponent personalities and separate best scores.
- Four simulated email threads using existing cases; separate six-criterion writing review and negotiation scoring. No real email sent.
- 30/60/90-day guided follow-through after buyer agreements, with separate outcome score. Fictional model, not a prediction.
- Four persistent rivals cycling through existing cases. Last eight completed encounter summaries per rival, recent habits affect initial rapport and dialogue, reset available. Active encounters are stored locally including the active transcript; completed memory excludes transcripts.
- Three resumable executive campaigns, each with three existing cases and binding combined budget, reserve for future fallback costs, carry-forward savings and modeled implementation risk. Financial figures are game parameters, not forecasts.
- Manual export/import of standard buyer scores and mastered drills, excluding transcripts and private preparation notes. Additional modes' scores and memories are local-only. Seller, committee, email and follow-through sessions are in-memory during play; tournaments, rivals and executive campaigns have resumable in-progress storage.

## Car Buying Lab
- Research a vehicle category or specific year, make, model and trim with vehicle-specific source links, optional direct NHTSA public-data requests, and a sourced vehicle shortlist.
- Record itemized comparable dealer quotes, including actual entered taxes, fees, add-ons and eligible rebates. Quotes are tied to the selected configuration. Verification is performed by the user; the app does not scrape live listings or independently certify prices.
- Set personal opening, target and maximum out-the-door prices; generate and copy a negotiation plan, identify the lowest entered comparable written quote, and calculate fixed-rate loan estimates with trade allowance and payoff separated.
- Nine guided dealer tactics and full free-text fictional practice with recurring tactic-specific responses. Practice incentives and approval limits are invented, not predictions about dealers. All calculations and practice run without paid APIs. Direct government lookups have fallback source links; browser-network access has not yet been verified.
- Research workspace, quotes and tactic progress are stored locally on this device; not included in standard progress export. No automatic dealership contact or purchase.

## Dealer competition, research & purchase desk (v0.17–v0.19)
- Price planning from user-confirmed written offers: distinct dealers, same selected vehicle configuration, 14-day recency window, median and spread, pickup-cost allowance and optional opening/target suggestion. Not independent market valuation; reconfirm expiry and eligibility.
- Dealer outreach drafts for initial quote, counteroffer, genuine competitor quote and final confirmation; never sends messages. Recipient dealer's own quote is excluded from match requests.
- New/used gasoline or conventional-hybrid ownership cost comparison using entered purchase, resale, fuel, insurance, repairs, registration and interest assumptions; not automatic depreciation forecasts.
- Arithmetic purchase contract reconciliation against agreed OTD and disclosed financing, plus purchase-day quick reference; not legal advice.
- Three-dealer fictional competition with distinct tactics, independent constraints, 36-turn shared budget, verified written offers required for competition/acceptance, resumable local state. No real dealer communications.
- EPA configuration lookup via documented free FuelEconomy.gov endpoints with direct-source fallback, separate MPG/MPGe handling and shortlist import for conventional MPG records; filters entered candidates by listed price, MPG and mileage without treating unknowns as matches. Live browser endpoint requests not verified; no automated local inventory aggregation.

## Testing
With Node 20+ and no dependencies:
- `node test/standalone.mjs` — 531 logic assertions.
- `node test/advanced.mjs` — 281 logic assertions.
- `node test/follow-through.mjs` — 1,450 logic assertions.
- `node test/campaigns.mjs` — 300 logic assertions.
- `node test/car-lab.mjs` — 126 logic assertions.
- `node test/dealer-desk.mjs` — 18 logic assertions.
- `node test/dealer-arena.mjs` — 19 logic assertions.
- `node test/vehicle-research.mjs` — 13 logic assertions.
- `node test/ui-mock.mjs` — 38 simulated DOM assertions.

2,738 logic assertions and 38 mock-DOM assertions passed against the standalone code, plus syntax validation. The coding environment uses JSON cloning for JSON-only game states. The full modular v0.3 archive is not yet migrated. Actual browser, microphone and live deployment testing remain outstanding. A mock DOM is not a real browser.

## Deployment / cost boundary
v0.3 was uploaded to Cloudflare Workers and its public URL enabled. This branch is not merged or deployed. No paid APIs, subscriptions, or cloud inference bindings are connected. Hidden case data is included in the standalone client, so it is hidden during normal play, not secured against source inspection. Future AI and account sync require verified free-tier eligibility and enforced cost limits with deterministic fallback. No secrets in this public repository.

## Next
Actual browser validation; expand authored case library to 100; free-tier AI with cost protection; nonfinancial free-text mode; richer multi-party conversation; authenticated synchronization; safe stationary voice practice.

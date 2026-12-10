# Negotiation Lab

Independent fictional negotiation training game inspired by tactical empathy and disciplined bargaining. Not affiliated with Chris Voss or the Black Swan Group. Scores are heuristic training feedback.

## Run locally
Open index.html in a modern browser or use a static server. No dependencies, API keys, subscriptions or external inference calls. Progress is saved in the current browser.

## v0.14 — feature branch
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

## Testing
With Node 20+ and no dependencies:
- `node test/standalone.mjs` — 531 logic assertions.
- `node test/advanced.mjs` — 281 logic assertions.
- `node test/follow-through.mjs` — 1,450 logic assertions.
- `node test/campaigns.mjs` — 300 logic assertions.
- `node test/ui-mock.mjs` — 22 simulated DOM assertions.

2,562 logic assertions and 22 mock-DOM assertions passed against the standalone code, plus syntax validation. The coding environment uses JSON cloning for JSON-only game states. The full modular v0.3 archive is not yet migrated. Actual browser, microphone and live deployment testing remain outstanding. A mock DOM is not a real browser.

## Deployment / cost boundary
v0.3 was uploaded to Cloudflare Workers and its public URL enabled. This branch is not merged or deployed. No paid APIs, subscriptions, or cloud inference bindings are connected. Hidden case data is included in the standalone client, so it is hidden during normal play, not secured against source inspection. Future AI and account sync require verified free-tier eligibility and enforced cost limits with deterministic fallback. No secrets in this public repository.

## Next
Actual browser validation; expand authored case library to 100; free-tier AI with cost protection; nonfinancial free-text mode; richer multi-party conversation; authenticated synchronization; safe stationary voice practice.

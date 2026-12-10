# Negotiation Lab

Independent fictional negotiation training game inspired by tactical empathy and disciplined bargaining. Not affiliated with Chris Voss or the Black Swan Group. Scores are heuristic training feedback.

## Run locally
Open index.html in a modern browser or use a static server. No dependencies, API keys, subscriptions or external inference calls. Progress is saved in the current browser.

## v0.11 — feature branch
- 30 authored buyer missions, five personalities, 12 technique drills, replay, career progression, custom rehearsals.
- Adaptive recommendations, structured preparation worksheet and bargaining trainer.
- Optional browser read-aloud and microphone dictation with manual review before sending; keyboard dictation fallback. Browser providers may process speech externally. Use voice while stationary; avoid confidential material.
- 9,999 reproducible seeds per standard case (299,970 case/seed combinations, not unique authored stories or necessarily unique parameter sets).
- Context-aware deterministic dialogue; no new authority or secret disclosure from fallback.
- Eight guided nonfinancial conflict scenarios.
- Six original seller missions, independent buyer approval limits and conditional packages.
- Four guided multi-party committee cases with three independently constrained stakeholders; agreement requires unanimous votes and verified requirements.
- Three resumable tournaments, three existing cases each, assigned opponent personalities and separate best scores.
- Four simulated email threads using existing cases; separate six-criterion writing review and negotiation scoring. No real email sent.
- 30/60/90-day guided follow-through simulation after standard buyer agreements, with separate outcome score. Fictional model, not a prediction.
- Manual export/import of standard buyer scores and mastered technique drills, excluding transcripts and private preparation notes. The additional modes' scores are saved locally but not transferred. Seller, committee, email and follow-through sessions are currently in-memory during play; only the tournament has resumable in-progress storage.

## Testing
With Node 20+ and no dependencies:
- `node test/standalone.mjs` — 411 logic checks.
- `node test/advanced.mjs` — 281 logic checks.
- `node test/follow-through.mjs` — 870 logic checks.
- `node test/ui-mock.mjs` — 12 simulated DOM assertions.

1,562 logic assertions and 12 mock-DOM assertions passed against the committed standalone source. The original modular v0.3 suite separately passed 120 tests; the full archive is not yet migrated. The test harness in the coding environment uses JSON cloning for JSON-only game states. Actual browser, microphone and live deployment testing of this branch remain outstanding. A mock DOM is not a real browser.

## Deployment / cost boundary
v0.3 was uploaded to Cloudflare Workers and its public URL enabled. This branch is not merged or deployed. No paid APIs, subscriptions, or cloud inference bindings are connected. Hidden case data is included in the standalone client, so it is hidden during normal play, not secured against source inspection. Future AI and account sync require verified free-tier eligibility and enforced cost limits with deterministic fallback. No secrets in this public repository.

## Next
Actual browser validation; persistent rivals; expanded authored case library and executive campaigns; free-tier AI with cost protection; nonfinancial free-text mode; authenticated synchronization; safe stationary voice practice.

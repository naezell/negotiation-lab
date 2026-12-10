# Negotiation Lab

Independent fictional negotiation training game inspired by tactical empathy and disciplined bargaining. Not affiliated with Chris Voss or the Black Swan Group. Scores are heuristic training feedback.

## Run locally
Open index.html in a modern browser or use a static server. No dependencies, API keys, subscriptions or external inference calls. Progress is saved in the current browser.

## v0.6 (feature branch)
- 30 authored financial missions; five personalities; 12 technique drills; replay, career progress and custom rehearsal.
- Adaptive recommendations, preparation worksheet and bargaining trainer.
- Optional browser read-aloud and microphone dictation with manual review before sending. Keyboard dictation remains a fallback. Browser providers may process speech externally. Do not enter confidential details; use voice while stationary.
- 9,999 reproducible seeds per standard case, yielding 299,970 case/seed combinations, not unique authored stories or necessarily unique parameters.
- Context-aware deterministic dialogue without new facts or unauthorized concessions.
- Eight guided nonfinancial conflict scenarios, 27 paths each.
- Manual export/import of standard scores and mastered drills, excluding transcripts and private preparation notes.

## Testing
Run `node test/standalone.mjs` with Node 20+ for 411 logic checks and syntax validation, no dependencies. Original modular v0.3 suite separately passed 120 tests; the full archive is not yet in this repository. Browser interactions, microphone and live deployment verification for this branch remain outstanding.

## Deployment and costs
v0.3 was uploaded to Cloudflare Workers and its public URL enabled. This branch has not been merged or deployed. No paid API services are connected. Future AI and account sync must verify free-tier eligibility and enforce limits before activation, with fallback to deterministic play. Do not place secrets in this public repository.

## Next
Browser validation; free-tier AI with cost protection; reverse roles; multi-party cases; tournaments; persistent rivals; nonfinancial free text; expanded campaigns; authenticated synchronization.

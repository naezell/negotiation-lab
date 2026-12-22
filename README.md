# Negotiation Lab

Independent fictional negotiation training game inspired by tactical empathy and disciplined bargaining. Not affiliated with Chris Voss or the Black Swan Group. Scores are heuristic training feedback.

## Run locally
Open index.html in a modern browser or use a static server. No dependencies, API keys, subscriptions or external inference calls. Progress is saved in the current browser.

## v0.59 — audio academy
- 82 authored buyer missions, five personalities, 12 technique drills, replay, career progression and custom rehearsals.
- Adaptive recommendations, structured preparation worksheet and bargaining trainer.
- Optional browser read-aloud and microphone dictation with manual review before sending; keyboard dictation fallback. Browser providers may process speech externally. Use voice while stationary; avoid confidential material.
- 9,999 reproducible seeds per standard case (819,918 case/seed combinations, not unique authored stories or necessarily unique parameter sets).
- Context-aware deterministic dialogue with personality-specific responses about current price, timing, scope, approval, alternatives and verification. Reuses disclosed topics and avoids recent repeated replies; no new authority, facts or concessions from the dialogue fallback. Not generative AI.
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

## Dealership visit and purchase workflow (v0.20–v0.22)
- Compare alternative cash rebate and promotional APR offers on the same loan term, cash down and trade equity; assumes entered purchase price already reflects the correct tax treatment. Compare trade-in with independent sale using verified tax benefit and sale costs, including negative equity. Independent inspection budget tool includes documented repairs and uncertainty reserve; unresolved safety or inspection issues require pausing, not just a discount.
- Three fictional five-stage guided dealership visits: new car, used car and cash purchase. Salesperson, sales manager, appraiser/manager, finance manager and closing desk. Prior unresolved conditions prevent a successful simulated purchase. Locally resumable with separate best scores. This is guided choice practice, not unrestricted multi-agent conversation.
- Vehicle-specific dealer response tracker with status, contact/reference, notes, local follow-up dates and up to 30 status updates per dealership. Due dates are displayed, not sent as notifications. No dealer contact or email occurs automatically.
- Ten-item self-attested purchase readiness checklist requires a recent comparable user-confirmed quote within the saved vehicle ceiling as well as completed checks. It does not certify safety, legality or affordability independently. Tracker and checklist data remain local; automated inventory collection and direct quote screenshot/PDF ingestion remain outstanding.

## Purchase projects, quote import and workspace organization (v0.23–v0.26)
- Up to 12 separate local purchase projects; migration preserves existing car workspace in the first project. Research, written quotes, dealer history, car-specific practice scores, readiness and resumable arena/visit state are isolated. Standard campaign progress is shared; an unfinished car rehearsal must be finished or ended before switching. Inactive projects can be deleted after confirmation. No cloud backup or sync.
- Review-first quote text extraction from pasted email, text-based PDF or iPhone Live Text output. Recognizes explicit labeled amounts only; missing and conflicting fields stay blank. Compares reported and calculated OTD, fills the existing form without saving, clears verification flags. No direct PDF/image upload, OCR or automatic quote certification.
- Guided vehicle requirements research links with budget, location, radius and preferences; optional direct NHTSA complaints and recall lookup with component summaries. Complaint counts are not reliability rates or verified defects. Official VIN recall checks remain separate. Live endpoint requests have not been verified in a browser; no automated inventory aggregation.
- Separate home workspaces for standard case files/academy, advanced practice and Car Buying Lab; car sections arranged in purchase workflow order. Navigation logic tested; actual browser layout remains outstanding.

## Installable PWA package (v0.27–v0.29)
Run `node scripts/build-pwa.mjs` with Node 20+ and serve or publish only the resulting `dist/` directory over HTTPS (localhost also works for development). This generates the manifest, 192/512px PNG icons, Apple touch icon and app shell/service worker. On iPhone, Safari > Share > Add to Home Screen. Once the shell has successfully cached, practice can run offline; public data research and some browser speech features require connectivity. The service worker only caches same-origin shell assets, never research responses. Storage remains browser-local, and actual iPhone installation and browser testing remain outstanding. No Cloudflare deployment configuration or paid binding has been added.

## Mission expansion and mastery (v0.30–v0.31)
- 20 additional original buyer scenarios covering enterprise procurement, vendor services, everyday purchases and professional development; 100 original scenarios total (82 buyer, six seller, eight conflict, four committee). The new scenarios use authored facts and a shared fictional pricing model with five target ratios; not real market valuations. All new cases passed discovery and target agreement checks.
- Resumable 16-question skill mastery assessment across empathy, discovery, bargaining discipline and verification, with answer explanations after completion and the last 20 completed benchmarks saved locally. Fixed original question set, not a validated assessment or adaptive unseen retest.
- GitHub Actions release validation on pushes and pull requests, running the Node release script and a headless Chrome smoke check for rendered home-screen elements. Read-only repository permissions, no paid inference, no deploy step. Workflow is committed; successful execution has not yet been confirmed.

## Career, finance office and adaptive curriculum (v0.32–v0.34)
- Three additional fictional salary and total-compensation roleplays: internal promotion, external offer and retention. Free-text rule-based discovery, separate base/guaranteed first-year bonus/leave/remote days, fixed package authority, written verification, local resume and best scores. These are specialized exercises beyond the original 100-case library; not real market salary data.
- Three free-text fictional finance-manager exercises: monthly-payment, optional-product and rate-markup tactics. Fixed vehicle purchase price, no optional products in revised offers, maximum loan term, independent preapproval comparison and written-verification acceptance guard. Fixed-rate amortizing loans, no trade in this exercise; independent financing is a valid exit. Active state and scores isolated by purchase project.
- Personalized practice queue combines the last mastery benchmark with at least three recent scored standard buyer missions where available, prioritizes a focus domain, rotates two technique drills and assigns a mission. Fresh correct drill answers and completed missions count toward progress, plus baseline assessment if needed. Heuristic signals, not a validated mastery diagnosis; no generative AI or external inference.
- v0.31 GitHub Actions real Node release/build and headless Chrome smoke check succeeded (run 48630339553). v0.34 checks below were executed in the coding environment; new CI result pending verification.

## Real meeting preparation, pressure and evidence (v0.35–v0.37)
- Meeting Desk: up to 20 saved local plans, with outcome, authority, alternative, verified facts, separately labeled hypotheses, questions, reciprocal trades, implementation and walk-away conditions. Copyable brief and missing-field reminders. No encrypted storage or external data submission; sanitize confidential details. Field completion is not independent verification.
- Pressure Lab: six two-stage guided exercises covering deadlines, insults, ultimatums, silence, authority pressure and meeting fatigue. Local resume and best scores, with feedback after each decision. No actual countdown or validated emotional assessment.
- Evidence Lab: eight original pairs of statements, classifying apparent contradictions, explained changes/different conditions, and unverified claims; constructive verification questions and local best scores. Not a lie detector or proof of dishonesty. These specialized exercises are additional to the 100 original mission library.
- v0.34 GitHub Actions release/build and Chrome smoke check succeeded (run 48631473458). v0.37 coding-environment regression results below; new CI result not yet confirmed.

## Contract negotiation, custom campaigns and performance (v0.38–v0.40)
- Contract Lab: three fictional free-text negotiations covering software renewal, managed IT services and implementation. Negotiate price, response hours, payment period and termination notice against fixed modeled authority and required terms. Written verification and all package requirements are required for agreement; proposals above authority are rejected. Local resume and personal best scores. Simplified training model, not legal advice or actual contract drafting.
- Custom executive campaigns: save up to 12 local programs of three distinct standard buyer missions with chosen opponent personalities, strategic objectives, combined budget and per-stage fallback costs. Existing campaign engine preserves later fallback reserves, carries spending forward and prevents over-budget commitments. Active campaign cannot be deleted. No real cost estimates.
- Performance dashboard: distinct standard buyer cases attempted, retained completed attempts, agreement/walk-away counts, recent metric averages, category coverage, mastery/drill history and separate specialized-mode bests. Score trend requires 20 recorded attempts (two ten-attempt windows). Missing evidence is not treated as zero; no cross-mode aggregate or scientifically validated score.
- v0.37 GitHub Actions release validation succeeded (run 48645532445). v0.40 checks below executed in coding environment; latest CI pending verification.

## Transcript coaching, strategy comparison and style adaptation (v0.41–v0.43)
- Transcript coach on completed standard/custom buyer missions: turn-by-turn conversation, recognized techniques, discovered facts, actual formal offers, coaching findings and alternatives. New notes store actual action provenance rather than inferring formal offers from text; older notes lacking provenance are labeled legacy and excluded from formal-offer analysis. The review is rule-based and available in the current completed mission, not a permanent transcript archive.
- Strategy Lab: compare discovery-first and price-first sequences using the same authored case, opponent profile, one to four messages and three nondecreasing conditional offers within the ceiling. Runs the real deterministic engine and shows both transcripts, agreement status, price, discoveries and score. Results do not count toward personal mission scores; this is a controlled fictional comparison, not evidence of universal effectiveness.
- Style Lab: eight fictional communication-preference exercises, including insufficient evidence, followed by constructive response selection. Scores saved locally and shown in dashboard. Does not diagnose personality or infer deception.
- v0.40 GitHub Actions release validation succeeded (run 48665056483). v0.43 checks below executed in coding environment; latest CI not yet confirmed.

## Saved review, personal playbook and contract comparison (v0.44–v0.46)
- Opt-in transcript archive for completed standard/custom buyer negotiations: up to 30 reviews, turn-by-turn text, action provenance, coaching feedback, copyable review, deletion and explicit storage-failure handling. No automatic archiving, encryption or cross-device sync. Save selected sanitized fictional reviews; older completed sessions without saved transcripts cannot be recovered.
- Personal playbook: seven original starter responses and up to 60 editable personal moves, categorized by technique, searchable by phrase/context, copyable and deletable. Separate local notebook storage with explicit write errors.
- Contract package comparison: two packages over a common one-to-ten-year period, nominal recurring cost with compound annual increases, implementation and estimated exit/transition cost. Mandatory price, response, notice, payment, scope, security/privacy and written-term gates. Lowest modeled cost only among packages meeting entered requirements; no legal review, actual price forecasts or discounting.
- v0.43 GitHub Actions release workflow succeeded (run 48665833622). Latest v0.46 CI not yet confirmed.

## Alternative paths, saved-review coaching and notebook backups (v0.47–v0.49)
- Alternative path replay: branch from an active checkpoint of the current completed buyer negotiation, use the actual deterministic engine, compare the alternative with the original outcome. The branch is temporary, leaves mission history unchanged and rejects offers above the case ceiling. Historical archive records do not retain complete engine checkpoints.
- Personal coach: analyze up to ten most recently saved transcript reviews, count each known coaching finding once per review, identify recurring findings across at least two saved reviews and link to targeted drills. Rule-based and subject to selection bias; not independent AI assessment.
- Notebook backup and restore: export or copy versioned JSON for the transcript archive and personal playbook; strict shape, bounds, duplicate ID and field validation; explicit confirmation before replacing both notebooks, rollback attempt if a storage write fails. Plaintext private backups, not encryption, full-app recovery or automatic sync. The existing progress export remains separate.
- v0.46 GitHub Actions release workflow succeeded (run 48666960290). Latest v0.49 CI not yet confirmed.


## Free-text conflict conversations (v0.50)
- Four original nonfinancial exercises: project handoffs, competing priorities, difficult feedback and family scheduling. Type your own questions, discover three authored constraints, negotiate one of two feasible plans, explicitly confirm responsibilities and timing, then agree or pause. Keyword-based deterministic responses, not AI; local resumable sessions and separate best scores, no paid API or network request. A heuristic score is not a validated interpersonal assessment. The four exercises supplement the original mission library.
- v0.49 release checks and Chrome smoke workflow passed (runs 48690841760 and 48690833235). v0.50 adds a focused regression test to the existing release suite; its CI result is pending.


## Field academy and family conversations (v0.51)
- Two free-text multi-stakeholder cases with independent approval constraints and a verified final package. Eight free-text objection drills; optional adaptive routing reacts to explicit response cues without inferring real personality or using AI. Two three-move chess sequences compare decisions and forecasts against authored responses (paths reconverge). Private local negotiation journal with up to 100 editable entries and plaintext export.
- Real negotiation research projects: up to 20 saved briefs, public search links, 25 source records per project, review flags, verified/user-reviewed claims separated from hypotheses, copyable brief and repeatable fictional financial buyer rehearsal across five styles. No automated internet research or extraction; source review is user-attested. Mock hidden incentives are fictional. Numeric rehearsal settings must be entered each launch. Journal and projects are not in the existing notebook backup.
- Sixteen original family practice scenarios (eight teens, eight spouses): draft an opening response, inspect language cues, learn a possible underlying concern, choose a collaborative next step and save a reflection. No real family profiles, manipulation, outcome prediction, or relationship score. Family material informed by CDC teen independence (https://www.cdc.gov/parenting-teens/tips-encouraging-independence/), AAP teen communication (https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/how-to-communicate-with-a-teenager.aspx), and Gottman conflict management (https://www.gottman.com/blog/manage-conflict-the-six-skills/). Business preparation follows interest/alternative/criteria distinctions in Harvard PON (https://www.pon.harvard.edu/daily/negotiation-skills-daily/negotiation-preparation-checklist/). Original exercises; no clinical claims. All practice and persistence are local and no paid inference is used.
- v0.50 CI and Chrome smoke workflow passed (48705421527 and 48705410791). v0.51 regression checks added; CI pending. Family, objection and chess UI not independently device-tested.


## Research project rehearsals and integration tests (v0.52)
- Buyer rehearsal price/style settings persist with each project, and completed standard buyer rehearsals retain counterpart style for project history. Public research prompt can be copied to an external research assistant; it does not automatically transmit project data. Nonfinancial custom rehearsal authoring accepts three user-supplied hypothetical constraints, two feasible resolutions and one boundary-violating resolution. The existing free-text conflict engine handles discovery, proposal, verification and agreement; active rehearsals are stored per project. No model of actual family members or counterpart predictions. Project and journal storage is still local and unencrypted.
- v0.51 release and headless Chrome workflows passed (48706730602, 48706726426). v0.52 adds dedicated project logic and mock DOM tests for family, committee, adaptive objection, journal and research workflows. New CI result pending.


## Real-world negotiation command center (v0.53)
- Existing saved research projects now support categorized public search links, optional explicit Wikipedia background lookup through the documented anonymous MediaWiki Action API (https://www.mediawiki.org/wiki/API:Cross-site_requests), and manual addition of unverified source leads. SEC EDGAR official search link included; no automated verified market pricing or paid inference. Live browser API requests not yet verified.
- Local-only sanitized plain text document review with eight topic groups, original line references and questions for review. No PDF/DOCX parsing, legal interpretation or raw document persistence. Absence of keywords is not evidence of absence.
- Saved fictional counterpart profile separates self-reported observations from hypotheses and test questions. Strategy generator provides authority/alternative gaps, opening, discovery, conditional trades and evidence-separated copyable meeting card. Optional simulated bargaining ladder is based only on entered target, not market pricing.
- Three automatically selected fictional buyer styles using saved project numbers, launch and per-style retained history. Existing nonfinancial custom rehearsal editor remains available. Corrected project IDs so first-run buyer history and nonfinancial session link to the saved project.
- Up to 40 meeting rounds per project with factual notes, proposed terms, confirmed commitments, unresolved issues, next actions and follow-up dates, due list, completion and rule-based post-meeting review. Local unencrypted data only; no real meeting recording, notification, cloud sync or full backup. v0.52 CI passed (48707071122, 48707067603); v0.53 adds logic regression tests, latest CI pending.


## Dynamic simulation and skill mastery (v0.54)
- Three authored professional cases, four difficulty settings, fixed hidden incentives, path-dependent trust/pressure/price/terms and a forecast-before-move mechanic. Explicit written package verification and authority required for acceptance. Uses deterministic keyword rules, no real-world behavior prediction or paid AI. Optional tactic forecasts are scored only on continuing turns. Expert demonstration is one authored policy executed against the same engine and level, not a claim of expert certification or optimality.
- Per-session nine-area skill report: listening, questions, discovered interests, pressure composure, authority, concessions, trades, verification and forecast. Missing opportunities remain unassessed; aggregate is shown only with four measured skills and does not include deal outcome. Rubric is heuristic and depends on explicit observable game actions, not validated ability. Dashboard pools up to 20 recent completed advanced sessions, marks limited evidence, recommends existing technique drills only from sufficient observations, shows trends when two ten-session windows exist, and keeps previous buyer metrics separate. Local 60-record retention and one active/last run; not included in notebook backup or cloud sync.
- v0.53 CI passed (48782891965, 48782879071). v0.54 adds engine, skill and mock DOM regression coverage. New CI pending.


## Family and cross-viewpoint communication academies (v0.55)
- 96 distinct fictional practice situations: 40 teen, 40 spouse (including 8 existing situations each), eight politics and eight religion/worldview. Four-stage guided approach with user-written responses, authored path-dependent tension/early pauses, perspective reversal, and separate seven-area skill reports. Structured choices drive simulated replies; text is checked for a few pressure/blame cues only, not interpreted by AI. No scoring of political or religious beliefs, persuasion, conversion, compliance or actual relationship quality. A respectful pause can be appropriate. No real profiles or targeted political persuasion.
- Custom difficult-conversation preparation (up to 20 saved sanitized cases) and rehearsal in any track; up to 120 completed records, last/active session retained locally. Independent track score profiles pool up to 20 recent sessions with limited-evidence indicators and practice priorities. No paid services, sync or encryption. Family approaches informed by CDC teen independence and emotion coaching, Gottman gentle starts/repair, Braver Angels political dialogue, Interfaith America pluralism guidelines (links in app). Original authored cases, not affiliated programs or validated assessments.
- v0.54 CI passed (48792932985, 48792925019); v0.55 engine and UI mock tests added, latest CI pending.


## Personal mastery system (v0.56)
- Five selectable tracks or mixed practice. One up-to-five-item daily session across tracks; due items first, then fresh items targeting supported simulation gaps, then other fresh items. 37 original practice decisions and 37 separately reserved assessment decisions (one each per track-skill combination). No invented fresh items; pool exhaustion shown. A correct answer schedules review after 1/3/7/14/30 days; a miss resets to next day. The fixed intervals are design choices, not a validated individual schedule.
- Reserved assessments of up to nine decisions, no feedback until complete, exposure recorded on first display (abandonment does not make a question unseen again). Practice and assessment scores separate from existing simulation scores. Persistent active session, 120 retained completed records, per-item schedule, 16 original micro-lessons and three approach comparisons. Skill gaps require repeated practice or sufficient observed simulation opportunities. No paid AI, notifications, cross-device sync or encryption. Decision-item scores do not establish real-world skill mastery; only one reserved item per track-skill, so fresh assessment inventory is limited.
- Learning rationale: practice testing and spacing (https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full); original examples informed by Harvard PON, Black Swan and Crucial Learning public materials (links in app). v0.55 tests passed (48794252592, 48794242352). New v0.56 regression and mock UI tests pending.


## Infrastructure, privacy and mobile navigation (v0.57)
- Optional built-in on-device AI phrasing lab for fictional commercial replies only. Browser capability detection, explicit activation, 20 requests per enabled session, no cloud inference fallback or scoring changes. Chrome Prompt API compatibility varies by device; live local model not verified. See https://developer.chrome.com/docs/ai/get-started.
- Local English voice playback and opt-in processLocally dictation in advanced and communication sessions; fallback is typing/keyboard dictation, not app-managed cloud speech. Existing basic voice controls remain. Device speech support not verified on iPhone.
- Full encrypted snapshot for three existing app storage keys (core state, archive, playbook), AES-256-GCM/PBKDF2-SHA256 600,000 iterations with unique salt/IV. Manual encrypted download/transfer/validate/replace; no automatic merge. Explicit lock removes the three plaintext keys after encrypted vault write, unlock restores plaintext and reloads. While unlocked data remains plaintext; close other tabs, keep a separate encrypted backup, no passphrase recovery. This is local app protection, not protection against malware or malicious extensions; not a security audit.
- Optional single-user Cloudflare Worker/D1 encrypted snapshot sync in sync/; origin + random token, bounded request body and compare-and-swap revision, manual push/pull. Not deployed or provisioned. Requires configuring dedicated Free plan infrastructure; free limits apply, paid accounts may incur charges. No automatic sync or merge. Manual encrypted transfer works without backend. No data is uploaded unless user explicitly pushes.
- Six mobile workspaces and cross-workspace tool search, improved tap targets, cache bump. v0.56 CI passed (48796314983, 48796308777). v0.57 regression and crypto/sync tests pending. No device/live backend testing yet.

## Testing
Run `node scripts/check-release.mjs` to run all test scripts and build/check the static PWA package. The combined release command and Chrome smoke check passed in GitHub Actions for v0.31; v0.34 also passed; v0.37 also passed; v0.40 also passed; v0.43 also passed; v0.46 also passed; latest v0.49 CI result not yet verified.
With Node 20+ and no dependencies:
- `node test/standalone.mjs` — 723 logic assertions.
- `node test/advanced.mjs` — 281 logic assertions.
- `node test/follow-through.mjs` — 2,378 logic assertions.
- `node test/campaigns.mjs` — 524 logic assertions.
- `node test/car-lab.mjs` — 126 logic assertions.
- `node test/dealer-desk.mjs` — 18 logic assertions.
- `node test/dealer-arena.mjs` — 19 logic assertions.
- `node test/vehicle-research.mjs` — 13 logic assertions.
- `node test/car-finance-desk.mjs` — 15 logic assertions.
- `node test/car-visit.mjs` — 735 logic assertions (729 decision paths plus six guards).
- `node test/dealer-tracker.mjs` — 17 logic assertions.
- `node test/car-projects.mjs` — 11 logic assertions.
- `node test/car-quote-import.mjs` — 12 logic assertions.
- `node test/car-safety-research.mjs` — 9 logic assertions.
- `node test/home-workspaces.mjs` — 16 logic assertions.
- `node test/grounded-dialogue.mjs` — 10 logic assertions.
- `node test/pwa-cache.mjs` — 10 mock service-worker assertions.
- `node test/mastery.mjs` — 9 logic assertions.
- `node test/salary-lab.mjs` — 30 logic assertions.
- `node test/finance-role.mjs` — 36 logic assertions.
- `node test/curriculum.mjs` — 9 logic assertions.
- `node test/meeting-desk.mjs` — 9 logic assertions.
- `node test/pressure-lab.mjs` — 120 logic assertions (54 decision paths plus guards).
- `node test/evidence-lab.mjs` — 90 logic assertions.
- `node test/contract-lab.mjs` — 36 logic assertions.
- `node test/custom-campaign.mjs` — 14 logic assertions.
- `node test/performance-dashboard.mjs` — 9 logic assertions.
- `node test/transcript-coach.mjs` — 6 logic assertions.
- `node test/strategy-lab.mjs` — 8 logic assertions.
- `node test/style-lab.mjs` — 130 logic assertions.
- `node test/transcript-archive.mjs` — 9 logic assertions.
- `node test/personal-playbook.mjs` — 9 logic assertions.
- `node test/contract-comparison.mjs` — 11 logic assertions.
- `node test/alternative-replay.mjs` — 9 logic assertions.
- `node test/archived-coach.mjs` — 8 logic assertions.
- `node test/notebook-backup.mjs` — 9 logic assertions.
- `node test/ui-mock.mjs` — 97 simulated DOM assertions.

5,468 logic assertions, 97 mock-DOM assertions and 10 mock service-worker assertions (5,575 total) passed against the standalone code, plus syntax validation. The coding environment uses JSON cloning for JSON-only game states. The full modular v0.3 archive is not yet migrated. Actual browser, microphone and live deployment testing remain outstanding. A mock DOM is not a real browser.

## Deployment / cost boundary
v0.3 was uploaded to Cloudflare Workers and its public URL enabled. This branch is not merged or deployed. No paid APIs, subscriptions, or cloud inference bindings are connected. Hidden case data is included in the standalone client, so it is hidden during normal play, not secured against source inspection. Future AI and account sync require verified free-tier eligibility and enforced cost limits with deterministic fallback. No secrets in this public repository.

## Next
Actual browser validation; validate the completed 100-scenario library in a browser; richer multi-party conversation; authenticated synchronization; safe stationary voice practice; optional free-tier AI only with verified cost protection.

# v0.58 quality review

- Scope: source and existing regression suite across all current labs; targeted improvements to local persistence, vault recovery, skill evidence, daily mastery inventory, navigation and advanced dialogue. Not a line-by-line independent audit of every scenario or a penetration test.
- 222 distinct decision stems (111 practice, 111 reserved assessment): original 74 plus 148 new contextual variants. Four new stems per track-skill pair use shared response choices within that expansion family. This is transfer practice, not psychometric validation; do not claim 222 independent skill measurements. Existing IDs retained. Distinct item IDs, not repeated answers, now establish decision-practice weaknesses.
- Vault unlock retains ciphertext until restoration succeeds; quota failure leaves encrypted copy intact. Locked-tab writes blocked; old silent persist failure now warns. Keep external encrypted backups, close other tabs, and avoid confidential data. Unlocked storage remains plaintext. No security audit or live sync deployment.
- Grading: early walk without discovery opportunities leaves discovery unassessed. Communication pressure flags cannot earn credit on the scored choice. Model remains heuristic. Existing grades not retroactively rewritten.
- Navigation: cross-workspace search includes section headings, matches multiple words. Added Chromium mobile/desktop workflow checks; emulation is not an iPhone test. Advanced opponent response now transitions toward terms after discovery. Free-text remains rule-based.
- Release: merge only after CI passes. Production deployment uses existing Worker; optional cloud sync backend is not provisioned.

## Audio Academy (v0.59)
50 original short synthetic-narration lessons, 15 professional, 10 teen, 10 spouse, five each politics/religion/car. Passive listening only; prepare and start before travel; stop if distracting. No interactive driving practice. `node scripts/build-audio.mjs` requires espeak-ng, ffmpeg, ffprobe; generates uniform mono MP3 files into dist/audio with durations/size validation; CI uploads complete static bundle. Serve dist including audio files; old single-HTML Worker wrapper is insufficient. Download/cache selected lessons while parked, then assemble one continuous CBR MP3 blob, optionally save it to Files. Media Session integration best effort; actual Bluetooth/lock-screen and concatenated file playback on iPhone unverified. Browser cache can be evicted; downloaded file is safer. Personalized five-lesson playlists use supported skill gaps and listening history without generating private scripts. Completed listening is not scored. Parked coach explicitly gates all interaction, has manual microphone activation and transcript review, automatic local voice readback if supported and spoken debrief; professional and guided communication simulation records update existing skill profiles. Unfinished parked practice is not persisted. No remote inference or TTS fees; public CI renders open-source speech. Real-device testing and deployment outstanding. No claim that listening is distraction-free.

## v0.60 expanded audio curriculum
72 original narrated episodes (22 additional), 11 curated pathways, eight multi-speaker fictional demonstrations and failure analyses, three documented commercial case studies with source links, three original book companion pathways, five longer masterclass playlists. Lessons are shared across pathways, not unique additional hours. Weekly plan is generated on device with 1–7 listening days, 10/20/30/45-minute targets, approximate lengths, no repeat within the week and skill gap targeting. Free eSpeak NG voices and FFmpeg loudness normalization; no premium natural voice claim. Build emits actual durations in audio/catalog.json. GitHub Actions publishes only original audio on a validated main push as a commit-specific public release; never private saved user data. Worker deployment can serve validated shell and proxy exact whitelisted same-origin audio requests to the matching release. Existing production remains until release availability and deployment are confirmed. Native CarPlay and physical iPhone playback remain unverified. Passive listening only when conditions permit, prepare before departure. The 15–20-hour target remains future content expansion.

## v0.61 advanced interactive training
Seven commercial cases (three existing, four new high-stakes), five fictional behavior styles, four difficulties, deterministic seeded interruptions, additional owner confirmations and acceptance gates, free-text rule-based responses, rewind/replay with same seed, original versus alternative outcome comparison, four constructive response examples, and 12 emotional cue/response exercises. Primary completed runs join professional skill history; replay paths do not count as independent skill evidence. Explicit model owner confirmations are not actual approvals. Emotional cue exercises are heuristics, not diagnoses. Optional local browser AI rewrites authoritative fictional counterpart replies only (20 requests per activation, no cloud fallback, no scoring effect); not unrestricted AI negotiation. Data local and included in full backup; no new paid service. Audio curriculum retained. Interactive training only when safely parked or away from vehicle. Deployment not authorized in this turn; release checks pending.

## v0.62 personal communication intelligence
Five independent tendency profiles use latest scored record per distinct fictional case/skill, with repeated-pattern evidence thresholds (3 cases, 4 opportunities, misses in 2 cases). Weekly rolling seven-day report separates simulations, distinct routine decisions, reserved assessments, delayed checks and self-reported reflections; trends require sufficient distinct case evidence in both weeks and are not controlled for difficulty. Personalized 90-day curriculum, 13 partial/full weeks, four phases, 3/4/5/7 days per week, locally stored manual completion and skill focus. 37 new reserved delayed transfer decisions, one per track/skill, eligible after at least seven days since latest successful completed daily practice; exposure on display, no reuse after abandonment, separate scores. This is limited recall/decision transfer evidence, not validated mastery. Editable separate real-world reflection journal (100 records) with follow-up queue and plaintext export; all new records included in full encrypted backup, plaintext while unlocked. Existing journal and all audio retained. No new recurring costs or deployment. v0.61 full release validation passed (48840080807). New tests pending.

## v0.63 advanced family and dialogue workshops
20 new original situations (5 per teen, spouse, politics, religion), six-stage guided practice when welcome, three fictional reaction styles, explicit stop requests and consent gates, path-dependent tension, replay and separate skill feedback. Primary authored scenarios update the existing communication profiles; replay branches and custom hypothetical cases do not add independent grades. Existing 96 cases retained. Custom preparation supports up to 20 saved rehearsals, compares three possible reactions and practices each with the same observation/possible concern/next step. No persuasion, belief, compliance or relationship quality scoring; no diagnosis, real person prediction or unrestricted AI. Explicit refusal/stop cannot be overridden; respectful pause is valid. Scores reflect selected approaches and limited language flags, not independent semantic assessment. Data stays local, plaintext while unlocked, included in full backup. No paid services or deployment. Interactive exercises only when parked or away from driving. New unit and UI regression coverage.

# Release readiness v0.64

- Scope: targeted integration and source review of existing features; full automated regression suite and browser checks. Not a complete independent audit of each authored scenario or security penetration test.
- Home: Today's Training dashboard routes to daily practice, audio, retention, weekly report, 90-day plan and follow-ups. Refreshes on local module writes. Existing workspaces preserved. Install guide moved below main navigation.
- Audio: 91 episodes, 17 pathways (19 new original episodes). Generated duration measured by CI, not estimated hours. The 15–20-hour aspiration remains unmet. Actual Chromium MP3 decode, cache-only retrieval under disabled network, and service worker offline reload checks added. Physical iPhone/Bluetooth/CarPlay not tested.
- Grading: workshop pressure/blame cue no longer generates a positive response. Shorter weekly curricula rotate activities rather than omitting later activities. All grades remain heuristic, not validated measures. Custom rehearsal deletion also removes its associated retained transcript when present.
- Privacy: interrupted lock preserves verified ciphertext. It may leave plaintext remnants; retain separate encrypted backup, close other tabs, and reload/unlock. Audio downloads contain only public educational content. Local data plaintext when unlocked. Sync service remains unprovisioned; no external security audit.
- Release v0.63 full checks passed (48849611610). v0.64 requires green checks and published commit-specific assets before deployment. Existing production unchanged until then.

## v0.65 — offline neural narration

The 91 Audio Academy lessons retain the original scripts and lesson IDs. Kokoro-82M (Apache-2.0 model; ONNX distribution from thewh1teagle/kokoro-onnx) renders all audio locally at build time. Heart narrates spouse and teen tracks; Michael narrates the other tracks. Demonstrations retain distinct voices. No API keys, inference service, voice cloning or per-listen charges. The app does not download a model or synthesize audio on a phone.

Build with Python 3.12, `pip install kokoro-onnx==0.6.1 soundfile==0.14.0`, and FFmpeg/FFprobe. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1; set `KOKORO_MODEL` and `KOKORO_VOICES`, then run `node scripts/build-audio.mjs`. Both assets are SHA-256 checked before local inference. No model weights are committed. Optional `AUDIO_TEST_LESSONS=lesson-01,lesson-59` builds test MP3s separately without creating a partial release catalog. CI generates full assets, checks format and decodes every MP3.

The audio cache is versioned so old robotic MP3s cannot be mistaken for the new files. Re-download while parked. Saved listening completion is preserved; old playback positions must restart because narration duration changes. Previously exported MP3s remain unchanged. Public standard GitHub Actions runners generate the public educational lessons; the app still uses static same-origin audio and existing release infrastructure, not a paid speech service. Dynamic parked-practice replies still use the existing device voice, not Kokoro.

## Live AI partner
In Audio Academy open Parked-only voice coach. Confirm you are parked and choose the Live AI partner. Only practice fictional cases. Dictation may use a browser service. Review each transcript before sending. The Worker sends the dialogue to Workers AI. No audio files or conversation logs are saved by the feature. End and clear removes the practice key and transcript from the controls.

Use the existing release adapter with a Workers AI binding named AI and a random secret LAB_KEY (at least 16 characters, e.g. 32 random bytes in hex). Enter that shared key only in the private practice field. Never embed it in HTML. Keep the Worker on the free plan for a hard free-tier cutoff. The AI endpoint stays disabled without both bindings. Run node test/live.mjs and node test/audio-worker.mjs before release. Check microphone and downloaded English voices on device. Typing and reading work without speech APIs.

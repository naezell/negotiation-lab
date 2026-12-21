# Release readiness v0.64

- Scope: targeted integration and source review of existing features; full automated regression suite and browser checks. Not a complete independent audit of each authored scenario or security penetration test.
- Home: Today's Training dashboard routes to daily practice, audio, retention, weekly report, 90-day plan and follow-ups. Refreshes on local module writes. Existing workspaces preserved. Install guide moved below main navigation.
- Audio: 91 episodes, 17 pathways (19 new original episodes). Generated duration measured by CI, not estimated hours. The 15–20-hour aspiration remains unmet. Actual Chromium MP3 decode, cache-only retrieval under disabled network, and service worker offline reload checks added. Physical iPhone/Bluetooth/CarPlay not tested.
- Grading: workshop pressure/blame cue no longer generates a positive response. Shorter weekly curricula rotate activities rather than omitting later activities. All grades remain heuristic, not validated measures. Custom rehearsal deletion also removes its associated retained transcript when present.
- Privacy: interrupted lock preserves verified ciphertext. It may leave plaintext remnants; retain separate encrypted backup, close other tabs, and reload/unlock. Audio downloads contain only public educational content. Local data plaintext when unlocked. Sync service remains unprovisioned; no external security audit.
- Release v0.63 full checks passed (48849611610). v0.64 requires green checks and published commit-specific assets before deployment. Existing production unchanged until then.

## v0.65 neural narration
- Offline Kokoro build uses verified model/voice hashes and preset speakers. Heart narrates teen/spouse tracks, Michael narrates the others; demonstrations keep distinct speakers. Existing public lesson text and IDs unchanged. New audio cache avoids reusing old narration. Re-download while parked; old saved positions cannot be applied to changed durations.
- Actual full-length generation, CI browser checks, release upload and production deployment must succeed before claiming all new voices are live. Dynamic in-app roleplay speech remains device-provided.

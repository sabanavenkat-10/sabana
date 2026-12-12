# Project memory

## Product intent & audience

- Civic complaint reporting app for Chennai area: users file complaints (with categories, severity, location), with voice/hands-free filing support.
- Bilingual UI: English and Tamil translations, including spoken (hands-free) output — missing keys must never be spoken literally (e.g. `hf.dupOne`, `hf.severityMEDIUM`).
- Officer console for reviewing complaints.

## Brand personality & voice

- Spoken responses should be natural, clear sentences (e.g. "1 person has already reported this nearby") rather than key names or jargon.

## Visual design & UX direction

- Confirm screen includes a "Use my location" button with a 10-second timeout and explicit spoken/text messaging for permission denied, unavailable, or slow GPS.
- Officer console shows a GPS badge linking to the complaint's location in OpenStreetMap.
- Hands-free voice commands supported in both English and Tamil (e.g. "use my location").

## Decisions, constraints & rationale

- Batch 6 delivered and verified: nearest-area lookup with haversine distance, "nearest area" API, use-my-location flow (timeout/error handling, coordinates sent with filing), GPS duplicate detection (same category within 100 m and 5 days = exact duplicate, distance shown; duplicate-check API, optional coordinates on interpret API), officer console GPS badge, tests for fixed coordinates, out-of-Chennai points, invalid input.
- Spoken "yes/no" answers to permission prompts were removed deliberately — they conflicted with complaint-confirmation dialogue; browser's native location permission dialog is used instead.
- GPS functionality is protected: do not modify working GPS logic when fixing unrelated issues (per user directive this turn).
- Fix pattern for missing spoken text: restore deleted keys in English strings and ensure severity words (`low`, `medium`, `high`) exist in the `hf` block for all languages; verify key parity across locales.
- Test suites: hands-free simulation (26), voice commands (62), GPS + duplicates (30), smoke (19), core (11), rate limits (40), officer console (29), auth (29), analytics (37), offline queue (49), misc (22); text extraction accuracy 100% category / 96.7% held-out; type check + production build must pass.

## Open questions & assumptions

- Assumes locale files are the single source of truth for hands-free speech; no fallback-to-key behavior is desired.
- Whether other locales or hf keys need parity auditing beyond English/Tamil is not yet confirmed.
# PC Bridge compatibility review — reconstructed v4.3.10

Date: 2026-12-18

## Actual production receiver source obtained
User supplied a sanitized copy of the PC's scheduled-task working-directory file:
`AD_Production_Bridge.redacted.py`.
The source explicitly binds to `127.0.0.1:17844`, accepts `before_reset`, and identifies itself on health as service `AD Drive Bridge`, protocol `4.3`, receiver `v2`, performance policy `4.3.x`.
The health response does not contain a `mode: production-active` field. Whether the separate Watchdog expects such a field is NOT established because `watchdog.py` and `health_server.py` have not yet been inspected.

## Contract comparison with reconstructed candidate
- Receiver accepts POST `/telemetry`; authenticated request details are redacted and were not independently exercised.
- Payload requires `schema: 1`, `version: '4.3'`, a known event, and object status.
- Allowed events include `before_reset`.
- Save format is checked against the Antimatter Dimensions wrapper, decompressed and parsed; saved endgame count must match `status.endgames`.
- Performance format must be `AD integrated performance v4`; version regex accepts `4.3` and `4.3.x`, including candidate `4.3.10`.
- Response includes `ok`, `saveWritten`, `performanceWritten`, and `saveError`.
- For `before_reset`, a valid save is written to the dedicated before-reset path and latest-save path; performance and monitoring files are also written before the positive response.
- Candidate uses matching schema/event/performance format and blocks reset unless both save and performance acknowledgements are positive.

## Isolated tests against the actual uploaded receiver functions
8/8 passed in temporary directories, without touching the user's production folder:
1. Valid before_reset payload yields positive save/performance acknowledgement and writes expected files.
2. Endgame-count mismatch is not acknowledged as saved.
3. Missing performance is reflected as `performanceWritten=false`.
4. Invalid performance schema is rejected.
5. Unknown event is rejected.
6. Malformed save is not acknowledged as saved.
7. Oversized status is rejected.
8. Heartbeat does not create the before-reset-specific file.

## Remaining limitations
- The uploaded file was sanitized by replacing entire lines containing sensitive keywords. Authentication, CORS/OPTIONS, request authorization and activation-gate implementation lines are therefore unavailable for source review.
- The health response's lack of a `mode` field is confirmed, but a Watchdog compatibility mismatch is NOT confirmed until its source is inspected.
- `watchdog.py`, `health_server.py`, and `production_runtime.py` were not found in available Project/Library/Drive sources.
- No live request was sent to the user's port 17844. No real Drive write or browser/game runtime test was performed.
- Atomic replacement flushes the temporary file and calls `os.replace`; parent-directory fsync semantics were not established.
- Cross-tab / cross-process duplicate reset behavior remains untested.

## Decision
- Keep candidate on `reconstruction/v4.3.10-master`; do not deploy yet.
- Next inspect the three local runtime files above, then perform an explicitly isolated bridge round-trip only if a separate non-production receiver/config is available.
- Do not request or copy tokens, signing keys, private keys, or connection secrets.
- No production receiver, game save, Chrome profile, deployment branch, or scheduled task was modified.

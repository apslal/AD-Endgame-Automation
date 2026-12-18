# v4.3.10 reconstructed candidate — reset backup gate integration

Status: INTEGRATED ON RECONSTRUCTION BRANCH ONLY. NOT DEPLOYED.

## Change
- Converted `autoEndgame()` and its `run()` caller to async so the reset path can await a real backup acknowledgement.
- For `before_reset`, require a successful native game save and serializer round-trip check before enqueuing.
- Send a full backup payload and wait for the existing telemetry response.
- Require both `saveWritten === true` and `performanceWritten === true`, with no `saveError`.
- Reject on bridge unavailable, native save failure, remote failure, missing save/performance acknowledgement, or timeout.
- Drop an uncertain `before_reset` queue item after failure/timeout so the old reset request is not automatically resent; the pending journal remains fail-closed.
- Recheck player object, cycle, endgame count, antimatter, CP/DP balances, reward history, pause/error state, Doom state, and reset availability after the acknowledgement and immediately before calling the existing reset API.
- Keep the pending reset journal before backup begins. If the acknowledgement is missing or uncertain, the reset is not invoked and the pending journal remains for fail-closed recovery.

## Verification performed
- JavaScript parse/compile check using V8 `new Function(source)`: PASS.
- All 360 original function names still present: PASS.
- Required async caller/await wiring: PASS.
- Pending journal written before awaited backup: PASS.
- Production release blob remains unchanged: PASS.
- Extracted actual `monitorEnqueue` and `monitorFinish` functions and ran a stubbed isolated harness:
  - positive save+performance ACK resolves and dequeues: PASS
  - missing save ACK rejects: PASS
  - missing performance ACK rejects: PASS
  - remote failure rejects: PASS
  - bridge unavailable blocks before reset: PASS
  - native save verification failure blocks before reset: PASS

## Not verified
- No real browser/game runtime test was run.
- The six isolated acknowledgement tests were rerun after the no-auto-retry change and passed.
- The available project `AD_Drive_Bridge_v2.py` receiver's actual `accept()` function was imported and exercised in a temporary isolated directory; all eight save/performance acknowledgement, validation, event and file-write tests passed against the user-supplied 17844 receiver source.
- The user-supplied production receiver source binds to 127.0.0.1:17844 and identifies as receiver v2/protocol 4.3; its payload contract matches the candidate's schema, event, save and performance formats.
- The health response has no `mode` field. Whether Watchdog requires one remains unverified until `watchdog.py`/`health_server.py` are inspected.
- No live PC bridge round-trip or real Drive write was performed.
- Cross-tab / cross-process duplicate execution has not been tested.
- The actual receiver `accept()` implementation's isolated acknowledgement semantics were tested; HTTP authentication, extension transport, and live runtime ACK semantics still need an integration test.
- No production deployment or user save modification was performed.

## Source provenance
- Base release commit: `7747ab4bb17be1fb24943a23596e4fbf55e03951`
- Base production blob: `28045729171b7cea306c7aa15fddad181db53598`
- Reconstruction branch: `reconstruction/v4.3.10-master`

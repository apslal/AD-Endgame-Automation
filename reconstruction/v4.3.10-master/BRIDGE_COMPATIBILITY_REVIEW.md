# PC Bridge compatibility review — reconstructed v4.3.10

Date: 2026-12-18

## Correction: scheduled watchdog is preactivation, not the active writer
The three user-supplied runtime files have now been inspected.
- `watchdog.py` is explicitly a preactivation supervisor. It refuses to run if `production-active.json` exists and launches `health_server.py`, not `production_runtime.py`.
- `health_server.py` explicitly serves authenticated health only; every POST returns HTTP 503 with `Production not activated; no backup writes permitted`. Its health mode is `preactivation-health-only`.
- `production_runtime.py` is a separate activation-gated runtime. It requires a valid `production-active.json` binding, matching configured root/token hash, and the installed bridge file SHA to equal `BRIDGE_SHA`. Its health endpoint reports `mode: production-active`; only this active runtime's handler delegates POST to the telemetry receiver after revalidating the binding and root.
- The active supervisor and preactivation watchdog use different lock/log files and different startup paths.

This means the earlier conclusion that the uploaded scheduled-task receiver was already the active 17844 writer was incorrect. The files show a two-phase activation design. The task named `AD-Endgame-ProductionBridge-Watchdog` is described in the supplied Task Scheduler screenshot as preactivation health-only; the supplied `watchdog.py` implementation matches that description. Whether a separate active supervisor task/process is currently installed or running is not established yet.

## Static and isolated checks performed
- Python AST parse: `health_server.py`, `production_runtime.py`, `watchdog.py` all pass.
- Imported the actual `health_server.handler_factory` with a stub base handler: authenticated GET /health returned mode `preactivation-health-only`; POST /telemetry returned 503 and explicitly denied backup writes.
- Exercised the actual `watchdog.decide` function in six cases: keep own healthy child, tolerate fewer than three misses, restart own child after three misses, accept external healthy service, start only when port free, and report port conflict. All six passed.
- Static inspection confirms the preactivation watchdog starts `health_server.py` and does not invoke Chrome control.
- Static inspection confirms production runtime validates the activation marker, root/token binding, and bridge SHA before serving; it reports `production-active` only in that gated path.

## Candidate compatibility
The reconstructed v4.3.10 candidate's payload schema/event/performance format matches the receiver contract at a static level. The candidate requires positive `saveWritten` and `performanceWritten` acknowledgements before reset.
However, this does not establish that the user's current port 17844 is running the active writer. If the scheduled preactivation watchdog owns the port, telemetry POSTs are intentionally rejected with 503.

## Remaining verification
- `common.py` is required to verify the precise `health()`, `config()`, and port-probe behavior shared by both phases.
- The exact scheduled task action must be read safely to confirm which script is invoked; task name/description alone is not enough.
- Check whether a separate production-active supervisor is installed/running and whether the activation marker exists, without reading or exposing tokens.
- No live POST, Drive write, production activation, scheduled-task edit, or game save change was performed.
- Do not activate production or create/change `production-active.json` without explicit approval and a verified rollback plan.

## Decision
Keep the reconstructed candidate on `reconstruction/v4.3.10-master`. Do not deploy or trigger a real reset until the active-vs-preactivation runtime is conclusively identified and a non-destructive end-to-end acknowledgement test is available.


## Follow-up: common.py and scheduled task action
- `common.py` sets the receiver endpoint to `127.0.0.1:17844`, names the scheduled task `AD-Endgame-ProductionBridge-Watchdog`, and its generic `health()` helper expects `mode: preactivation-health-only`.
- The supplied Task Scheduler output shows the task action's script basename is `production_runtime.py`, not `watchdog.py`. The screenshot-derived command omitted the action's Arguments field, so it is not yet known whether the task starts the supervisor (no args) or the active serving child (`serve`).
- In `production_runtime.py`, no arguments invokes `supervise(directory)`; the sole argument `serve` invokes the active receiver. The supervisor validates `production-active.json`, root/token binding and bridge hash before serving; it then expects `mode: production-active` from the active health endpoint.
- Therefore the earlier inference that the scheduled task itself runs the preactivation watchdog was incorrect. `watchdog.py` is a separate preactivation supervisor. The actual scheduled task targets `production_runtime.py`; its exact runtime mode still needs the Arguments field.
- The static health helpers intentionally describe different phases: `common.health()` checks preactivation mode, while `production_runtime.active_health()` checks production-active mode. This is not by itself a contradiction; it reflects separate preactivation and active flows.
- Python AST parsing passed for all four supplied files. Isolated tests passed for six `watchdog.decide` cases and for the health-only handler: authenticated GET returned preactivation mode; POST returned 503 and denied writes.

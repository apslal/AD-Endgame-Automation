# Integrated candidate verification (not a release)

The candidate builder dev/integrate.js was applied to the original 3,675-line v4.3 source from the user's library. It produces a syntactically valid integrated script while preserving name and namespace. 4.4 was used only as a build test argument; no intermediate game version or installable release was published.

## Implemented in the build candidate
- A 30-minute metadata poll; native Tampermonkey installation remains separate.
- A Web Locks single-instance gate for new integrated versions. Legacy scripts and other browser profiles cannot be detected. Auto reload requires explicit opt-in confirming one game tab.
- Checkpoint before automation mutations at a subsequent confirmed endgame cycle boundary, only if native safe-save conditions and reset journal verification succeed. No reload during pending reset, errors, pause, challenges, glyph selection or simulation.
- Flush and compare persisted performance records, native save and readback, local GM backup, bounded reload attempts.
- If a PC receiver token is configured, wait up to 30 seconds for existing telemetry to drain, then send a full manual_backup and require authenticated response ok, saveWritten and performanceWritten with no saveError. On failure or timeout resume the old game cycle without reloading. The external snapshot precedes the final native save; Google Drive cloud sync itself is not confirmed.
- Keep telemetry schema/version 4.3 wire values for compatibility with the existing Python receiver, which explicitly rejects other values. Installed userscript version is obtained from GM_info. Do not conflate the two.
- Delay polling initialization until both step modules, player and reset journal have passed basic initialization checks. This is not a complete game health check.

## Verification
32 controller + 13 native save adapter + 38 generated integration hook assertions = 83 passed in isolated JavaScript tests. Original and generated full script syntax parsed successfully. Integration tests exercise ack failure, timeout, pending reset, disabled opt-in, queue drain, log failure, slot change and duplicate reload prevention.
No live Chrome, actual game save clone, whole-game regression, Web Locks multi-tab browser test, external PC receiver test or production automatic timing test yet.

## Release gates
Run the generated script in a disposable browser profile with a copied save and the PC receiver. Verify real game startup, both automation steps, reset boundaries, native save contents, local/PC backup, new version startup and no regression. Confirm behavior when Tampermonkey has not installed the remote version yet. Publish no production files before these checks.

## Recovery
The controller limits reload probes to two per target. It does not reinstall old code. Tampermonkey has no verified script API for an automatic downgrade in this design. Preserve prior release commit, and recover via manually reinstalling the prior trusted script or publishing its reviewed content with a higher metadata version after user approval. No silent remote execution, unsigned loader, or rollback based on a single transient health signal. Automatic rollback is intentionally not implemented.

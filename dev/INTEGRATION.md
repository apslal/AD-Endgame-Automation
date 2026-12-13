# Safe update development candidate

This is an isolated development branch, not a game release. No production files were published. Existing v4.3 remains unchanged.

## Integration contract for the next approved integrated release

1. Keep the installed script identity (name and namespace) unchanged. Add production @updateURL and @downloadURL from REMOTE_UPDATE.md on update-test; add @connect raw.githubusercontent.com. Retain existing grants; confirm GM_info.script.version and synchronous GM_getValue/GM_setValue support.
2. Inline dev/safe-updater.js and dev/game-adapter.js inside the existing integrated IIFE. Do not load executable JavaScript dynamically. Poll only the fixed main metadata URL via startRemotePoll.
3. Construct the controller only after both step modules initialize:
   - running: GM_info.script.version
   - get/set: GM_getValue / GM_setValue
   - now: Date.now
   - reload: () => location.reload()
   - safe: a predicate requiring a single game tab, a known normal pre-Pelle checkpoint, current player identity and cycle, no integrated error/pause, no pending reset journal and GameStorage.canSave() === true. Existing safePre(p) is a necessary but not sufficient guard.
   - prepare: () => saveAtCheckpoint(game, localStorage, flushPerformance, safe)
   - flushPerformance: restore temporary automation holds as appropriate, export both step logs, call saveResearch(true), check errors and readback, and return true only on success.
   - report: local status/log only; never send backups or private data to GitHub.
4. Invoke checkpoint at a verified cycle boundary inside run(), after verifyResetJournal and before automation game mutations. If reload_requested, immediately exit the tick; do not start another reset. Also reconcile loaded status at first healthy initialization. Test on a copy of the save before enabling this hook.
5. Keep manual pause semantics and existing settings. Do not silently enable automatic reload for users with multiple active game tabs. A cross-tab exclusion mechanism and an explicit one-tab validation are still required before release.
6. Backup is stored in local Tampermonkey values, with readback, for up to two attempts per target and save slot. Verify backup retention/size in Chrome. Existing external telemetry receiver does not provide a verified checkpoint backup handshake here; if external backup is required, add an authenticated local acknowledgment and revalidate the checkpoint before reload.

## Timing and limits
Tampermonkey handles installation on its own six-hour setting. Metadata polls every 30 minutes, but an old running script cannot know whether the new script is installed. The candidate waits six hours after first observing a target, uses only a recent valid metadata result, and permits a maximum of two reload probes per target, spaced at least six hours apart. It marks the target loaded only after a subsequent invocation reports the target or newer version. This is not a health check or an automatic rollback. If the target remains uninstalled, the game continues without repeated reloads. Production integration must also validate startup health and document manual rollback; do not assume old versions can be reinstalled automatically by Tampermonkey.

## Tests performed
32 controller assertions and 13 native-save-adapter assertions in an isolated JS runtime using fake clock, storage, game API and reload callback. Covered malformed/stale metadata, unsafe checkpoint, failed save/readback, retry limits, observed new version and save-slot validation. No live game, Chrome extension, actual game save, external backup, or real six-hour timing test performed. The native adapter was based on upstream storage.js blob 31462c82311113a35d60241e75e6dbb144c88200 and serializer.js blob 91c87753eff81cdc22e1b51c14b42941b65bec78.

Run locally: node dev/safe-updater.test.js && node dev/game-adapter.test.js

# AD Endgame remote update integration

Status: isolated update test published; production game release not yet published.
Do not create a separate intermediate game release just for updating.

## Next approved game release
Keep the existing installed script identity:
- @name AD Endgame Korean Integrated v4.3
- @namespace AD-Endgame-Integrated
- @match https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/*

Keep existing grants and settings unless separately reviewed. Increase @version to the approved release version. Add these lines inside the userscript metadata:
// @updateURL    https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main/AD_Endgame.meta.js
// @downloadURL  https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main/AD_Endgame.user.js

The main paths above are reserved, not live yet. Generate AD_Endgame.meta.js from the exact full metadata block of AD_Endgame.user.js. Validate syntax, identity, matching metadata, version increase and absence of secrets/private endpoints before publishing. Publish both files together in one commit if possible; otherwise publish the full script first and metadata last. Retain the prior release commit for manual recovery. Do not auto-publish untested research changes.

Tampermonkey checks for updates and installs them according to browser settings. New code runs on a subsequent page load; no forced reload, dynamic eval, game reset, or hot replacement. Save game before manually reloading. Automatic game-safe reload and automatic rollback are not implemented; a rollback requires a separately reviewed higher-version release or manual reinstall.

## Isolated smoke test
Install the v1.0.0 userscript from commit 9aeddcc29186c9a6b7d23947db06f0225ffb8b75. Its metadata targets the update-test branch, which contains v1.0.1. Check for an update from Tampermonkey, then open or reload https://example.com/ and confirm the v1.0.1 banner. No game access or storage/network operations in test payload.

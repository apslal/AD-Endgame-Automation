# Additional verification and recovery preparation

## Actual Python receiver tests (10/10 passed)
The original AD_Drive_Bridge.py from the user's library was run locally using its real HTTP request handler and a temporary test directory, with a synthetic save and synthetic token. No user files or live game were touched.

- HTTP 200 with ok, saveWritten and performanceWritten and no saveError
- Exact save persisted on disk
- Performance JSON persisted on disk
- Status JSON persisted on disk
- Invalid bearer authentication rejected (401)
- Mismatched endgame count rejected even when response status is HTTP 200
- Last valid save retained after invalid data
- Incompatible telemetry version rejected (400)
- Unsupported event rejected (400)
- Simulated filesystem write failure returned 503 instead of success

## Recovery release preparation (12/12 isolated JS assertions passed)
dev/prepare-recovery.js creates a recovery candidate from a previously verified compatible release. It preserves the complete previous executable body byte-for-byte, increases the metadata version above the currently released version and generates matching metadata. It rejects wrong identity/URL, duplicate metadata, invalid version or invalid JavaScript. It never publishes, installs or reloads anything.

This is a controlled rollback mechanism, not autonomous rollback. A future approved higher-version recovery publication can be installed by Tampermonkey normally. If the bad script fails to start or reload, a user page refresh or manual recovery may still be required. No previous production release pair exists yet.

## Actual browser/game blockers
Chromium 144 launched successfully in the isolated container. Navigation to the local test page was blocked by the browser administrator policy (ERR_BLOCKED_BY_ADMINISTRATOR). Direct game-site network access and raw GitHub downloads from the container failed DNS resolution. No browser restriction bypass was attempted. GitHub connector access is working. Browser-level Web Locks, actual page reload, game regression, Tampermonkey runtime and external cloud synchronization remain unverified.

Total to date: 83 prior isolated assertions + 10 real receiver HTTP checks + 12 recovery generator assertions = 105 passed. These are test assertions, not 105 full-game tests. No production release or intermediate game version has been published.

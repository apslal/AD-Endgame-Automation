# PC Bridge compatibility review — reconstructed v4.3.10

Date: 2026-12-18

## Confirmed receiver contract from available project source
The available project file `AD_Drive_Bridge_v2.py` implements:
- HTTP POST `/telemetry`, authenticated by Bearer token.
- Payload schema `schema: 1`, `version: '4.3'`.
- Allowed event includes `before_reset`.
- Optional save payload validated for the Antimatter Dimensions save wrapper and matching endgame count.
- Optional performance payload must have `format: 'AD integrated performance v4'` and `version: '4.3'`.
- A successful response includes `ok`, `saveWritten`, `performanceWritten`, and `saveError`.
- For `before_reset`, it writes a dedicated before-reset save, latest save, performance file, and monitoring status before returning the response.

## Isolated receiver tests run against the actual available Python v2 source
6/6 passed:
1. Valid before_reset request returns positive save/performance acknowledgement.
2. Dedicated before-reset save file is written.
3. Latest save file is written.
4. Performance file is written.
5. Invalid save returns saveWritten=false and saveError.
6. Invalid performance is rejected.

## Critical compatibility limitation
The available `AD_Drive_Bridge_v2.py` is an older direct local receiver on port 17843. Prior PC screenshots in the project show a distinct production receiver health endpoint on port 17844 with a production-active mode. Its exact source file was not found in the accessible Project/Library/Drive material during this task.

Therefore the tests above validate the older available v2 receiver's contract only. They do NOT establish that the currently installed 17844 production receiver has identical payload validation, atomic-write, or acknowledgement semantics.

## Decision
- Reconstructed v4.3.10 candidate remains on `reconstruction/v4.3.10-master`.
- Do not deploy to production until the actual 17844 receiver source or an isolated end-to-end test against a non-production receiver is available.
- Do not disclose or copy tokens, signing keys, private keys, or connection secrets into repository files or reports.
- No production receiver, game save, Chrome profile, deployment branch, or scheduled task was modified.

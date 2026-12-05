# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.17 (129), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.17 restores stable account ownership across re-login, keeps interrupted submissions until the server confirms the save, and supports the shared 10-day offline upload window. Original screening dates are preserved. Older entries with unknown or cookie-only ownership remain retained for review.

Validation: release build/lint, 12 native synthetic unit checks, 25 shared-backend suites, signing identity, package/version, alignment and checksum checks passed. At the APK publication gate, the emulator launch had not completed, so device-level instrumentation and upgrade checks were not run.

Gallery refreshed on 5 December 2026 with 12 captures of the current native Android layouts on an isolated API 37 emulator. A test-only transport supplied fictional records; no production patient data was used or saved. Capture sizes: phone 1080 × 2400 at 420 dpi, 7-inch tablet 1200 × 1920 at 240 dpi, and 10-inch tablet 1600 × 2560 at 240 dpi. Some screens are scrolled to show records and counts. The screenshot harness ran successfully for all three sizes; this does not constitute upgrade or complete device-level regression testing. The signed APK and its checksum are unchanged.

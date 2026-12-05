# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.17 (129), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.17 restores stable account ownership across re-login, keeps interrupted submissions until the server confirms the save, and supports the shared 10-day offline upload window. Original screening dates are preserved. Older entries with unknown or cookie-only ownership remain retained for review.

Validation: release build/lint, 12 native synthetic unit checks, 25 shared-backend suites, signing identity, package/version, alignment and checksum checks passed. The local emulator launch could not be completed through the IDE, so device-level checks were not run.

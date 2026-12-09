# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.21 (133), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.21 builds on the Corbel-inspired native Android UI by wiring the Referrals, Action, and Medicines & reviews clinical follow-up screens, fixing live dark-mode and Tamil localization across buttons, spinners, dropdowns, and the case donut, adding automatic connectivity-triggered offline sync with an interactive sync queue inspector, pull-to-refresh, fast vital keyboard navigation, and clickable case-breakdown donut filters, while preserving all existing functions, role permissions, and 10-day account-owned offline sync.

Validation: `:app:assembleRelease` (AGP 9.5.3), `:app:lintRelease` (0 errors), 15 native unit checks (`:app:testDebugUnitTest`), 33 connected instrumentation checks on a Pixel 10 Pro (API 37) emulator, signing identity (`apksigner`), 16 KB alignment (`zipalign`), package/manifest (`aapt`), and checksum checks passed.

Gallery captures (15 screenshots across phone, 7-inch tablet, and 10-inch tablet) show the Corbel-inspired native Android layouts on a Pixel 10 Pro (API 37) emulator using a test-only synthetic transport with fictional sample records.

# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.19 (131), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.19 introduces the frosted-glass floating navigation drawer with real backdrop blur and compatible fallback, expandable navigation sections, outline icons, dark mode toggle, bottom staff profile and PHC/HSC scope card, and edge-to-edge system bar inset handling while preserving all existing routes, role permissions, offline sync and screening workflows.

Validation: `:app:assembleRelease`, `:app:lintRelease` (0 errors), 14 native unit checks (`OfflineOwnershipTest`, `GlassNavigationDrawerModelTest`), 33 connected instrumentation checks on an API 36 emulator, signing identity (`apksigner`), package/manifest (`aapt`) and checksum checks passed.

Gallery refreshed on 7 December 2026 with 15 captures of the Corbel-inspired native Android layouts (Dashboard, Navigation drawer, Screening records, Screening counts, New screening) on a Pixel 10 Pro (API 37) emulator using a test-only synthetic transport with fictional sample records. Capture sizes: phone 1080 × 2400 at 420 dpi, 7-inch tablet 1200 × 1920 at 240 dpi, and 10-inch tablet 1600 × 2560 at 240 dpi. The signed APK (`Thurinjapuram-NCD-1.1.19-signed.apk`) and its checksum are unchanged.

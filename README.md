# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.24 (136), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.24 adds edge-to-edge display cutout and soft-keyboard (`IME`) inset handling, dynamic predictive back routing, off-main-thread Keystore warm-up, artwork decoding, Tamil JSON caching, and CSV exports, cached chart shaders (`0` `DrawAllocation` lint warnings), `setLabelFor` label bindings, `48dp` minimum touch targets, `sp` chart labels, dark-mode `RedFlagDrawable` contrast fixes, enforced session expiry, cookie rotation identity sync, `HttpsURLConnection` checks, and `FLAG_SECURE` dialog hardening while preserving all original assets, signing identity, and 10-day offline sync against `https://thurunjapuram-ncd.tvmhud.workers.dev`.

Validation: `:app:assembleRelease`, `:app:lintDebug` (0 errors), 17 native unit checks (`:app:testDebugUnitTest`), 34 connected instrumentation checks on a Pixel 10 Pro emulator, signing identity (`apksigner`), 16 KB alignment (`zipalign`), package/manifest (`aapt`), and checksum checks passed.

Gallery captures (15 screenshots across phone, 7-inch tablet, and 10-inch tablet) show the Corbel-inspired native Android layouts on a Pixel 10 Pro (API 37) emulator using a test-only synthetic transport with fictional sample records.

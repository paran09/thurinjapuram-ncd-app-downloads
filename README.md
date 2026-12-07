# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.20 (132), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.20 introduces the Corbel-inspired native Android UI across Dashboard, Analytics, Records, Counts, and the frosted-glass floating navigation drawer — including ambient mesh backdrops, floating pill tabs, pastel animated KPI tiles with micro-charts, a 180-degree screening gauge, and a case breakdown donut — while preserving all existing functions, routes, role permissions, offline sync, validation, and English/Tamil display settings.

Validation: `:app:assembleRelease`, `:app:lintRelease` (0 errors, Temurin JDK 21), 14 native unit checks (`:app:testDebugUnitTest`), 33 connected instrumentation checks on a Pixel 10 Pro (API 37) emulator, signing identity (`apksigner`), 16 KB alignment (`zipalign`), package/manifest (`aapt`), and checksum checks passed.

Gallery captures (15 screenshots across phone, 7-inch tablet, and 10-inch tablet) show the 1.1.20 Corbel-inspired native Android layouts on a Pixel 10 Pro (API 37) emulator using a test-only synthetic transport with fictional sample records.

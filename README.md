# NCD Workspace Android downloads

Public download page and signed APK for Thurinjapuram Block.

Version 1.1.22 (134), package `com.thurinjapuram.ncd`, minimum Android 8.0.

The APK is publicly downloadable. Staff sign-in is still required inside the app. This repository contains no patient data, credentials, private signing keys or screening application source.

Verify the downloaded file against `SHA256SUMS.txt`. The verified signing certificate SHA-256 is `f1611191bc9edf0ded01534185f081879a93b0ee597ff869f93af3784fdfa811`.

Public visitors have read-only access. Repository write access is required to replace release files.

Version 1.1.22 updates the production API and embedded workspace origin to `https://thurunjapuram-ncd.tvmhud.workers.dev` (Cloudflare Workers + Hyperdrive + Supabase PostgreSQL) with strict HTTPS-only `network_security_config.xml` verification, while preserving all existing UI, clinical workflows, signing identity, and account-owned 10-day offline sync across upgrades from 1.1.21.

Validation: `:app:assembleRelease`, `:app:lintRelease` (0 errors), 17 native unit checks (`:app:testDebugUnitTest`), 34 connected instrumentation checks on a Pixel 10 Pro emulator, signing identity (`apksigner`), 16 KB alignment (`zipalign`), package/manifest (`aapt`), live Worker endpoint checks, in-place `1.1.21` → `1.1.22` upgrade, and checksum checks passed.

Gallery captures (15 screenshots across phone, 7-inch tablet, and 10-inch tablet) show the Corbel-inspired native Android layouts on a Pixel 10 Pro (API 37) emulator using a test-only synthetic transport with fictional sample records.

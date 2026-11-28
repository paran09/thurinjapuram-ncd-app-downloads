# Release security

The APK is publicly downloadable; patient records require staff authentication inside the app. Public downloads do not grant repository write access or patient access.

Changes to the published branch must use a pull request. Release verification checks the APK checksum, package, signing certificate, non-debug build, disabled Android backups, disabled cleartext traffic, static-page policy and local asset links. The published APK must retain the approved signing identity.

Keep the repository owner's GitHub account protected with two-factor authentication and a passkey or security key. Repository protections cannot prevent misuse of a stolen owner session or access token.

Do not publish passwords, tokens, signing keys or patient information in this repository or public issues. Report concerns to the block administrator through your existing private staff channel.

These controls reduce risk; they are not a guarantee against every vulnerability. Future releases and app/server dependencies still require security review.

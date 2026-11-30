# DjB CCTV

An unofficial viewer for Reolink NVRs on rooted LG webOS TVs. It connects by the NVR's UID, so
nothing extra is needed at the camera site. Not affiliated with or endorsed by Reolink or LG.

by DjBeNI

## Features
- Single full-screen camera, switch with left/right
- Split view of up to 4 cameras (still frames, about 8 per second)
- Sign-in screen on first start; more locations (NVRs) can be added in Settings
- English and Croatian interface (switch in Settings)
- Rename, reorder and hide cameras
- No sound; channel names are not read from the NVR

## Remote buttons
- Red: split screen · Green: Settings · Yellow: rename the camera on screen
- Left/Right: switch camera · OK: menu · Back: back

## Status
Early version. Single view was tried on an LG C1 (webOS 6) with an RLN16-410 NVR.
Split view, multiple NVRs, the sign-in screen and this build have **not** been confirmed on a real TV.

## Requirements
- Rooted LG webOS TV with Homebrew Channel and SSH enabled
- macOS or Linux computer on the same network
- NVR UID, user name and password

## Install
1. Download `neolink` from this repository's Releases (or run `build-neolink.sh`) and put it next to `install.sh`.
2. Run `bash install.sh <TV-IP>` (default SSH password on rooted TVs is `alpine`).
3. Open **DjB CCTV** on the TV and sign in with your NVR's UID, user and password.

## Security
- The NVR password is stored **unencrypted** on the TV (`/media/developer/djbcctv`).
- Anyone using the TV can view the cameras; there is no PIN.
- The helper programs run as root. Their ports listen on the TV itself only (127.0.0.1).
- Change the default SSH password or disable SSH after installing.

## Building the app package
`npx -p @webos-tools/cli ares-package --no-minify app`

Note: identifiers inside the source code are in Croatian.

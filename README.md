# DjB CCTV

*[Hrvatski](README.hr.md)*

Watch your Reolink NVR cameras on a rooted LG webOS TV. The app connects by the NVR's **UID**, so you can
view a remote location without port forwarding, VPN or any extra computer.

Unofficial project, not affiliated with or endorsed by Reolink or LG. **app by DjBeNI**

![Split screen](docs/screenshots/04-split-screen.jpg)

*The camera pictures in all screenshots are drawn demo images.*

## What it does
- Full-screen single camera, switch with left/right
- Split screen with up to 4 cameras, also mixed from different NVRs
- Several locations (up to 9 NVRs, up to 36 channels each)
- **Recordings** playback from the NVR (blue button): pick a day and a recording, pause, jump ±5 min, progress bar. Works, but not equally well on every NVR, see Limits
- Rename, reorder and hide cameras; every NVR has its own list
- Show or hide the camera name on the picture
- Sign-in screen on first start, remote button help built in
- Asks before closing
- English and Croatian

## Remote buttons
| Button | Action |
|---|---|
| Red | Split screen with the current camera. In split screen: choose cameras |
| Green | Settings |
| Yellow | Rename the camera on screen |
| Blue | Recordings of the current camera. While playing: back to live |
| Left / Right | Previous / next camera. While playing a recording: jump 5 min |
| OK | Camera list. While playing a recording: pause / play |
| Back | Step back; on the last screen asks before closing |

## Tested on
| | |
|---|---|
| TV | LG OLED65C11LB (C1), webOS 6.5.3-47, rooted, Homebrew Channel |
| NVR | Reolink RLN16-410 (live view; recordings too slow) |
| NVR | Reolink NVS4 (recordings play almost in real time) |
| Computer used for installing | macOS |

The author uses a Croatian build made from the same source and reports that it works. The English
`install.sh` published here has only been run against a simulated TV, not a real one. Other TVs, webOS
versions and NVR models are untested. Reports are welcome in Issues.

## Requirements
- A **rooted** LG webOS TV with [Homebrew Channel](https://www.webosbrew.org/) and SSH enabled.
  It will not work without root.
- A macOS or Linux computer on the same network as the TV (Linux is untested)
- Your NVR's UID, user name and password
- Internet access for the TV and the NVR

## Install from the TV (Homebrew Channel)
No computer needed.
1. Open Homebrew Channel → Settings → **Add repository** and enter:
   ```
   https://raw.githubusercontent.com/DjBeNI/DjB-CCTV/main/hb/apps.json
   ```
2. Find **DjB CCTV** in the app list and install it.
3. Open it. On first start it downloads Neolink, go2rtc and FFmpeg (about 25 MB, checksums verified),
   then shows the sign-in screen.

## Install from a computer (SSH)
1. Download this repository (**Code → Download ZIP**) and unpack it.
2. Download `neolink` from [Releases](../../releases) and put it in the same folder as `install.sh`.
   (Or build it yourself with `build-neolink.sh`.)
3. On the TV, enable SSH in Homebrew Channel settings and note the TV's IP address.
4. In a terminal, in that folder:
   ```
   bash install.sh 192.168.1.50
   ```
   Use your TV's IP. The installer asks for the TV's SSH password (the default on rooted TVs is `alpine`).
   If asked `yes/no` about the host key, type `yes`. It downloads go2rtc and FFmpeg by itself.
5. Open **DjB CCTV** on the TV, enter the UID, user and password, and press **Sign in**.

The UID is shown in the Reolink app or on the NVR under its network information.

To update, download the new version and run `install.sh` again. Your saved cameras stay.

## Screenshots
| | |
|---|---|
| ![Start](docs/screenshots/01-start.jpg) Start screen | ![Sign in](docs/screenshots/02-sign-in.jpg) First sign-in |
| ![Single camera](docs/screenshots/03-single-camera.jpg) Single camera | ![Split screen](docs/screenshots/04-split-screen.jpg) Split screen |
| ![Choose cameras](docs/screenshots/05-choose-cameras.jpg) Choose cameras | ![Camera list](docs/screenshots/06-camera-list.jpg) Camera list |
| ![Rename](docs/screenshots/07-rename.jpg) Rename | ![Settings](docs/screenshots/08-settings.jpg) Settings |
| ![Names and order](docs/screenshots/09-names-and-order.jpg) Names and order | ![Exit](docs/screenshots/10-exit.jpg) Exit question |

## Limits
- No sound and no PTZ control
- Recordings are downloaded from the NVR over the internet relay, and the speed depends on the NVR. On an NVS4 they play almost in real time. On an RLN16-410 they were too slow to watch (H.265 main stream, a fraction of the needed speed). Starting a recording takes about 20 seconds. Pause keeps the connection for about 45 seconds, after that it starts again from the same minute
- Recordings are played at up to 10 pictures per second, without sound
- Uses the camera sub-stream (lower resolution)
- Split screen is a series of still frames, about 8 per second
- Channel names are not read from the NVR
- Connection goes through Reolink's relay service

## How it works
[Neolink](https://github.com/onemorepereira/neolink) on the TV talks to the NVR and offers local RTSP.
[go2rtc](https://github.com/AlexxIT/go2rtc) feeds the single view; FFmpeg makes the split screen frames.
See [THIRD_PARTY.md](THIRD_PARTY.md) for their licenses. The app itself is MIT licensed.

## Security
- The NVR password is stored **unencrypted** on the TV (`/media/developer/djbcctv`).
- Anyone using the TV can view the cameras; there is no PIN.
- The helper programs run as root. Their ports listen on the TV itself only (127.0.0.1).
- After installing, change the default SSH password or disable SSH.

## For developers
Build the app package with `npx -p @webos-tools/cli ares-package --no-minify app`.
Some identifiers in the source code are in Croatian.

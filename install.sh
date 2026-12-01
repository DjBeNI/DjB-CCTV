#!/bin/bash
# Installs DjB CCTV on a rooted LG webOS TV. Run on macOS or Linux:  bash install.sh <TV-IP>
TV="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
D=/media/developer/djbcctv
APP=com.djbeni.djbcctv
VER=1.12.0
DL="$HERE/downloads"
G2URL="https://github.com/AlexxIT/go2rtc/releases/download/v1.10.0/go2rtc_linux_arm64"
G2="$DL/go2rtc_linux_arm64-1.10.0"
FFURL="https://registry.npmjs.org/@ffmpeg-installer/linux-arm64/-/linux-arm64-4.1.4.tgz"
FFSHA="2dbe7362c21f8d6bec085d6ad5dfd4b883876013d670e0a8ec60fdb51399814a"
FFTGZ="$DL/ffmpeg-arm64-4.1.4.tgz"
IPK="$HERE/${APP}_${VER}_all.ipk"

stop() { echo; echo "ERROR: $1"; exit 1; }
sha() { if command -v shasum >/dev/null; then shasum -a 256 "$1"; else sha256sum "$1"; fi 2>/dev/null | cut -d' ' -f1; }

[ -n "$TV" ] || stop "Usage: bash install.sh <TV-IP>"
[ -f "$HERE/neolink" ] || stop "Put the 'neolink' binary next to install.sh (see README)."
for f in "$IPK" "$HERE/app/tv/ctl.sh" "$HERE/app/tv/go2rtc.base"; do [ -f "$f" ] || stop "Missing $f"; done

mkdir -p "$DL"
if [ ! -s "$G2" ]; then
  echo "Downloading go2rtc..."
  curl -fL --progress-bar -o "$G2.tmp" "$G2URL" && mv "$G2.tmp" "$G2" || stop "go2rtc download failed."
fi
[ "$(head -c 4 "$G2" | tail -c 3)" = "ELF" ] || stop "The go2rtc download is not valid. Delete $G2 and retry."
if [ "$(sha "$FFTGZ")" != "$FFSHA" ]; then
  echo "Downloading ffmpeg..."
  curl -fL --progress-bar -o "$FFTGZ" "$FFURL" || stop "ffmpeg download failed."
fi
[ "$(sha "$FFTGZ")" = "$FFSHA" ] || stop "The ffmpeg package does not match the expected checksum."

OPC=(-o ControlMaster=auto -o "ControlPath=/tmp/djb-%C" -o ControlPersist=120)
tv() { ssh "${OPC[@]}" "root@$TV" "$@"; }
trap 'ssh "${OPC[@]}" -O exit "root@$TV" >/dev/null 2>&1' EXIT
send() { tv "cat > $D/$2.tmp && chmod $3 $D/$2.tmp && mv $D/$2.tmp $D/$2" < "$1" || stop "Copy failed: $2"; }

echo "Connecting to the TV at $TV (enter the TV's SSH password)..."
tv "[ -x $D/ctl.sh ] && sh $D/ctl.sh stop; mkdir -p $D && chmod 700 $D" || stop "Cannot connect to the TV."

echo "Copying programs..."
send "$HERE/neolink" neolink 700
send "$G2" go2rtc 700
tar -xzOf "$FFTGZ" package/ffmpeg | tv "cat > $D/ffmpeg.tmp && chmod 700 $D/ffmpeg.tmp && mv $D/ffmpeg.tmp $D/ffmpeg && $D/ffmpeg -version > /dev/null" || stop "ffmpeg does not run on this TV."
send "$HERE/app/tv/ctl.sh" ctl.sh 700
send "$HERE/app/tv/go2rtc.base" go2rtc.base 600
tv "sh $D/ctl.sh gen" || stop "Cannot prepare the configuration on the TV."

echo "Installing the app..."
tv "luna-send -n 1 'luna://com.webos.service.applicationManager/closeByAppId' '{\"id\":\"$APP\"}' >/dev/null 2>&1; true"
tv "cat > /tmp/djbcctv.ipk" < "$IPK" || stop "Cannot copy the app."
tv "luna-send -i 'luna://com.webos.appInstallService/dev/install' '{\"id\":\"$APP\",\"ipkUrl\":\"/tmp/djbcctv.ipk\",\"subscribe\":true}' > /tmp/djbcctv-inst.log 2>&1 & P=\$!
  i=0; while [ \$i -lt 60 ]; do
    grep -qiE '\"state\": *\"installed\"|\"statusValue\": *30' /tmp/djbcctv-inst.log && break
    grep -qE 'FAILED|\"returnValue\": *false' /tmp/djbcctv-inst.log && break
    sleep 1; i=\$((i+1)); done
  kill \$P 2>/dev/null; rm -f /tmp/djbcctv.ipk
  grep -q '\"version\": *\"$VER\"' /media/developer/apps/usr/palm/applications/$APP/appinfo.json || { cat /tmp/djbcctv-inst.log; exit 1; }" || stop "App installation failed (see output above)."

echo
echo "DONE. Open 'DjB CCTV' on the TV and sign in to your NVR."

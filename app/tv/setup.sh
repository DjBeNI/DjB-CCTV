#!/bin/sh
# Prepares the programs DjB CCTV needs on the TV. The app calls this at every start (as root).
# Prints one line: ready | busy:<step> | error:<step>.   "retry" starts again after an error.
D=${DJB_DIR:-/media/developer/djbcctv}
T=${DJB_TMP:-/tmp}
SRC="$(cd "$(dirname "$0")" && pwd)"
STATE="$T/djbcctv-setup.state"
PIDF="$T/djbcctv-setup.pid"
NEOURL="https://github.com/DjBeNI/DjB-CCTV/releases/download/v1.13.0/neolink"
NEOSHA=9123ffdd26e70dc30e90dd5084b6e1c69efd55e5124fcad783585b648fe5de71
G2URL="https://github.com/AlexxIT/go2rtc/releases/download/v1.10.0/go2rtc_linux_arm64"
G2SHA=60cf1bd3fa7fe6fbcbcba94fc61fc628a7576b14e4b485609b68160c86900b58
FFURL="https://registry.npmjs.org/@ffmpeg-installer/linux-arm64/-/linux-arm64-4.1.4.tgz"
FFTSHA=2dbe7362c21f8d6bec085d6ad5dfd4b883876013d670e0a8ec60fdb51399814a
FFSHA=115a825e246078acf820ea2afcaf1b3ff87f1b93f7035ecad38d3223cca55297

have() { [ "$(sha256sum "$1" 2>/dev/null | cut -d' ' -f1)" = "$2" ]; }
ready() {
  have "$D/neolink" "$NEOSHA" && [ -x "$D/neolink" ] && [ -x "$D/go2rtc" ] && [ -x "$D/ffmpeg" ] && [ -f "$D/.setup-1" ] &&
  cmp -s "$SRC/ctl.sh" "$D/ctl.sh" && cmp -s "$SRC/go2rtc.base" "$D/go2rtc.base"
}
running() { [ -f "$PIDF" ] && kill -0 "$(cat "$PIDF")" 2>/dev/null; }
step() { echo "busy:$1" > "$STATE"; }
fail() { echo "error:$1" > "$STATE"; echo "setup failed at: $1" >&2; exit 1; }
# download <url> <file> <sha256>
get() {
  rm -f "$2"
  curl -fsSL --connect-timeout 20 --retry 2 -o "$2" "$1" || wget -q -O "$2" "$1"
  have "$2" "$3" || { rm -f "$2"; return 1; }
}
# program <name> <url> <sha256>: keeps a correct copy, otherwise downloads it
program() {
  have "$D/$1" "$3" && chmod 700 "$D/$1" && return 0
  step "$1"
  get "$2" "$D/$1.tmp" "$3" && chmod 700 "$D/$1.tmp" && mv "$D/$1.tmp" "$D/$1" || fail "$1"
}
run() {
  umask 077
  mkdir -p "$D" && chmod 700 "$D" || fail folder
  rm -f "$D/.setup-1"
  [ -f "$D/ctl.sh" ] && sh "$D/ctl.sh" stop >/dev/null 2>&1
  program neolink "$NEOURL" "$NEOSHA"
  program go2rtc "$G2URL" "$G2SHA"
  if ! have "$D/ffmpeg" "$FFSHA"; then
    step ffmpeg
    get "$FFURL" "$D/ffmpeg.tgz" "$FFTSHA" && tar -xzf "$D/ffmpeg.tgz" -C "$D" package/ffmpeg &&
      mv "$D/package/ffmpeg" "$D/ffmpeg" || fail ffmpeg
    rm -rf "$D/package" "$D/ffmpeg.tgz"
  fi
  chmod 700 "$D/ffmpeg"
  "$D/ffmpeg" -version >/dev/null 2>&1 || fail ffmpeg
  step config
  cp "$SRC/ctl.sh" "$D/ctl.sh" && cp "$SRC/go2rtc.base" "$D/go2rtc.base" && chmod 700 "$D/ctl.sh" || fail config
  sh "$D/ctl.sh" gen || fail config
  touch "$D/.setup-1"
  rm -f "$STATE"
}

case "$1" in
  run) run ;;
  *)
    if running; then cat "$STATE" 2>/dev/null || echo busy:start
    elif ready; then echo ready
    elif [ "$1" != retry ] && grep -q '^error:' "$STATE" 2>/dev/null; then cat "$STATE"
    else
      step start
      nohup sh "$SRC/setup.sh" run > "$T/djbcctv-setup.log" 2>&1 < /dev/null &
      echo $! > "$PIDF"
      echo busy:start
    fi ;;
esac

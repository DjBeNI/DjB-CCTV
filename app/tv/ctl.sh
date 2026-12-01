#!/bin/sh
# Starts/stops Neolink and go2rtc on the TV. Both listen on the TV only (127.0.0.1).
D=${DJB_DIR:-/media/developer/djbcctv}
export HOME="$D"
cd "$D" || exit 1

radi() { [ -f "$1.pid" ] && grep -q "$1" "/proc/$(cat "$1.pid")/cmdline" 2>/dev/null; }
pokreni() {
  ime="$1"; shift
  radi "$ime" && return 0
  nohup "$@" > "/tmp/djbcctv-$ime.log" 2>&1 < /dev/null &
  echo $! > "$ime.pid"
  sleep 1
  radi "$ime" || { echo "$ime exited, see /tmp/djbcctv-$ime.log" >&2; return 1; }
}

# split view: one ffmpeg per tile; it exits when the app disconnects
CRLF="$(printf '\r\nx')"
CRLF="${CRLF%x}"
mj() {
  case "$1" in [1-4]) ;; *) return 1 ;; esac
  case "$2" in n[1-9]c[1-9]|n[1-9]c[1-3][0-9]) ;; *) return 1 ;; esac
  [ -f "mj$1.pid" ] && grep -q ffmpeg "/proc/$(cat "mj$1.pid")/cmdline" 2>/dev/null && return 0
  nohup "$D/ffmpeg" -nostdin -loglevel error -rtsp_transport tcp -stimeout 20000000 \
    -i "rtsp://127.0.0.1:8554/$2" -an -vf fps=8,scale=640:-2 -q:v 6 -threads 1 \
    -headers "Access-Control-Allow-Origin: *$CRLF" \
    -listen 1 -f mpjpeg "http://127.0.0.1:$((9100 + $1))" > "/tmp/djbcctv-mj$1.log" 2>&1 < /dev/null &
  echo $! > "mj$1.pid"
}
mjstop() {
  for f in mj*.pid; do
    [ -f "$f" ] || continue
    grep -q ffmpeg "/proc/$(cat "$f")/cmdline" 2>/dev/null && kill -9 "$(cat "$f")"
    rm -f "$f"
  done
}

# recordings: list of one day, and playback of a time range as MJPEG on port 9105
# (live services are stopped first: the NVR serves one thing at a time)
pbkanal() {
  case "$1" in n[1-9]c[1-9]|n[1-9]c[1-3][0-9]) ;; *) return 1 ;; esac
  echo $(( ${1#*c} - 1 ))
}
pbdan() { case "$1" in 20[0-9][0-9]-[01][0-9]-[0-3][0-9]) ;; *) return 1 ;; esac; }
pbvrijeme() { case "$1" in 20[0-9][0-9]-[01][0-9]-[0-3][0-9]_[0-2][0-9]:[0-5][0-9]:[0-5][0-9]) ;; *) return 1 ;; esac; }
pbstop() {
  for f in pbff.pid pbnl.pid; do
    [ -f "$f" ] || continue
    p="$(cat "$f")"
    grep -qE 'ffmpeg|neolink' "/proc/$p/cmdline" 2>/dev/null && kill -9 "$p"
    rm -f "$f"
  done
  rm -f pb.fifo
}
pblist() {
  kan="$(pbkanal "$1")" && pbdan "$2" || return 1
  ugasi; pbstop
  [ -f neolink.toml ] || gen
  "$D/neolink" playback-list --config "$D/neolink.toml" "$1" --day "$2" --channel "$kan" 2>/tmp/djbcctv-pblist.log
}
pbplay() {
  kan="$(pbkanal "$1")" && pbvrijeme "$2" && pbvrijeme "$3" || return 1
  od="$(echo "$2" | tr _ ' ')"; do_="$(echo "$3" | tr _ ' ')"
  ugasi; pbstop
  mkfifo pb.fifo || return 1
  nohup "$D/ffmpeg" -nostdin -loglevel error -fflags nobuffer -probesize 32768 -analyzeduration 0 \
    -use_wallclock_as_timestamps 1 -i "$D/pb.fifo" -an -vf "fps=10,scale='min(960,iw)':-2" -q:v 6 -threads 1 \
    -headers "Access-Control-Allow-Origin: *$CRLF" \
    -listen 1 -f mpjpeg "http://127.0.0.1:9105" > /tmp/djbcctv-pbff.log 2>&1 < /dev/null &
  echo $! > pbff.pid
  nohup "$D/neolink" playback-stream --config "$D/neolink.toml" "$1" --from "$od" --to "$do_" --channel "$kan" \
    > "$D/pb.fifo" 2>/tmp/djbcctv-pbnl.log < /dev/null &
  echo $! > pbnl.pid
}

# NVRs: one file nvr/<id>.conf each; Neolink and go2rtc configs are generated from them
gen() {
  umask 077
  {
    printf 'bind = "127.0.0.1"\nrtsp_backend = "native"\nsnapshot_port = 0\n'
    cp go2rtc.base go2rtc.yaml.tmp
    for f in nvr/[1-9].conf; do
      [ -f "$f" ] || continue
      id="${f#nvr/}"; id="${id%.conf}"
      broj="$(sed -n 's/^#channels=//p' "$f")"
      n=1
      while [ "$n" -le "${broj:-16}" ]; do
        printf '\n[[cameras]]\nname = "n%sc%s"\n' "$id" "$n"
        grep -E '^(username|password|uid) = ' "$f"
        printf 'channel_id = %s\ndiscovery = "relay"\nstream = "subStream"\n' "$((n - 1))"
        echo "  n${id}c$n: rtsp://127.0.0.1:8554/n${id}c$n" >> go2rtc.yaml.tmp
        n=$((n + 1))
      done
    done
  } > neolink.toml.tmp && mv neolink.toml.tmp neolink.toml && mv go2rtc.yaml.tmp go2rtc.yaml
}
provjeri_id() { case "$1" in [1-9]) ;; *) echo "bad NVR id" >&2; exit 1 ;; esac; }
nvr_list() {
  for f in nvr/[1-9].conf; do
    [ -f "$f" ] || continue
    id="${f#nvr/}"; id="${id%.conf}"
    uid="$(sed -n 's/^uid = "\(.*\)"$/\1/p' "$f")"
    printf '%s|%s|%s|%s\n' "$id" "$(sed -n 's/^#channels=//p' "$f")" "$(printf %s "$uid" | tail -c 4)" \
      "$(sed -n 's/^username = "\(.*\)"$/\1/p' "$f")"
  done
}
# nvr_save <id> <channels> <base64 of username/password/uid lines>; missing lines keep old values
nvr_save() {
  provjeri_id "$1"
  case "$2" in [1-9]|[12][0-9]|3[0-6]) ;; *) echo "bad channel count" >&2; exit 1 ;; esac
  umask 077
  mkdir -p nvr
  novo="$(printf %s "$3" | base64 -d | grep -E '^(username|password|uid) = ".*"$')"
  {
    echo "#channels=$2"
    for k in username password uid; do
      red="$(printf '%s\n' "$novo" | grep "^$k = ")"
      [ -n "$red" ] || red="$(grep "^$k = " "nvr/$1.conf" 2>/dev/null)"
      [ -n "$red" ] && printf '%s\n' "$red"
    done
  } > "nvr/$1.tmp"
  if [ "$(grep -cE '^(username|password|uid) = ' "nvr/$1.tmp")" != 3 ]; then
    rm -f "nvr/$1.tmp"; echo "NVR data incomplete" >&2; exit 1
  fi
  mv "nvr/$1.tmp" "nvr/$1.conf"
}
ugasi() {
  mjstop
  for p in neolink go2rtc; do
    if radi "$p"; then
      kill "$(cat "$p.pid")"
      i=0; while radi "$p" && [ "$i" -lt 5 ]; do sleep 1; i=$((i + 1)); done
      radi "$p" && kill -9 "$(cat "$p.pid")"
    fi
    rm -f "$p.pid"
  done
}
upali() {
  [ -f neolink.toml ] || gen
  grep -q '^\[\[cameras\]\]' neolink.toml || return 0   # no NVR added yet
  pokreni neolink "$D/neolink" rtsp --config "$D/neolink.toml" &&
  pokreni go2rtc "$D/go2rtc" -config "$D/go2rtc.yaml"
}

case "$1" in
  gen) gen ;;
  nvr-list) nvr_list ;;
  nvr-save) nvr_save "$2" "$3" "$4"; ugasi; gen && upali ;;
  nvr-del) provjeri_id "$2"; rm -f "nvr/$2.conf"; ugasi; gen && upali ;;
  mj) mj "$2" "$3" ;;
  mjstop) mjstop ;;
  pblist) pblist "$2" "$3" ;;
  pbplay) pbplay "$2" "$3" "$4" ;;
  pbstop) pbstop ;;
  split) shift; mjstop; i=1; for k in "$@"; do mj "$i" "$k"; i=$((i + 1)); done ;;
  start) upali ;;
  stop) ugasi ;;
  *) echo "start|stop|split|mj|mjstop|pblist|pbplay|pbstop|nvr-list|nvr-save|nvr-del" >&2; exit 1 ;;
esac

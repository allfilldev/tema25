#!/usr/bin/env bash
# Montase video hero dari beberapa klip 16:9 (misal hasil Google Flow), dengan loop tanpa patahan.
#
#   scripts/make-hero-video.sh shot-a.mp4:0.55 shot-b.mp4:0.45 [...]
#
# Angka setelah titik dua = posisi horizontal fokus (0 = kiri, 1 = kanan) untuk crop vertikal HP.
# Tiap klip dipotong SEG detik mulai START, disambung dengan crossfade XF detik, lalu akhir klip terakhir
# di-crossfade ke potongan awal klip pertama sehingga frame terakhir menyambung ke frame pertama.
# Suara dibuang. Hasil di public/video: hero-loop.<hash>.{mp4,webm} (1920x1080) dan hero-loop-hp.<hash>.{mp4,webm} (720x1280),
# plus poster dari frame pertama di public/images/hero. Nama file diberi kode versi (hash isi), lalu path-nya
# ditulis ke src/content/heroVideo.generated.ts supaya browser tidak memutar video lama dari cache.
#
# Atur lewat env: START (default 0.8), SEG (4.6), XF (0.8).
set -euo pipefail

[[ $# -ge 2 ]] || { echo "minimal 2 klip: file.mp4:fokus ..." >&2; exit 1; }
START=${START:-0.8}
SEG=${SEG:-4.6}
XF=${XF:-0.8}
FPS=24
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/video"
IMG="$ROOT/public/images/hero"
mkdir -p "$OUT" "$IMG"

files=(); focus=()
for arg in "$@"; do
  f=${arg%%:*}; c=${arg#*:}; [[ $c == "$arg" ]] && c=0.5
  [[ -f $f ]] || { echo "tidak ada: $f" >&2; exit 1; }
  files+=("$f"); focus+=("$c")
done
n=${#files[@]}
calc() { awk "BEGIN{print $1}"; }

build() {
  local tag=$1 w=$2 h=$3
  local inputs=() fc="" i norm
  for ((i = 0; i < n; i++)); do inputs+=(-i "${files[$i]}"); done
  inputs+=(-i "${files[0]}")

  for ((i = 0; i <= n; i++)); do
    local src=$i c=${focus[0]}
    ((i < n)) && c=${focus[$i]}
    ((i == n)) && src=$n
    if [[ $tag == hp ]]; then
      # Crop 9:16 dari tengah tinggi, posisi horizontal mengikuti fokus.
      norm="crop=ih*9/16:ih:(iw-ih*9/16)*${c}:0,scale=${w}:${h}:flags=lanczos"
    else
      norm="scale=${w}:${h}:force_original_aspect_ratio=increase:flags=lanczos,crop=${w}:${h}"
    fi
    norm+=",fps=${FPS},format=yuv420p,setsar=1"
    if ((i < n)); then
      fc+="[${src}:v]trim=start=${START}:duration=${SEG},setpts=PTS-STARTPTS,${norm}[s${i}];"
    else
      # Potongan awal klip pertama (sebelum START) untuk menutup loop.
      fc+="[${src}:v]trim=start=0:duration=${START},setpts=PTS-STARTPTS,${norm}[head];"
    fi
  done

  local prev="s0" len=$SEG off
  for ((i = 1; i < n; i++)); do
    off=$(calc "$len - $XF")
    fc+="[${prev}][s${i}]xfade=transition=fade:duration=${XF}:offset=${off}[x${i}];"
    prev="x${i}"; len=$(calc "$off + $SEG")
  done
  # Crossfade penutup selesai 2 frame sebelum akhir: frame terakhir murni potongan awal,
  # tepat satu frame sebelum frame pertama loop.
  local xd; xd=$(calc "$START - 2/$FPS")
  off=$(calc "$len - $xd")
  fc+="[${prev}][head]xfade=transition=fade:duration=${xd}:offset=${off}[v]"

  local tmp; tmp=$(mktemp -d)
  ffmpeg -hide_banner -loglevel error -y "${inputs[@]}" -filter_complex "$fc" -map "[v]" -an \
    -c:v libx264 -preset slow -crf 14 "$tmp/master.mp4"

  local suffix="" mp4rate=3200k webmrate=2000k
  [[ $tag == hp ]] && { suffix="-hp"; mp4rate=1800k; webmrate=1100k; }
  ffmpeg -hide_banner -loglevel error -y -i "$tmp/master.mp4" -an -c:v libx264 -preset slow -profile:v high \
    -b:v $mp4rate -maxrate $mp4rate -bufsize $mp4rate -movflags +faststart -pix_fmt yuv420p "$OUT/hero-loop${suffix}.mp4"
  ffmpeg -hide_banner -loglevel error -y -i "$tmp/master.mp4" -an -c:v libvpx-vp9 -b:v $webmrate \
    -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p "$OUT/hero-loop${suffix}.webm"
  # Poster = frame pertama, supaya peralihan poster ke video tidak melompat.
  ffmpeg -hide_banner -loglevel error -y -i "$tmp/master.mp4" -frames:v 1 -c:v libwebp -quality 82 \
    "$IMG/hero-poster${suffix}.webp"
  rm -rf "$tmp"

  for f in "$OUT/hero-loop${suffix}.mp4" "$OUT/hero-loop${suffix}.webm" "$IMG/hero-poster${suffix}.webp"; do
    printf '%6s  %s\n' "$(du -h "$f" | cut -f1)" "${f#"$ROOT"/}"
  done
}

rm -f "$OUT"/hero-loop*.mp4 "$OUT"/hero-loop*.webm "$IMG"/hero-poster*.webp
build desktop 1920 1080
build hp 720 1280

# Ganti nama dengan hash isi (cache busting) dan tulis path-nya untuk dipakai situs.
ver() { sha1sum "$1" | cut -c1-8; }
declare -A P
for f in "$OUT/hero-loop.mp4" "$OUT/hero-loop.webm" "$OUT/hero-loop-hp.mp4" "$OUT/hero-loop-hp.webm" \
         "$IMG/hero-poster.webp" "$IMG/hero-poster-hp.webp"; do
  base=$(basename "$f"); stem=${base%.*}; ext=${base##*.}
  new="$(dirname "$f")/${stem}.$(ver "$f").${ext}"
  mv "$f" "$new"
  P[$base]="/${new#"$ROOT"/public/}"
done
cat > "$ROOT/src/content/heroVideo.generated.ts" <<TS
// Dibuat oleh scripts/make-hero-video.sh. Jangan diedit manual.
export const heroVideoFiles = {
  desktop: { mp4: '${P[hero-loop.mp4]}', webm: '${P[hero-loop.webm]}' },
  hp: { mp4: '${P[hero-loop-hp.mp4]}', webm: '${P[hero-loop-hp.webm]}' },
  poster: '${P[hero-poster.webp]}',
  posterHp: '${P[hero-poster-hp.webp]}',
}
TS
echo "Selesai. Path baru ditulis ke src/content/heroVideo.generated.ts."

#!/bin/sh
# One command: timeline from the voice, picture (1080x1920), score + foley + voice mix, master. Needs ffmpeg 7+ (bin/ffmpeg is a link to one; see CREDITS).
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$(cd "$HERE/../.." && pwd)}
export LIB
PATH="$HERE/bin:$PATH"; export PATH
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
cd "$LIB"
[ -f "$HERE/fonts/AlfaSlabOne-Regular.ttf" ] || sh "$HERE/tools/fonts.sh"
"$LIB/.venv/bin/python" "$HERE/tools/timeline.py" >/dev/null
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/tools/mix.py"
mkdir -p "$HERE/out"
node core/render/video.mjs "$HERE" --fps 24 --size 1080x1920 --workers 3 --out "$HERE/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/tools/mix.py"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/dibuang-jobs.mp4" 24 0

#!/bin/sh
# One command to start a film from the One Station template:  sh brand/new-film.sh <name>
# Installs the tools (setup.sh deps), makes films/<name>/ from brand/film-template, copies Pieter, the One Station logo and the brand logos,
# links an ffmpeg 7+ and fetches the fonts. Then see brand/README.md for what to rewrite (film.js scenes, tools/timeline.py, tools/mix.py).
set -e
NAME=${1:?usage: sh brand/new-film.sh <name>}
LIB=$(cd "$(dirname "$0")/.." && pwd); cd "$LIB"
sh plugin/skills/lemo-opuscar/scripts/setup.sh deps >/dev/null 2>&1 || true
if command -v uv >/dev/null; then uv pip install --quiet --python .venv/bin/python imageio-ffmpeg faster-whisper; else .venv/bin/python -m pip install --quiet imageio-ffmpeg faster-whisper; fi
FF=$(.venv/bin/python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
D=films/$NAME; mkdir -p "$D/assets/pieter" "$D/assets/logos" "$D/bin" "$D/voice" "$D/out"
cp -r --update=none brand/film-template/. "$D/"
cp brand/pieter/*.png "$D/assets/pieter/"; cp brand/logo-onestation.png "$D/assets/"; cp brand/logos/*.png "$D/assets/logos/"
ln -sf "$FF" "$D/bin/ffmpeg"
sh "$D/tools/fonts.sh" >/dev/null 2>&1 || sh "$D/tools/fonts.sh"
echo "ready: $D (ffmpeg: $("$D/bin/ffmpeg" -version | head -1 | cut -c1-30))"

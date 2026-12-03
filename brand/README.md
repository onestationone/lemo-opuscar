# One Station film kit

Everything a scheduled run needs to turn a "Tokoh Teknologi Ep N" script (Claude Docs) into a 9:16 film.

- `pieter/`: Pieter's own art (cemas, jempol, depan). `logo-onestation.png`: the small logo for the last scene.
- `logos/`: brand marks supplied by the owner (Apple, NeXT, Pixar, Toy Story). Other brands stay plain lettering unless a file is added here.
- `film-template/`: the code of the finished film "Dibuang dari Rumah Sendiri" (Ep4, Steve Jobs, style Mid-century Cartoon): page, engine, Jobs and Pieter rigs, timeline and mix scripts, one-command `build.sh`. `*.example.md` are its facts and treatment.
- `new-film.sh <name>`: sets up tools and copies all of the above into `films/<name>/` (git-ignored).

Per episode: voice with ElevenLabs "Alvar" (id 8py0rPdIK626Y4I858QV), one mp3 per line into `voice/`, `voice/lines.json` as `{id,text,say}`; run `tools/asr.py`; rewrite scenes in `film.js`, cue keys in `tools/timeline.py`, sound in `tools/mix.py`; `sh build.sh`; checks in DIRECTOR.md section 11.
Rules: no em dash, facts only from the script's accuracy notes, Jobs-style illustrations for people (never photos), no call to buy.

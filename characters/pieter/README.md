# Pieter

Pieter is the recurring narrator of the One Station explainer films. He is drawn entirely in code (Canvas 2D, no image pixels):
a 2.5D rig with a big cartoon head, two-bone IK arms, a face with blink / brows / gaze / mouth, and a keyframed acting track.
His look follows the user's reference sheet: dark spiky hair, olive jacket, grey tee, blue jeans, satchel strap.

| Folder | What it is |
|---|---|
| `eps03/` | The original rig (`pieter.js`), the acting script for "Ada delapan tautan di ringkasan AI" (`acting.js`) and `lip.py`. Plain look, one pass. |
| `eps01/` | The rig adapted for the Mid-century Cartoon style (`figure.js`): fill and line drawn as two passes so the colour can print off-register, a palette and hair style per character (Pieter, Bu Rina, Wulan), keys passed in per figure. `film.js` holds that film's scenes and Pieter's acting (`pieterKeys()`). |

## How to use

```js
import { drawPieter, setActing } from './pieter.js';          // eps03
setActing(keys);                                               // keys come from acting.js (makeActing(S, V))
drawPieter(ctx, t, lipValue, { bounce });                      // feet at the origin, up is -y, about 410 px tall at scale 1
```

- Keys: `{ t, b, ...pose }`. `t` is when the pose is reached, `b` the blend time into it (blends must not overlap the previous key).
  Hand targets `lx, ly, rx, ry` are in figure space (shoulders near y = -210); `lx` is the screen-left hand.
- Face fields: `smile, gr` (open grin), `bl / br` brow raise, `bt` brow tilt, `eo` eye openness, `happy` closed happy eyes,
  `gx / gy` gaze, `turn`, `hrot / hxo / hyo` head. Hand types: open, flat, fist, point, thumb.
- `lip.py <voice_dir> <out.json>` turns the voice line wavs (placed by `timeline.json`) into a mouth-openness envelope at 100 Hz.
- The rig imports `/core/lib.js` from the library root, so the files must be served from a page inside the library (films/<name>/).

These files are copies for safekeeping. The film projects themselves live in `films/` (ignored by git).

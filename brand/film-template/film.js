// "Dibuang dari Rumah Sendiri": 1080x1920, Mid-century Cartoon. One door, closed in the first shot and open in the last.
import { PAL, shape, ink, plane, ellipse, spline, rect, rrect, move, xform, text, fit, measure, star, sparkle, rays, dashed, setClock, twos,
  clamp, lerp, seg, ss, eo, eio, back, TAU, hash, paperFinish, starPts, subpath, path } from './engine/toon.js';
import { icon } from './engine/icons.js';
import { drawPerson, JOBS_OLD, JOBS_YOUNG, ANIM } from './jobs.js';
import { spr, blinkAt, loadSprites, SPR } from './pieter.js';

const W = 1080, H = 1920;
let K, TL, WORDS, LINES, LOGO, CAPS = [];
const LG = {};
function logo(c, n, x, y, w, o = {}) {                                 // a supplied logo, centred at x,y, width w
  const im = LG[n]; if (!im) return; const h = w * im.naturalHeight / im.naturalWidth;
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.globalAlpha *= o.alpha ?? 1; c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
}
const VB = [0, 4.0, 13.4, 22.2, 32.7, 41.7, 48.0, 56.11];          // visual scene starts
let BOX = [];
export const texts = () => BOX;
export const DUR = () => K.DUR;
export const srtCues = () => CAPS.map(c => ({ t0: c.t0, t1: c.t1, text: c.text }));

export async function setup() {
  K = await (await fetch('cues.json')).json(); TL = await (await fetch('timeline.json')).json();
  WORDS = await (await fetch('voice/words.json')).json(); LINES = await (await fetch('voice/lines.json')).json();
  await loadSprites();
  LOGO = new Image(); LOGO.src = 'assets/logo-onestation.png'; try { await LOGO.decode(); } catch (e) { LOGO = null; }
  for (const n of ['apple', 'next', 'pixar', 'toystory']) { const im = new Image(); im.src = `assets/logos/${n}.png`; try { await im.decode(); LG[n] = im; } catch (e) { } }
  CAPS = buildCaps();
}

// ------------------------------------------------------------------ captions: phrase chunks timed on the spoken words
function buildCaps() {
  const out = [], ids = Object.keys(TL.voice);
  ids.forEach((id, li) => {
    const text0 = (LINES.find(l => l.id === id) || {}).text; if (!text0) return;
    const vt0 = TL.voice[id].t0, dur = TL.voice[id].dur, hw = WORDS[id].words, toks = text0.split(/\s+/);
    let segs = [], cur = [];
    for (const w of toks) { cur.push(w); const L = cur.join(' ').length; if (/[.:?!]$/.test(w) || (/,$/.test(w) && L >= 34)) { segs.push(cur); cur = []; } }
    if (cur.length) segs.push(cur);
    for (let i = 0; i < segs.length - 1;) { const a = segs[i].join(' ').length, b = segs[i + 1].join(' ').length; if (a < 26 && a + b <= 82) { segs.splice(i, 2, [...segs[i], ...segs[i + 1]]); } else i++; }
    let wi = 0;
    segs.forEach((s, k) => {
      const idx = Math.min(hw.length - 1, Math.round(wi * hw.length / toks.length));
      out.push({ t0: vt0 + hw[idx][1] - .05, text: s.join(' '), line: li, last: k === segs.length - 1, lineEnd: vt0 + dur });
      wi += s.length;
    });
  });
  out.forEach((c, i) => { const nx = out[i + 1]; c.t1 = c.last ? Math.min(c.lineEnd + .65, nx ? nx.t0 - .03 : 1e9) : nx.t0 - .03; });
  return out;
}

// ------------------------------------------------------------------ helpers
const P = (c, pts, fill, o = {}) => shape(c, pts, { fill, line: 3.6, ...o });
function T(c, str, x, y, o = {}) {                                    // draws text and records its box for readcheck
  const font = o.font || '64px Jost'; text(c, str, x, y, o);
  const w = measure(c, str, font, o.track || 0), px = parseFloat((font.match(/(\d+(?:\.\d+)?)px/) || [0, 40])[1]);
  const al = o.align || 'left', x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
  if ((o.alpha ?? 1) * c.globalAlpha > .5 && !o.noRec) {
    const m = c.getTransform(), pts = [[x0, y - px * .85], [x0 + w, y + px * .2]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]);
    BOX.push({ id: str + '@' + Math.round(y), text: str, pass: !!o.pass, x0: Math.min(pts[0][0], pts[1][0]), y0: Math.min(pts[0][1], pts[1][1]), x1: Math.max(pts[0][0], pts[1][0]), y1: Math.max(pts[0][1], pts[1][1]) });
  }
}
let CAM = { tx: 0 };
const SHIFT = 90;
function camera(c, cx, cy, z, dx = 0, dy = 0) { c.translate(W / 2 + dx, H / 2 + dy + SHIFT); c.scale(z, z); c.translate(-cx, -cy); }
const pop = (t, t0, d = .35) => back(seg(t, t0, t0 + d), 1.9);
function title(c, t, t0, kicker, lines, o = {}) {                      // kicker (script) above a slab title, popping in
  const u = t - t0; if (u < 0) return; const k = pop(t, t0), a = clamp(u / .15);
  c.save(); c.globalAlpha *= a; c.translate(W / 2, o.y || 170); c.scale(.8 + .2 * k, .8 + .2 * k);
  let y = 0;
  if (kicker) { T(c, kicker, 0, y, { font: '400 62px Oleo', fill: o.kick || PAL.coralD, align: 'center', plate: null }); y += 22; }
  const L = Array.isArray(lines) ? lines : [lines]; let px = o.px || 112;
  while (px > 60 && Math.max(...L.map(l => measure(c, l, `${px}px Slab`))) > 960) px -= 4;
  L.forEach((l, i) => { y += px * 1.08; T(c, l, 0, y, { font: `${px}px Slab`, fill: o.fill || PAL.ink, plate: o.plate || PAL.coral, align: 'center', seed: 4 + i, track: -1 }); });
  c.restore();
}
function sunburst(c, cx, cy, r, fill, t, n = 16, alpha = 1) { rays(c, cx, cy, n, r, fill, { rot: twos(t, 6) * .06, alpha, k: .6 }); }

// ------------------------------------------------------------------ the room (first and last shot)
function door(c, x, y, w, h, open, o = {}) {
  P(c, rect(x - 22, y - 22, w + 44, h + 22), PAL.brown, { seed: 11 });
  if (open > 0.001) {                                                  // light behind the door
    plane(c, rect(x, y, w, h), PAL.mustardL, { grain: .2 });
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); sunburst(c, x + w * .5, y + h * .62, h * 1.2, PAL.mustard, o.t || 0, 14, .9); c.restore();
  }
  const ang = open * 1.38, lw = w * Math.cos(ang), s = Math.sin(ang);
  const leaf = [[x, y - 40 * s], [x + lw, y + 30 * s - 30 * s], [x + lw, y + h + 40 * s], [x, y + h + 40 * s * .2]];
  const q = [[x, y], [x + lw, y - h * .05 * s], [x + lw, y + h + h * .03 * s], [x, y + h]];
  P(c, q, PAL.brownL, { seed: 12, grain: .4 });
  if (lw > 40) {                                                       // panels follow the leaf
    const pw = lw * .62, px = x + lw * .19;
    P(c, rect(px, y + h * .09, pw, h * .34), PAL.brown, { seed: 13, line: 3, grain: .3 });
    P(c, rect(px, y + h * .52, pw, h * .38), PAL.brown, { seed: 14, line: 3, grain: .3 });
    P(c, ellipse(x + lw * .86, y + h * .52, 15 * (lw / w + .3), 15, 14), PAL.mustard, { seed: 15, line: 3 });
  }
}
function room(c, t, o = {}) {
  plane(c, rect(-300, -700, W + 600, 1962), PAL.blueL); plane(c, rect(-300, 900, W + 600, 362), PAL.blue);
  ink(c, [[0, 900], [W, 900]], 6, { seed: 3, taper: false, color: PAL.blueD });
  plane(c, rect(-300, 1262, W + 600, 1400), PAL.kraft); plane(c, rect(-300, 1236, W + 600, 28), PAL.brown);
  ink(c, [[0, 1264], [W, 1264]], 5, { seed: 4, taper: false });
  const d = o.door || 0;
  if (d > .02) { P(c, [[90, 1262], [470, 1262], [470 + 360 * d, 1330], [90 + 140 * d, 1330]], PAL.mustardL, { line: 0, alpha: .75 * d, grain: .1, off: [0, 0] }); }
  door(c, 90, 520, 380, 742, d, { t });
  if (o.box !== false) {                                                // the box of personal belongings
    const bx = 330 + (o.boxDx || 0), by = 1160;
    P(c, spline([[bx + 20, by + 4], [bx - 10, by - 80], [bx + 28, by - 112], [bx + 50, by - 70], [bx + 52, by]], true, 5), PAL.avocado, { seed: 20, line: 3 });
    P(c, rrect(bx + 110, by - 78, 34, 42, 6), PAL.coral, { seed: 21, line: 3 });
    P(c, rrect(bx - 8, by, 240, 132, 6), PAL.kraft, { seed: 22, grain: .45, breaks: .25, shade: [{ pts: [[bx + 150, by], [bx + 240, by], [bx + 240, by + 140], [bx + 150, by + 140]], color: PAL.kraftD, alpha: .55 }] });
    P(c, rect(bx + 80, by, 40, 26), PAL.kraftL, { line: 0, off: [0, 0] });
  }
}

// ------------------------------------------------------------------ scene 1
function s1(c, t) {
  const u = t - VB[0];
  c.save(); camera(c, 540, 900, 1 + .035 * ss(u / 4), -8 * u, 0);
  room(c, t, {});
  const b = blinkAt(t, 3), br = 1 + .006 * Math.sin(t * 2.4);
  spr(c, 'cemas', 770, 1340, 880, { blink: b, sy: br, rot: Math.sin(t * .9) * .4 });
  c.restore();
  title(c, t, K.title, null, ['Dibuang dari', 'rumah sendiri.'], { y: 140, px: 118 });
}

// ------------------------------------------------------------------ scene 2: the garage
function garage(c, t, u) {
  plane(c, rect(-300, -700, W + 600, 2000), PAL.paper); sunburst(c, 640, 780, 1100, PAL.paperD, t, 18);
  P(c, ellipse(660, 800, 330, 330, 40), PAL.mustard, { seed: 30, line: 0, off: [0, 0] });
  plane(c, rect(-200, 1292, W + 400, H), PAL.avocado, { grain: .35 }); ink(c, [[-200, 1294], [W + 200, 1294]], 5, { seed: 5, taper: false });
  P(c, rect(100, 900, 900, 394), PAL.coral, { seed: 31, grain: .45, breaks: .25 });                // house front
  P(c, [[60, 906], [550, 640], [1040, 906]], PAL.plum, { seed: 32, grain: .4 });                    // roof
  P(c, rect(480, 990, 460, 304), '#241D1A', { seed: 33, line: 4 });                               // the garage opening
  plane(c, rect(486, 996, 448, 296), '#3A2F2A', { grain: .5 });
  for (let i = 0; i < 4; i++) P(c, rect(486, 996 + i * 18, 448, 18), PAL.mustard, { seed: 34 + i, line: 2.6, grain: .3 }); // door rolled up
  P(c, rect(150, 990, 250, 150), PAL.blueL, { seed: 38, line: 4 }); ink(c, [[275, 990], [275, 1140]], 4, { seed: 39, taper: false }); ink(c, [[150, 1065], [400, 1065]], 4, { seed: 40, taper: false });
  // the sign hangs from the gable: swings once when Jobs is pushed out
  const sg = K.sign, sw = u > 0 ? Math.sin(seg(t, sg, sg + 1.4) * 9) * (1 - seg(t, sg, sg + 1.4)) * .35 : 0, hang = ss(seg(t, sg, sg + .3)) * .18;
  c.save(); c.translate(400, 700); c.rotate(sw + hang);
  ink(c, [[0, 0], [0, 50]], 4, { seed: 41, taper: false }); ink(c, [[300, 0], [300, 50]], 4, { seed: 42, taper: false });
  c.translate(0, 50); P(c, rrect(-20, 0, 340, 82, 8), PAL.kraftL, { seed: 43, grain: .4 });
  logo(c, 'apple', 150, 41, 54);
  c.restore();
}
function s2(c, t) {
  const u = t - VB[1];
  const xJ = lerp(735, 250, ss(seg(t, K.walk2, K.walk2 + 3.9)));
  const walking = t >= K.walk2 && t < K.walk2 + 3.9;
  c.save(); camera(c, lerp(560, 420, ss(u / 9)), 1000, lerp(1.0, 1.1, ss(u / 9)), 0, 0);
  garage(c, t, u);
  const b = blinkAt(t, 9), yb = walking ? -Math.abs(Math.sin(twos(t, 12) * 12 * Math.PI / 2)) * 5 : 0;
  const carry = { kind: 'box', dx: 40, dy: -26 };
  drawPerson(c, { x: xJ, y: 1300 + yb, s: .78, dir: -1, face: 'sad', blink: b, look: [0, t < K.walk2 ? -4 : 2], walk: walking ? (t - K.walk2) * 6 : null,
    armF: { a1: 1.0, a2: .55 }, armB: { a1: 1.0, a2: .75 }, handF: 'grip', handB: 'grip', prop: carry }, JOBS_YOUNG, t);
  c.restore();
  // "1985" is the title; the age call-out follows the voice
  title(c, t, K.y1985, null, '1985', { y: 130, px: 250 });
  const ca = K.age, k = pop(t, ca, .4);
  if (k > .01) {
    const cx = 800, cy = 600, r = 165 * k;
    dashed(c, [[cx - 100, cy + 120], [cx - 330, cy + 330], [xJ + 20, 960]], 5, 14, 10, 0, PAL.ink, ss(seg(t, ca + .1, ca + .6)));
    P(c, ellipse(cx, cy, r, r, 40), PAL.mustardL, { seed: 50, line: 5 }); P(c, ellipse(cx, cy, r * .86, r * .86, 40), null, { line: 2.4, seed: 51 });
    if (k > .6) { T(c, 'umur', cx, cy - 36, { font: '400 52px Oleo', fill: PAL.coralD, align: 'center' }); T(c, '30', cx, cy + 66, { font: '120px Slab', fill: PAL.ink, plate: PAL.coral, align: 'center' }); }
  }
}

// ------------------------------------------------------------------ scene 3: two small doors
function s3(c, t) {
  const u = t - VB[2];
  plane(c, rect(0, 0, W, H), PAL.teal, { grain: .3 }); sunburst(c, 540, 900, 1400, PAL.tealD, t, 20, .9);
  plane(c, rect(0, 1262, W, H - 1262), PAL.tealD, { grain: .3 });
  c.save(); camera(c, 540, 900, lerp(1.1, 1.0, eo(u / 3)), 0, 0);
  const o1 = ss(seg(t, K.door1, K.door1 + .6)), o2 = ss(seg(t, K.door2, K.door2 + .6));
  // door A: left, hinged on the left; door B: right, hinged on the right (mirrored)
  door(c, 80, 600, 400, 662, o1, { t });
  c.save(); c.translate(W, 0); c.scale(-1, 1); door(c, 80, 600, 400, 662, o2, { t }); c.restore();
  if (o1 > .02) { c.save(); c.beginPath(); c.rect(80, 600, 400 * Math.max(0, 1 - o1 * .9), 662); c.restore(); }
  // what is behind each door
  const wipe = (x, o) => { if (o < .05) return; c.save(); c.beginPath(); c.rect(x, 600, 400, 662); c.clip(); c.globalAlpha = clamp(o * 2); c.restore(); };
  if (o1 > .1) logo(c, 'next', 282, 930, 250, { alpha: clamp((o1 - .15) * 3) });
  if (o2 > .1) { const al = clamp((o2 - .15) * 3); c.save(); c.globalAlpha *= al; P(c, rrect(612, 830, 330, 200, 16), PAL.paper, { seed: 270, line: 4, grain: .2 }); logo(c, 'pixar', 777, 930, 300); c.restore(); }
  c.restore();
  title(c, t, K.t3, 'Langkah 1 dari 3', ['Mulai lagi', 'dari nol.'], { y: 150, px: 100, plate: PAL.mustard, fill: PAL.paper, kick: PAL.mustardL });
}

// ------------------------------------------------------------------ scene 4: listening
const robot = (c, x, y, s, t) => {                                       // a generic wind-up tin toy (not a character from the film)
  const f = Math.floor(twos(t, 12) * 12) % 4, hop = [0, -26, 0, -26][f], leg = [18, 4, -18, 4][f];
  c.save(); c.translate(x, y + hop); c.scale(s, s);
  const I = PAL.ink;
  P(c, [[-34, 50], [-34, 120 + (f % 2 ? 0 : 0)], [-12, 120]], I, { line: 0, off: [0, 0] });
  P(c, rect(-52, 40, 40, 70 + leg * .6), I, { line: 0, off: [0, 0] }); P(c, rect(12, 40, 40, 70 - leg * .6), I, { line: 0, off: [0, 0] });
  P(c, rect(-60, 100 + leg * .6, 60, 20), I, { line: 0, off: [0, 0] }); P(c, rect(10, 100 - leg * .6, 62, 20), I, { line: 0, off: [0, 0] });
  P(c, rrect(-62, -50, 124, 100, 12), I, { line: 0, off: [0, 0] });
  P(c, rect(-96, -36, 34, 18 + leg * .4), I, { line: 0, off: [0, 0] }); P(c, rect(62, -36, 34, 18 - leg * .4), I, { line: 0, off: [0, 0] });
  P(c, rrect(-46, -126, 92, 70, 12), I, { line: 0, off: [0, 0] }); P(c, rect(-3, -158, 6, 34), I, { line: 0, off: [0, 0] }); P(c, ellipse(0, -164, 12, 12, 12), I, { line: 0, off: [0, 0] });
  c.save(); c.translate(-70, 0); c.rotate(twos(t, 12) * 9); P(c, [[-4, -34], [4, -34], [4, 34], [-4, 34]], I, { line: 0, off: [0, 0] }); P(c, ellipse(0, -36, 16, 12, 12), I, { line: 0, off: [0, 0] }); P(c, ellipse(0, 36, 16, 12, 12), I, { line: 0, off: [0, 0] }); c.restore();
  c.restore();
};
function s4(c, t) {
  const u = t - VB[3];
  plane(c, rect(0, 0, W, H), PAL.paper, { grain: .2 }); sunburst(c, 540, 640, 1300, PAL.paperD, t, 22);
  plane(c, rect(0, 1180, W, H - 1180), PAL.avocado, { grain: .35 }); plane(c, rect(0, 1294, W, H), PAL.avocadoD, { grain: .3 });
  c.save(); camera(c, lerp(600, 540, ss(u / 10)), 900, lerp(1.0, 1.05, ss(u / 10)), 0, 0);
  // screen
  P(c, rrect(170, 400, 740, 400, 18), PAL.chrome, { seed: 60 }); P(c, rect(198, 428, 684, 344), PAL.mustardL, { seed: 61, line: 3 });
  if (t < K.toy) {                                                       // storyboard doodles while the artists talk
    for (let i = 0; i < 3; i++) { const x = 214 + i * 214; ink(c, rect(x, 500, 190, 130), 4, { closed: true, seed: 70 + i, color: PAL.inkSoft });
      ink(c, spline([[x + 26, 606], [x + 60, 540], [x + 96, 590], [x + 130, 530], [x + 166, 606]], false, 5), 5, { seed: 75 + i, color: PAL.coralD }); }
    const lab = ss(seg(t, K.t4 + 1.2, K.t4 + 1.8)); if (lab > .05) ink(c, [[214, 700], [860, 700]], 6, { seed: 80, color: PAL.inkSoft, upto: lab });
  } else robot(c, 540, 560, 1.1, t);
  P(c, rect(490, 800, 100, 36), PAL.chromeD, { seed: 62, line: 3 }); P(c, rrect(400, 830, 280, 22, 8), PAL.chromeD, { seed: 63, line: 3 });
  const rb = back(seg(t, K.hasil, K.hasil + .4), 1.6);
  if (rb > .02) { c.save(); c.translate(800, 420); c.rotate(.08); c.scale(rb, rb); P(c, ellipse(0, 0, 150, 120, 40), PAL.paper, { seed: 64, line: 4, grain: .2 }); logo(c, 'toystory', 0, -4, 220); c.restore(); }
  // the group: Jobs (seated, left) listens to three animators
  const bj = blinkAt(t, 5), nod = Math.sin(twos(t, 12) * 2.6) * 3 * (t > K.t4 ? 1 : 0);
  // chair
  P(c, rrect(70, 1120, 70, 180, 8), PAL.kraftD, { seed: 90 }); P(c, rrect(70, 1150, 250, 24, 8), PAL.kraft, { seed: 91 }); ink(c, [[110, 1174], [110, 1296]], 6, { seed: 92, taper: false }); ink(c, [[290, 1174], [290, 1296]], 6, { seed: 93, taper: false });
  drawPerson(c, { x: 200, y: 1292 + nod, s: .98, dir: 1, sit: true, face: 'neutral', blink: bj, look: [3, 0], armF: { a1: 1.5, a2: 1.9 }, armB: { a1: 1.7, a2: 1.5 }, handF: 'flat', handB: 'open' }, JOBS_OLD, t);
  [[650, 0], [790, 1], [930, 2]].forEach(([x, i]) => {
    const g = twos(t + i * .37, 12), act = Math.sin(g * 5 + i * 2);
    drawPerson(c, { x, y: 1300, s: .8, dir: -1, face: i === 1 ? 'happy' : 'neutral', blink: blinkAt(t, 20 + i), look: [-4, 0],
      armF: i === 2 ? { a1: -.2, a2: -1.0 + act * .1 } : { a1: .95 + act * .3, a2: -.3 + act * .6 }, armB: { a1: 1.3, a2: 1.1 }, handF: i === 2 ? 'point' : 'open', handB: 'open' }, ANIM[i], t);
  });
  c.restore();
  title(c, t, K.t4, 'Langkah 2 dari 3', ['Belajar yang', 'belum dikuasai.'], { y: 150, px: 100, plate: PAL.mustard });
}

// ------------------------------------------------------------------ scene 5: focus
const ICN = ['phone', 'cup', 'box', 'clock', 'key', 'bulb', 'gear', 'wifi', 'plug', 'dock', 'filter', 'cable'];
const COL = [PAL.coral, PAL.mustard, PAL.teal, PAL.blue, PAL.avocado, PAL.plum];
const KEEP = [0, 3, 5, 9], STRIKE = [4, 1, 7, 10, 2, 8, 6, 11];
function s5(c, t) {
  const u = t - VB[4];
  plane(c, rect(0, 0, W, H), PAL.paper, { grain: .2 }); plane(c, rect(0, 1262, W, H), PAL.kraft, { grain: .3 });
  const z = lerp(1, 1.12, ss(seg(t, K.four, VB[5])));
  c.save(); camera(c, 540, lerp(780, 760, ss(seg(t, K.four, VB[5]))), z, 0, 0);
  P(c, rrect(50, 430, 980, 660, 14), PAL.kraftD, { seed: 100 }); P(c, rect(78, 456, 924, 608), PAL.tealDD, { seed: 101, line: 3, grain: .5 });
  const cw = 215, ch = 178, gx = 14, x0 = 540 - (4 * cw + 3 * gx) / 2 + 0, y0 = 490;
  const pos = i => [x0 + (i % 4) * (cw + gx), y0 + Math.floor(i / 4) * (ch + gx)];
  const four = ss(seg(t, K.four + .05, K.four + .75)), fade = ss(seg(t, K.four, K.four + .4));
  const target = n => [540 - 135 - 125 + (n % 2) * 270, 640 - 8 + Math.floor(n / 2) * 250];             // 2x2 layout, top-left of each tile
  for (let i = 0; i < 12; i++) {
    const keep = KEEP.indexOf(i), [px, py] = pos(i);
    let x = px, y = py, w = cw, h = ch, al = 1;
    if (keep >= 0) { const [tx, ty] = target(keep); x = lerp(px, tx, four); y = lerp(py, ty, four); w = lerp(cw, 250, four); h = lerp(ch, 230, four); }
    else al = 1 - fade;
    if (al < .01) continue;
    const sI = STRIKE.indexOf(i), ts = sI >= 0 ? K.strike0 + sI * .19 : 1e9, sk = seg(t, ts, ts + .12), sk2 = seg(t, ts + .08, ts + .2);
    const arrive = pop(t, VB[4] + .3 + (i % 4) * .08 + Math.floor(i / 4) * .12, .3);
    const dim = sk > 0 && keep < 0 ? .45 : 1;
    c.save(); c.globalAlpha *= al * clamp(arrive * 2); c.translate(x + w / 2, y + h / 2); c.scale(.9 + .1 * arrive, .9 + .1 * arrive); c.translate(-w / 2, -h / 2);
    P(c, rrect(0, 0, w, h, 12), PAL.paper, { seed: 110 + i, grain: .3, alpha: 1 });
    c.globalAlpha *= dim; icon(c, ICN[i], w / 2, h / 2, Math.min(w, h) * .72, { main: COL[i % 6] });
    c.globalAlpha /= dim;
    if (sk > 0) { ink(c, [[14, 14], [w - 14, h - 14]], 14, { color: PAL.coral, taper: false, upto: sk, seed: 120 + i }); ink(c, [[w - 14, 14], [14, h - 14]], 14, { color: PAL.coral, taper: false, upto: sk2, seed: 140 + i }); }
    c.restore();
  }
  const bx = ss(seg(t, K.four + .6, K.four + 1.0));
  if (bx > .02) ink(c, rrect(540 - 280, 640 - 130 - 8, 560, 506, 24), 10, { closed: true, color: PAL.mustard, upto: bx, seed: 150, taper: false });
  // the 1997 sticker on the board corner
  const sp = back(seg(t, K.y1997, K.y1997 + .35), 1.8);
  if (sp > .02) { c.save(); c.translate(930, 470); c.rotate(.12); c.scale(sp, sp); P(c, ellipse(0, 0, 78, 78, 36), PAL.mustard, { seed: 160, line: 5 }); T(c, '1997', 0, 18, { font: '52px Slab', fill: PAL.ink, align: 'center' }); c.restore(); }
  // Jobs points at the board
  const bj = blinkAt(t, 11), arm = ss(seg(t, VB[4] + 1, VB[4] + 1.6)), st = Math.floor(twos(t, 12) * 12) % 2 ? 1 : 0;
  drawPerson(c, { x: 175, y: 1296, s: .7, dir: 1, face: t > K.strike0 ? 'focus' : 'neutral', blink: bj, look: [3, -3], armF: { a1: lerp(1.3, -.75, arm), a2: lerp(1.5, -.95, arm) + (t > K.strike0 && t < K.four ? st * .08 : 0) }, handF: 'point', handB: 'open' }, JOBS_OLD, t);
  c.restore();
  title(c, t, K.y1997 - .8 > VB[4] ? VB[4] + .55 : VB[4] + .55, 'Langkah 3 dari 3', 'Fokus.', { y: 150, px: 170, plate: PAL.mustard });
}

// ------------------------------------------------------------------ scene 6: the chart
function s6(c, t) {
  const u = t - VB[5];
  plane(c, rect(0, 0, W, H), PAL.blue, { grain: .3 }); sunburst(c, 540, 800, 1500, PAL.blueD, t, 22, .5);
  plane(c, rect(0, 1262, W, H), PAL.blueD, { grain: .3 });
  c.save(); camera(c, 540, lerp(900, 840, ss(u / 6)), 1, 0, 0);
  P(c, rrect(60, 500, 960, 740, 22), PAL.paper, { seed: 170, grain: .3 });
  ink(c, [[130, 560], [130, 1160], [960, 1160]], 7, { seed: 171, taper: false });
  [660, 760, 860, 960, 1060].forEach((y, i) => ink(c, [[130, y], [960, y]], 2.4, { seed: 172 + i, color: PAL.paperDD, taper: false }));
  const pts = spline([[150, 1090], [250, 1120], [340, 1050], [430, 1000], [520, 1020], [620, 900], [720, 840], [820, 780], [930, 730]], false, 8);
  const p = ss(seg(t, K.chart[0], K.chart[1]));
  ink(c, pts, 20, { color: PAL.coral, taper: false, upto: p, seed: 180 });
  const tip = subpath(pts, Math.max(.001, p)).slice(-1)[0];
  if (p > .02 && p < 1) { c.save(); c.translate(tip[0], tip[1]); P(c, ellipse(0, 0, 18, 18, 16), PAL.mustard, { seed: 181, line: 4 }); c.restore(); }
  const rp = back(seg(t, K.chart[1] - .2, K.chart[1] + .35), 1.7);               // the ring-shaped head office, a silhouette
  if (rp > .02) { c.save(); c.translate(780, 640); c.scale(rp, rp);
    P(c, ellipse(0, 0, 190, 84, 40), PAL.ink, { seed: 190, line: 0, off: [0, 0] }); P(c, ellipse(0, 0, 130, 50, 40), PAL.paper, { seed: 191, line: 0, off: [0, 0] });
    P(c, ellipse(0, 0, 100, 34, 40), PAL.avocadoL, { seed: 192, line: 0, off: [0, 0] });
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3; P(c, ellipse(Math.cos(a) * 62, Math.sin(a) * 18, 9, 7, 8), PAL.avocado, { seed: 193 + i, line: 0, off: [0, 0] }); }
    c.restore(); }
  c.restore();
  title(c, t, K.chart[0] - .3, null, ['1997 sampai', 'sekarang.'], { y: 150, px: 112, plate: PAL.mustard, fill: PAL.paper });
}

// ------------------------------------------------------------------ scene 7: the lesson
function icRestart(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s / 100, s / 100); const a = ellipse(0, 0, 54, 54, 40, -2.2, 2.6); ink(c, a, 16, { seed: 200, taper: false, color: PAL.paper });
  const e = a[a.length - 1]; P(c, [[e[0] + 28, e[1] - 6], [e[0] - 22, e[1] - 26], [e[0] - 8, e[1] + 30]], PAL.paper, { seed: 201, line: 3 }); c.restore(); }
function icTarget(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s / 100, s / 100); [[64, PAL.paper], [44, PAL.coral], [24, PAL.paper], [10, PAL.coral]].forEach(([r, f], i) => P(c, ellipse(0, 0, r, r, 28), f, { seed: 210 + i, line: 4 })); c.restore(); }
function s7(c, t) {
  const u = t - VB[6];
  plane(c, rect(0, 0, W, H), PAL.plum, { grain: .3 }); sunburst(c, 540, 800, 1400, '#5C3C5A', t, 18, .8);
  plane(c, rect(0, 1262, W, H), '#583858', { grain: .3 });
  const rows = [[760, 'Mulai lagi', PAL.coral], [1000, 'Belajar yang kurang', PAL.mustard], [1240, 'Fokus', PAL.teal]];
  rows.forEach(([y, lab, col], i) => {
    const ti = K.ic[i], k = pop(t, ti, .4);
    ink(c, ellipse(210, y - 8, 104, 104, 40), 5, { closed: true, color: PAL.pinkD, seed: 220 + i, taper: false });          // empty slots, waiting in the silence
    if (k > .01) { c.save(); c.translate(210, y - 8); c.scale(k, k);
      P(c, ellipse(0, 0, 104, 104, 40), col, { seed: 230 + i, line: 5 });
      if (i === 0) icRestart(c, 0, 0, 100); else if (i === 1) icon(c, 'bulb', 0, 0, 150, { main: PAL.mustardL, light: PAL.paper }); else icTarget(c, 0, 0, 100);
      c.restore(); T(c, lab, 350, y + 14, { font: '700 56px Jost', fill: PAL.paper, alpha: clamp((t - ti) / .08), seed: 9 }); }
  });
  title(c, t, K.t7, 'Pelajarannya:', ['Dibuang', 'bukan akhir.'], { y: 130, px: 120, plate: PAL.coral, fill: PAL.mustardL, kick: PAL.pink });
}

// ------------------------------------------------------------------ scene 8: the door opens
function s8(c, t) {
  const u = t - VB[7];
  const d = ss(seg(t, K.doorOpen[0], K.doorOpen[1]));
  c.save(); camera(c, 540, 900, lerp(1.1, 1.0, eo(u / 5)), 0, 0);
  room(c, t, { door: d, box: false });
  const pk = back(seg(t, K.pieter, K.pieter + .4), 1.6), b = blinkAt(t, 6);
  if (pk > .01) { c.save(); c.translate(760, 1340); c.scale(.7 + .3 * pk, .7 + .3 * pk); c.globalAlpha *= clamp((t - K.pieter) / .15);
    spr(c, 'jempol', 0, 0, 880, { blink: b, sy: 1 + .006 * Math.sin(t * 2.4) }); c.restore(); }
  // the small One Station plaque
  const lp = back(seg(t, K.logo, K.logo + .45), 1.4);
  if (lp > .01 && LOGO) { c.save(); c.translate(780, 300); c.scale(lp, lp); P(c, rrect(-190, -78, 380, 156, 24), PAL.paper, { seed: 240, line: 4, grain: .3 });
    c.drawImage(LOGO, -150, -56, 300, 300 * LOGO.naturalHeight / LOGO.naturalWidth); c.restore(); }
  c.restore();
}

// ------------------------------------------------------------------ transitions and captions
const TR = [
  { b: 4.0, k: 'wipe', cols: [PAL.mustard, PAL.coral] }, { b: 13.4, k: 'iris', n: '1', col: PAL.coral },
  { b: 22.2, k: 'iris', n: '2', col: PAL.mustard }, { b: 32.7, k: 'iris', n: '3', col: PAL.teal },
  { b: 41.7, k: 'wipe', cols: [PAL.blueD, PAL.mustard] }, { b: 48.0, k: 'wipe', cols: [PAL.coral, PAL.plum] },
  { b: 56.11, k: 'iris', n: 'door', col: PAL.coral },
];
function trans(c, t) {
  for (const T0 of TR) {
    if (T0.k === 'wipe') {
      const s = (t - (T0.b - .3)) / .6; if (s < 0 || s > 1) continue; const Wd = 2 * W + 400;
      T0.cols.forEach((col, i) => { const s2 = clamp(s - i * .07) , x0 = lerp(W + 100, -Wd - 100, eio(s2 * 1.0)); if (s2 <= 0 || s2 >= 1) return;
        c.fillStyle = col; c.beginPath(); c.moveTo(x0 + 200, 0); c.lineTo(x0 + Wd + 200, 0); c.lineTo(x0 + Wd, H); c.lineTo(x0, H); c.closePath(); c.fill(); });
      return;
    }
    const cx = 540, cy = 820, R = 1300;
    const closing = t >= T0.b - .45 && t < T0.b, opening = t >= T0.b && t < T0.b + .45; if (!closing && !opening) continue;
    const r = closing ? lerp(0, R, ss(seg(t, T0.b - .45, T0.b))) : lerp(0, R, ss(seg(t, T0.b, T0.b + .45)));
    c.save();
    if (closing) { c.fillStyle = T0.col; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill(); }
    else { c.fillStyle = T0.col; c.beginPath(); c.rect(0, 0, W, H); c.arc(cx, cy, r, 0, TAU, true); c.fill('evenodd'); }
    ink(c, ellipse(cx, cy, r, r, 60), 8, { closed: true, seed: 250, taper: false });
    const nr = closing ? 1 - ss(seg(t, T0.b - .12, T0.b)) * 0 : 1 - ss(seg(t, T0.b, T0.b + .18));
    c.globalAlpha = nr; const big = clamp(r / 300, 0, 1) * 420;
    if (T0.n === 'door') { if (big > 20) { P(c, rrect(cx - big * .28, cy - big * .5, big * .56, big, 8), PAL.brownL, { seed: 251, line: 5 }); } }
    else T(c, T0.n, cx, cy + big * .36, { font: `${Math.round(big)}px Slab`, fill: PAL.paper, plate: PAL.coralD, align: 'center', noRec: true });
    c.restore(); return;
  }
}
function caption(c, t) {
  const s = CAPS.find(x => t >= x.t0 && t < x.t1); if (!s) return;
  const u = t - s.t0, k = back(seg(u, 0, .2), 1.5);
  const f = fit(c, s.text, '600 {px}px Jost', 46, 800, 2, 40), lh = f.px * 1.2, h = f.lines.length * lh + 50, w = 930, cx = 540, top = 1470;
  c.save(); c.translate(cx, top + h / 2); c.scale(.92 + .08 * k, .92 + .08 * k); c.globalAlpha *= clamp(u / .1);
  P(c, rrect(-w / 2 + 8, -h / 2 + 10, w, h, 28), PAL.ink, { line: 0, off: [0, 0], alpha: .22 });
  P(c, rrect(-w / 2, -h / 2, w, h, 28), PAL.paper, { seed: 260, line: 5, grain: .25, breaks: .12 });
  star(c, -w / 2 + 6, -h / 2 + 8, 26, { fill: PAL.mustard, line: 3, rot: t * .9, n: 6 }); star(c, w / 2 - 6, h / 2 - 8, 26, { fill: PAL.coral, line: 3, rot: -t * .9, n: 6 });
  f.lines.forEach((l, i) => text(c, l, 0, -h / 2 + 25 + lh * (i + .8) + f.px * .06, { font: f.font, fill: PAL.ink, align: 'center', seed: 8 }));
  c.restore();
  const hw = Math.max(...f.lines.map(l => measure(c, l, f.font)));
  f.lines.forEach((l, i) => BOX.push({ id: 'cap:' + l, text: l, pass: true, x0: cx - measure(c, l, f.font) / 2, x1: cx + measure(c, l, f.font) / 2, y0: top + 25 + lh * i, y1: top + 25 + lh * (i + 1) }));
}

export function renderFilm(g, t) {
  BOX = []; t = Math.max(0, Math.min(t, K.DUR - .001)); setClock(t);
  g.save(); g.fillStyle = PAL.paper; g.fillRect(0, 0, W, H);
  const i = VB.filter(v => t >= v).length - 1;
  [s1, s2, s3, s4, s5, s6, s7, s8][i](g, t);
  trans(g, t); caption(g, t);
  g.restore(); paperFinish(g, W, H, 1);
}

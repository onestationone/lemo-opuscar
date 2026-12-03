// People for the film, drawn with the Mid-century Cartoon engine (same rig as the demo's owner, new wardrobe).
// Steve Jobs is a stylised illustration made from the user's two reference photos: 1985 (dark jacket, green bow tie, longer dark hair)
// and the later years (black turtleneck, round rimless glasses, grey stubble, short hair). Animators are generic stand-ins.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, reg, twos } from './engine/toon.js';
import { armJoints, drawHand } from './engine/chars.js';

export const JOBS_OLD = { top: '#3A3532', topD: '#26211F', trouser: PAL.blueD, trouserD: '#46607F', shoe: '#B9BEB9', hair: '#9A958E', skin: PAL.skin, glasses: true, beard: true, hairKind: 'cap', collar: 'turtle' };
export const JOBS_YOUNG = { top: '#4E423D', topD: '#352C28', trouser: '#2E2825', trouserD: '#1E1A18', shoe: PAL.ink, hair: '#3A2621', skin: PAL.skin, bow: PAL.avocado, hairKind: 'long', collar: 'shirt' };
export const ANIM = [
  { top: PAL.coral, topD: PAL.coralD, trouser: PAL.plum, trouserD: '#4D3149', shoe: PAL.ink, hair: '#2B2420', skin: PAL.skinD, hairKind: 'bob', collar: 'turtle' },
  { top: PAL.mustard, topD: PAL.mustardD, trouser: PAL.tealD, trouserD: PAL.tealDD, shoe: PAL.ink, hair: '#7B4B2E', skin: PAL.skin, hairKind: 'cap2', collar: 'plain' },
  { top: PAL.teal, topD: PAL.tealD, trouser: '#5B4B3E', trouserD: '#3E322A', shoe: PAL.ink, hair: '#C9955D', skin: '#E7B48E', hairKind: 'long2', collar: 'plain' },
];

// pose: { x, y, s, dir, face, blink, look:[dx,dy], armF:{a1,a2}, armB:{a1,a2}, handF, handB, sit, walk (phase number), prop:{kind:'box'} }
export function drawPerson(ctx, pose, st, t = 0) {
  const face = pose.face || 'neutral';
  ctx.save(); ctx.translate(pose.x, pose.y); ctx.scale((pose.s ?? 1) * (pose.dir ?? 1), pose.s ?? 1);
  if (pose.shadow !== false) { ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(6, 2, pose.sit ? 130 : 86, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  if (pose.sit) ctx.translate(0, 150);
  const view = 'q';
  const sleeveCol = st.top, P = { ...pose, view };
  const arm = w => { const J = armJoints(P, w);
    const Pt = spline([J.sh, [(J.sh[0] + J.el[0]) / 2, (J.sh[1] + J.el[1]) / 2], J.el, [(J.el[0] + J.ha[0]) / 2, (J.el[1] + J.ha[1]) / 2], J.ha], false, 6);
    ink(ctx, Pt, 26, { seed: w === 'F' ? 60 : 70, taper: false, wob: 0.08 });
    const o = reg(w === 'F' ? 60 : 70, 1);
    ink(ctx, move(Pt, o[0] * 0.6, o[1] * 0.6), 17, { seed: 71, taper: false, wob: 0.05, color: sleeveCol });
    if (st.hairKind === 'long') { const a = J.a2, cx = J.ha[0] - Math.cos(a) * 8, cy = J.ha[1] - Math.sin(a) * 8; ink(ctx, [[cx + Math.cos(a + 1.57) * 12, cy + Math.sin(a + 1.57) * 12], [cx - Math.cos(a + 1.57) * 12, cy - Math.sin(a + 1.57) * 12]], 5, { seed: 72, taper: false, color: PAL.white }); }
    return J; };
  const hand = (J, w) => drawHand(ctx, J.ha[0], J.ha[1], J.a2, pose[w === 'F' ? 'handF' : 'handB'] || 'open', w === 'F' ? -1 : 1, 1, st.skin);
  // back arm first
  const JB = arm('B'); hand(JB, 'B');
  // legs
  const legCol = (c, i) => ({ fill: c, line: 3.8, seed: 42 + i, grain: 0.3, breaks: 0.15 });
  if (pose.sit) {
    const leg = (Pt, seed, col) => { ink(ctx, Pt, 44, { seed, taper: false, wob: 0.05 }); const o = reg(seed, 1); ink(ctx, move(Pt, o[0] * 0.6, o[1] * 0.6), 35, { seed: seed + 1, taper: false, wob: 0.04, color: col }); };
    leg([[-8, -128], [94, -134], [100, -30]], 44, st.trouserD); shape(ctx, spline([[86, -20], [112, -24], [142, -10], [138, 0], [86, 0]], true, 4), { fill: st.shoe, line: 2.6, seed: 47, grain: 0.1, off: [0, 0] });
    leg([[18, -128], [118, -136], [128, -30]], 46, st.trouser); shape(ctx, spline([[112, -20], [138, -24], [168, -10], [164, 0], [112, 0]], true, 4), { fill: st.shoe, line: 2.6, seed: 48, grain: 0.1, off: [0, 0] });
  } else if (pose.walk != null) {
    const f = Math.floor(pose.walk + 1e-6) % 4;       // four drawings: reach, pass, reach (other leg), pass
    const A = [[[-4, -286], [30, -160], [58, -26]], [[-4, -286], [-34, -160], [-62, -26]]];
    const Pa = [[[0, -286], [8, -170], [8, -34]], [[0, -286], [-6, -190], [-4, -80]]];
    const sets = [[A[0], A[1]], [Pa[0], Pa[1]], [A[1], A[0]], [[[0, -286], [-6, -190], [-4, -80]], [[0, -286], [8, -170], [8, -34]]]];
    const [front, back] = sets[f];
    const leg = (Pt, seed, col) => { ink(ctx, Pt, 44, { seed, taper: false, wob: 0.05 }); const o = reg(seed, 1); ink(ctx, move(Pt, o[0] * 0.6, o[1] * 0.6), 35, { seed: seed + 1, taper: false, wob: 0.04, color: col }); };
    const shoe = Pt => { const [x, y] = Pt[2]; shape(ctx, spline([[x - 18, y - 12], [x + 6, y - 15], [x + 30, y - 6], [x + 26, y + 2], [x - 18, y + 2]], true, 4), { fill: st.shoe, line: 2.6, seed: 49, grain: 0.1, off: [0, 0] }); };
    leg(back, 40, st.trouserD); shoe(back); leg(front, 42, st.trouser); shoe(front);
  } else {
    const legs = [[[-40, -286], [4, -286], [-4, -26], [-30, -26]], [[-2, -286], [44, -286], [34, -26], [10, -26]]];
    legs.forEach((L, i) => {
      shape(ctx, L, { ...legCol(i ? st.trouser : st.trouserD, i), shade: i === 1 ? [{ pts: [[26, -290], [60, -290], [60, 0], [22, 0]], color: st.trouserD, alpha: 0.5 }] : null });
      const ax = (L[2][0] + L[3][0]) / 2;
      shape(ctx, spline([[ax - 16, -12], [ax + 6, -15], [ax + 28, -6], [ax + 24, 0], [ax - 16, 0]], true, 4), { fill: st.shoe, line: 2.6, seed: 50 + i, grain: 0.1, off: [0, 0] });
    });
  }
  // torso
  const torso = spline([[-52, -380], [-40, -398], [40, -398], [52, -380], [44, -310], [46, -282], [-44, -282], [-46, -310]], true, 6);
  const long = st.hairKind === 'long';
  shape(ctx, torso, { fill: st.top, line: 4.2, seed: 50, grain: 0.35, breaks: 0.2, shade: [{ pts: [[22, -400], [70, -400], [70, -270], [26, -270]], color: st.topD, alpha: 0.55 }] });
  if (long) {                                    // jacket over a white shirt, lapels, green bow tie
    shape(ctx, [[-4, -398], [40, -398], [30, -340], [14, -310]], { fill: PAL.white, line: 2.6, seed: 54, grain: 0.1, breaks: 0.3 });
    ink(ctx, [[-4, -398], [14, -316], [-6, -290]], 3, { seed: 55, taper: false });
    ink(ctx, [[40, -398], [22, -318], [30, -290]], 3, { seed: 56, taper: false });
    shape(ctx, [[18, -400], [2, -412], [2, -388]], { fill: st.bow, line: 2.4, seed: 57, grain: 0, breaks: 0 });
    shape(ctx, [[18, -400], [34, -412], [34, -388]], { fill: st.bow, line: 2.4, seed: 58, grain: 0, breaks: 0 });
    shape(ctx, rrect(13, -407, 10, 14, 3), { fill: PAL.avocadoD, line: 2, seed: 59, grain: 0, breaks: 0 });
  } else if (st.collar === 'turtle') {
    shape(ctx, rrect(-22, -428, 46, 34, 11), { fill: st.top, line: 3.4, seed: 52, grain: 0.3, breaks: 0.2 });
    for (let i = 0; i < 2; i++) ink(ctx, [[-17, -420 + i * 11], [19, -420 + i * 11]], 2, { seed: 53 + i, color: st.topD, taper: false });
  }
  drawHead(ctx, pose, st, face);
  // held props sit between the palms, in front of the body and behind the front arm
  const JF = armJoints(P, 'F');
  if (pose.prop) drawProp(ctx, pose.prop, JF, JB);
  const JFd = arm('F'); hand(JFd, 'F');
  ctx.restore();
}

function drawProp(ctx, prop, JF, JB) {
  if (prop.kind !== 'box') return;
  const cx = (JF.ha[0] + JB.ha[0]) / 2 + (prop.dx ?? 36), cy = (JF.ha[1] + JB.ha[1]) / 2 + (prop.dy ?? -30);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(prop.rot ?? 0);
  // things sticking out of the box: a plant leaf, a mug, a framed photo
  shape(ctx, spline([[-30, -50], [-50, -120], [-22, -150], [-8, -110], [-8, -50]], true, 6), { fill: PAL.avocado, line: 3, seed: 140, grain: 0.3 });
  shape(ctx, spline([[-8, -52], [14, -130], [44, -126], [30, -52]], true, 6), { fill: PAL.avocadoD, line: 3, seed: 141, grain: 0.3 });
  shape(ctx, rrect(36, -92, 34, 40, 6), { fill: PAL.coral, line: 3, seed: 142, grain: 0.2 });
  shape(ctx, rrect(-76, -84, 36, 42, 3), { fill: PAL.mustard, line: 3, seed: 143, grain: 0.2, breaks: 0.2 });
  shape(ctx, rect(-72, -80, 28, 32), { fill: PAL.blueL, line: 0, seed: 144, grain: 0.1, off: [0, 0] });
  shape(ctx, rrect(-92, -50, 184, 118, 6), { fill: PAL.kraft, line: 4, seed: 145, grain: 0.45, breaks: 0.25, shade: [{ pts: [[30, -52], [100, -52], [100, 70], [30, 70]], color: PAL.kraftD, alpha: 0.55 }] });
  ink(ctx, [[-92, -50], [92, -50]], 6, { seed: 146, color: PAL.kraftD, taper: false });
  shape(ctx, rect(-18, -50, 36, 22), { fill: PAL.kraftL, line: 0, seed: 147, grain: 0.2, off: [0, 0] });
  ctx.restore();
}

function hairShapes(ctx, st, side) {
  if (st.hairKind === 'cap') {                   // short grey hair at the back and sides only
    shape(ctx, spline([[-58, -492], [-48, -532], [-24, -548], [-18, -526], [-34, -508], [-44, -470], [-48, -446], [-56, -462]], true, 5), { fill: st.hair, line: 0, seed: 65, grain: 0.35, off: [0, 0] });
  } else if (st.hairKind === 'long') {           // dark, thick, swept back over the ear
    shape(ctx, spline([[-6, -572], [-58, -552], [-82, -504], [-80, -466], [-70, -450], [-52, -452], [-44, -470], [-38, -490], [-8, -520], [30, -522], [58, -518], [64, -542], [36, -566]], true, 6), { fill: st.hair, line: 0, seed: 65, grain: 0.3 });
  } else if (st.hairKind === 'bob') {
    shape(ctx, spline([[-6, -568], [-60, -546], [-80, -490], [-78, -430], [-60, -410], [-44, -432], [-40, -490], [-8, -520], [30, -524], [60, -516], [64, -540], [36, -564]], true, 6), { fill: st.hair, line: 0, seed: 65, grain: 0.3 });
  } else if (st.hairKind === 'long2') {
    shape(ctx, spline([[-6, -568], [-60, -548], [-84, -498], [-86, -430], [-96, -392], [-70, -396], [-48, -430], [-38, -490], [-8, -520], [30, -522], [60, -516], [64, -540], [36, -564]], true, 6), { fill: st.hair, line: 0, seed: 65, grain: 0.3 });
  } else {
    shape(ctx, spline([[-6, -566], [-56, -546], [-72, -500], [-66, -462], [-46, -480], [-38, -500], [-8, -520], [28, -522], [58, -516], [62, -540], [34, -562]], true, 6), { fill: st.hair, line: 0, seed: 65, grain: 0.3 });
  }
}

function drawHead(ctx, pose, st, face) {
  const blink = pose.blink ?? 0, look = pose.look || [0, 0];
  if (st.hairKind !== 'cap') hairShapes(ctx, st, false);
  const chain = [[52, -488], [50, -512], [34, -538], [-6, -552], [-44, -536], [-60, -496], [-56, -454], [-38, -424], [-8, -410], [22, -412], [38, -424], [44, -442], [52, -458]];
  const head = [...spline(chain, false, 6), [88, -470]];
  shape(ctx, head, { fill: st.skin, line: 4, seed: 66, grain: 0.15, breaks: 0.12 });
  // ear
  shape(ctx, ellipse(-22, -462, 9, 14, 14), { fill: st.skin, line: 2.6, seed: 67, grain: 0, breaks: 0.1 });
  if (st.hairKind === 'cap') hairShapes(ctx, st, true);
  else if (st.hairKind === 'long') shape(ctx, spline([[-48, -520], [-14, -566], [40, -556], [60, -520], [44, -512], [14, -516], [-20, -506]], true, 6), { fill: st.hair, line: 0, seed: 68, grain: 0.3 });
  else shape(ctx, spline([[-44, -522], [-12, -562], [40, -552], [58, -522], [40, -514], [8, -512], [-20, -506]], true, 6), { fill: st.hair, line: 0, seed: 68, grain: 0.3 });
  if (st.beard) {                                // grey stubble over the jaw and chin
    shape(ctx, spline([[-48, -458], [-38, -424], [-8, -408], [22, -410], [40, -424], [46, -444], [32, -448], [18, -440], [-4, -444], [-28, -450]], true, 6), { fill: '#B4AFA7', line: 0, seed: 69, grain: 0.9, alpha: 0.85, off: [0, 0] });
  }
  const E = [[6, -490], [38, -493]];
  E.forEach(([x, y], i) => eye(ctx, x + look[0], y + look[1], face, blink, i, i === 1 ? 0.78 : 1));
  if (st.glasses) {                              // round rimless glasses: a thin ring and the bridge
    ink(ctx, ellipse(6, -490, 19, 19, 28), 2.6, { closed: true, seed: 120, taper: false, color: PAL.inkSoft });
    ink(ctx, ellipse(40, -493, 16, 17, 28), 2.6, { closed: true, seed: 121, taper: false, color: PAL.inkSoft });
    ink(ctx, [[25, -492], [24, -492]], 2.6, { seed: 122, taper: false });
    ink(ctx, [[-13, -492], [-48, -498]], 2.6, { seed: 123, taper: false, color: PAL.inkSoft });
  }
  ink(ctx, spline([[40, -480], [30, -460], [44, -456]], false, 4), 3.2, { seed: 64 });
  mouth(ctx, 28, -430, face);
}

function eye(ctx, x, y, face, blink, i, sx = 1) {
  if (face === 'happy' || blink > 0.5) {
    ink(ctx, face === 'happy' ? [[x - 8 * sx, y + 3], [x, y - 5], [x + 8 * sx, y + 3]] : [[x - 8 * sx, y], [x + 8 * sx, y]], 4, { seed: 80 + i, taper: false });
  } else {
    const r = face === 'wow' ? 8.5 : 6.8;
    shape(ctx, ellipse(x, y, r * 0.8 * sx, r * 1.3, 14), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] });
    shape(ctx, ellipse(x + 1.5, y - 3.5, 2.2, 2.6, 8), { fill: PAL.white, line: 0, grain: 0, off: [0, 0] });
  }
  const by = face === 'wow' ? y - 25 : y - 19;
  if (face === 'sad') ink(ctx, [[x - 9 * sx, by + 3], [x + 9 * sx, by - 4]].map(([a, b]) => [i ? a : a, b]), 3.4, { seed: 90 + i, taper: true });
  else ink(ctx, [[x - 9 * sx, by], [x + 9 * sx, by - 2]], 3.4, { seed: 90 + i, taper: true });
}
function mouth(ctx, x, y, face) {
  if (face === 'happy') shape(ctx, spline([[x - 16, y - 6], [x + 12, y - 8], [x + 4, y + 11], [x - 10, y + 9]], true, 6), { fill: PAL.coralD, line: 3.2, seed: 95, grain: 0, breaks: 0 });
  else if (face === 'sad') ink(ctx, spline([[x - 12, y + 4], [x - 1, y - 3], [x + 9, y + 4]], false, 5), 3.4, { seed: 100 });
  else if (face === 'smile') ink(ctx, spline([[x - 14, y - 4], [x, y + 8], [x + 12, y - 6]], false, 5), 3.6, { seed: 99 });
  else if (face === 'focus') { ink(ctx, [[x - 12, y], [x + 8, y - 2]], 3.4, { seed: 97 }); }
  else ink(ctx, spline([[x - 12, y - 2], [x - 1, y + 4], [x + 9, y - 3]], false, 5), 3.4, { seed: 100 });
}

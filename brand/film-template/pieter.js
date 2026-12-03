// Pieter: the user's own hand-drawn poses (assets/pieter/*.png), with a blink drawn in code over the eyes.
import { hash, ss, lerp } from './engine/toon.js';
export const SPR = {};
export async function loadSprites() {
  for (const n of ['cemas', 'jempol']) { const im = new Image(); im.src = `assets/pieter/${n}.png`; try { await im.decode(); SPR[n] = im; } catch (e) { } }
}
// eye boxes per sprite (sprite pixels: x, y, rx, ry, rotation) and the skin colour the lids are filled with
const EYES = {"cemas": {"skin": "#e39a76", "eyes": [[148, 166, 17, 11, -6], [188, 169, 7, 9, 0]]}, "jempol": {"skin": "#e8a37c", "eyes": [[102, 148, 12.5, 10.5, 0], [160, 147, 12.5, 10.5, 0]]}};
// draw sprite n with anchor ax (0..1 of its width) at x and its bottom at y, height h
export function spr(c, n, x, y, h, o = {}) {
  const im = SPR[n]; if (!im) return; const w = im.naturalWidth * h / im.naturalHeight, ax = o.ax ?? .5;
  c.save(); c.translate(x, y); c.rotate((o.rot || 0) * Math.PI / 180); c.scale(o.sx || 1, o.sy || 1);
  c.drawImage(im, -w * ax, -h, w, h);
  const E = EYES[n];
  if (E && o.blink > .02) {
    const k = h / im.naturalHeight; c.translate(-w * ax, -h); c.scale(k, k);
    const f = o.blink, se = f < .6 ? 0 : ss((f - .6) / .4);
    for (const [ex, ey, rx, ry, rot] of E.eyes) {
      c.save(); c.translate(ex, ey); c.rotate(rot * Math.PI / 180);
      const lidY = -ry * 1.25 + f * (ry * 2.5 + 1), lineY = lerp(lidY, ry * .25, se);
      c.save(); c.beginPath(); c.rect(-rx * 2, -ry * 2, rx * 4, lidY + ry * 2 + (se > .5 ? ry * 3 : 0)); c.clip();
      c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx * 1.3);
      g.addColorStop(0, E.skin); g.addColorStop(.72, E.skin); g.addColorStop(1, E.skin + '00'); c.fillStyle = g;
      c.beginPath(); c.arc(0, 0, rx * 1.3, 0, Math.PI * 2); c.fill(); c.restore();
      c.strokeStyle = '#2b1d18'; c.lineWidth = Math.max(1.8, ry * .24); c.lineCap = 'round';
      c.beginPath(); c.moveTo(-rx, lineY - ry * .12); c.quadraticCurveTo(0, lineY + ry * (.32 + .18 * f), rx, lineY - ry * .12); c.stroke();
      c.restore();
    }
  }
  c.restore();
}
export function blinkAt(t, seed = 0) {
  for (let k = Math.floor(t / 3.2) - 1; k <= Math.floor(t / 3.2) + 1; k++) {
    const b0 = k * 3.2 + 1.3 + 1.4 * hash(k * 7.3 + seed), u = (t - b0) / .2;
    if (u > 0 && u < 1) return Math.pow(Math.sin(u * Math.PI), .7);
  }
  return 0;
}

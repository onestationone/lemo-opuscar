// Pieter's performance: one keyframe per acting beat, times from timeline.json (S = scene starts, V = voice windows).
// Hand targets are in the figure's own space (feet at 0,0; shoulders at about y=-210). b = blend time into the key.
export function makeActing(S,V){
  const idle={lx:-54,ly:-120,rx:54,ry:-120,hl:'open',hrt:'open'};
  const chin={rx:16,ry:-226,hrt:'fist'};                       // right hand at the chin
  const hip={lx:-47,ly:-134,hl:'fist'};                        // left fist on the hip
  return [
   {t:0,...idle,smile:.55,gr:.15},
   // 1  hook: thinking, curious, then a half-smile at "kan?"
   {t:1.35,b:.7,...chin,...hip,smile:.55,bl:.2,br:.5,hrot:-3,turn:-.15},
   {t:1.9,b:.45,...chin,...hip,gx:-.8,gy:.1,smile:.5,br:.6,hrot:-4,turn:-.3},
   {t:2.95,b:.35,...chin,...hip,gx:.1,gy:0,smile:.9,gr:.35,bl:.6,br:.7,hrot:-2,turn:0},
   {t:4.2,b:.35,...chin,...hip,smile:.9,gr:.25,bl:.4,br:.7,hrot:-9,hxo:-3,turn:.1,gx:-.2},
   // 2  studi: at the laptop, checking
   {t:5.05,b:.55,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1,gy:.55,gx:-.1,smile:.35,gr:0,bl:.1,br:.1,hrot:2,hyo:3,turn:0},
   {t:7.2,b:.4,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1,gy:.5,smile:.3,bl:.7,br:.7,hrot:0,hyo:2},
   {t:8.55,b:.4,lx:-132,ly:-224,rx:30,ry:-106,hl:'point',hrt:'flat',lap:1,typ:.4,gx:-.9,gy:-.1,smile:.5,bl:.1,br:.1,hrot:-6,turn:-.4,lean:-3},
   {t:9.85,b:.4,lx:-138,ly:-244,rx:30,ry:-106,hl:'point',hrt:'flat',lap:1,typ:0,gx:.3,gy:.1,smile:.55,hrot:-4,turn:-.3,lean:-3},
   // 3  sumber: stands straight, relieved, then doubt
   {t:S.s3+.35,b:.55,lx:-30,ly:-178,hl:'fist',rx:54,ry:-120,hrt:'open',lap:0,smile:.35,gx:-.2,hrot:0,lean:0,hxo:0,hyo:0,turn:0},
   {t:V.s3a[0]+.4,b:.3,lx:-30,ly:-178,hl:'fist',rx:54,ry:-120,hrt:'open',smile:.8,gr:.2,bl:.3,br:.3,gx:.1,gy:0},
   {t:V.s3a[1]+.05,b:.3,lx:-30,ly:-178,hl:'fist',rx:54,ry:-120,hrt:'open',smile:.5,bl:.5,br:.5,eo:1.08},
   {t:V.s3b[0]+.4,b:.55,lx:-30,ly:-178,hl:'fist',rx:54,ry:-120,hrt:'open',smile:-.05,bl:.3,br:-.1,bt:.35,gx:-.85,gy:.1,hrot:-3,turn:-.3,eo:.9},
   {t:V.s3b[1]-.8,b:.4,lx:-30,ly:-178,hl:'fist',rx:54,ry:-120,hrt:'open',smile:-.1,bt:.45,gx:-.95,gy:.15,hrot:-4,turn:-.4,eo:.85},
   // 4  hasil: serious, hand on chin, the other arm across
   {t:S.s4+.35,b:.6,...chin,lx:32,ly:-170,hl:'fist',smile:-.25,gr:0,bl:-.2,br:-.2,bt:.5,gx:-.5,gy:.1,hrot:-2,turn:-.2,eo:.92,lean:0,hxo:0,hyo:0},
   {t:V.s4b[0]+.1,b:.3,...chin,lx:32,ly:-170,hl:'fist',smile:-.3,bl:-.3,br:-.3,bt:.6,gx:-.95,gy:-.35,turn:-.4,eo:.8},
   {t:V.s4b[0]+1.7,b:.5,...chin,lx:32,ly:-170,hl:'fist',smile:-.25,bt:.5,gx:.1,gy:.1,turn:0,eo:.9},
   // 5  batas: curious smile, asks us to notice, points at the checker, a finger up
   {t:S.s5+.4,b:.6,rx:34,ry:-182,hrt:'open',lx:-54,ly:-120,hl:'open',smile:.55,gr:.1,bl:-.05,br:.75,bt:-.1,gx:-.6,gy:.2,hrot:6,hyo:-3,turn:-.25,eo:1,lean:2},
   {t:V.s5a[0]+1.0,b:.35,rx:34,ry:-182,hrt:'open',lx:-128,ly:-176,hl:'point',smile:.5,br:.7,gx:-.85,gy:.45,hrot:3,turn:-.4},
   {t:V.s5b[0]+.1,b:.35,rx:34,ry:-182,hrt:'open',lx:-54,ly:-120,hl:'open',smile:.6,br:.7,gx:.2,gy:0,hrot:5,turn:-.1},
   {t:V.s5b[1]-.7,b:.35,rx:134,ry:-300,hrt:'point',lx:-54,ly:-120,hl:'open',smile:.65,bl:.4,br:.8,gx:.1,gy:-.1,hrot:2,turn:0},
   // 6  cek: a small wind-up, two thumbs, happy eyes, a look at the stamp
   {t:S.s6+.35,b:.5,...idle,smile:.6,gr:.1,bl:.2,br:.2,hrot:0,turn:0,gx:0,gy:0},
   {t:V.s6a[1]-.75,b:.3,lx:-58,ly:-112,rx:58,ry:-112,hl:'fist',hrt:'fist',smile:.7,lean:-3,hxo:-2,hyo:4,bl:.3,br:.3},
   {t:V.s6a[1]-.25,b:.3,lx:-140,ly:-238,rx:140,ry:-238,hl:'thumb',hrt:'thumb',smile:.95,gr:.55,happy:.9,lean:0,hxo:0,hyo:-2,hrot:3},
   {t:V.s6c[0]+.35,b:.25,lx:-140,ly:-238,rx:140,ry:-238,hl:'thumb',hrt:'thumb',smile:.95,gr:.4,happy:0,gx:-.95,gy:-.2,turn:-.5,hrot:-4,bl:.4,br:.4},
   {t:V.s6c[1]+.15,b:.3,lx:-140,ly:-238,rx:140,ry:-238,hl:'thumb',hrt:'thumb',smile:1,gr:.5,happy:.9,gx:0,gy:0,turn:0,hrot:2},
   // 7  penutup
   {t:S.s7+.5,b:.45,lx:-146,ly:-256,rx:146,ry:-256,hl:'thumb',hrt:'thumb',smile:1,gr:.85,happy:1,hrot:0,turn:0,lean:0,hyo:-3},
   {t:S.s7+2.8,b:.5,lx:-146,ly:-256,rx:146,ry:-256,hl:'thumb',hrt:'thumb',smile:1,gr:.7,happy:1,hrot:3,turn:0}
  ];
}

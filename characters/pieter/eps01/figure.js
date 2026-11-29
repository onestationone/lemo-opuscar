// Pieter, drawn entirely in code (no image pixels). A 2.5D rig: legs, torso, head, two-bone IK arms, a face with
// blink / brows / gaze / lip-sync, and a keyframed acting track. Feet are at the origin, up is -y, ~365 px tall at scale 1.
import {clamp,lerp,seg,ss,eio,eo,back,hash,TAU} from '/core/lib.js';
let CURPASS='both';

const INK='#3a2a22';
let SKIN='#f3cba7',SKIN_S='#e3a982',HAIR='#3a3027',HAIR_H='#5d4d3d',JACK='#52603f',JACK_S='#3f4a31',JACK_L='#64734e',
      TEE='#9a919d',TEE_S='#80778a',JEAN='#4b5f98',JEAN_S='#3b4b7e',SHOE='#d8d2e4',SOLE='#8d86a3',STRAP='#8b5b3a',STRAP_D='#6b432a',
      BLUSH='#ee8f86',MOUTH='#74292c',TONGUE='#e5737c';
let HAIRSTYLE='spiky';
export function setPalette(p){const m={skin:'SKIN',skinS:'SKIN_S',hair:'HAIR',hairH:'HAIR_H',jack:'JACK',jackS:'JACK_S',jackL:'JACK_L',tee:'TEE',teeS:'TEE_S',jean:'JEAN',jeanS:'JEAN_S',shoe:'SHOE',strap:'STRAP',strapD:'STRAP_D'};
  const set={SKIN:v=>SKIN=v,SKIN_S:v=>SKIN_S=v,HAIR:v=>HAIR=v,HAIR_H:v=>HAIR_H=v,JACK:v=>JACK=v,JACK_S:v=>JACK_S=v,JACK_L:v=>JACK_L=v,TEE:v=>TEE=v,TEE_S:v=>TEE_S=v,JEAN:v=>JEAN=v,JEAN_S:v=>JEAN_S=v,SHOE:v=>SHOE=v,STRAP:v=>STRAP=v,STRAP_D:v=>STRAP_D=v};
  for(const k in p){if(m[k])set[m[k]](p[k]);} if(p.hairStyle)HAIRSTYLE=p.hairStyle;}
const L1=50,L2=46;
const HS=1.42;                           // head scale: a big cartoon head on a small body                       // upper arm, forearm

export const BASE={x:0,shift:0,lean:0,hxo:0,hyo:0,hrot:0,turn:0,gx:0,gy:0,bl:0,br:0,bt:0,eo:1,happy:0,smile:.5,gr:0,mw:1,
  lx:-54,ly:-120,rx:54,ry:-120,lap:0,typ:0,hl:'open',hrt:'open'};
const ARM=new Set(['lx','ly','rx','ry']);
const DISC=['hl','hrt'];

let KEYS=[];
export function setActing(keys){KEYS=keys.map(k=>({...BASE,b:.5,...k}));}
const mix=(a,b,e,ea)=>{const o={};for(const k in BASE){if(DISC.includes(k))o[k]=e>.5?b[k]:a[k];else o[k]=lerp(a[k],b[k],ARM.has(k)?ea:e);}return o;};
export function makeKeys(keys){return keys.map(k=>({...BASE,b:.5,...k}));}
export function poseAt(t,KEYS_=KEYS){const KEYS=KEYS_;
  if(t<=KEYS[0].t)return {...KEYS[0]};
  for(let i=0;i<KEYS.length-1;i++){const a=KEYS[i],b=KEYS[i+1];
    if(t<b.t){const s=b.t-b.b;if(t<=s)return {...a};const u=(t-s)/b.b;return mix(a,b,eio(u),back(u,.9));}}
  return {...KEYS[KEYS.length-1]};
}

/* ---------- small drawing helpers ---------- */
function cap(ctx,pts,w,fill,ol=3){ // thick polyline with outline
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const trace=()=>{ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);};
  if(CURPASS==='fill'){ctx.strokeStyle=fill;ctx.lineWidth=w+ol*2;trace();ctx.stroke();}
  else if(CURPASS==='line'){ctx.strokeStyle=INK;ctx.lineWidth=w+ol*2;trace();ctx.stroke();ctx.globalCompositeOperation='destination-out';ctx.lineWidth=w;ctx.stroke();}
  else{ctx.strokeStyle=INK;ctx.lineWidth=w+ol*2;trace();ctx.stroke();ctx.strokeStyle=fill;ctx.lineWidth=w;ctx.stroke();}
  ctx.restore();
}
function shape(ctx,fn,fill,ol=3,lw){ctx.beginPath();fn();ctx.fillStyle=fill;ctx.fill();if(ol){ctx.strokeStyle=INK;ctx.lineWidth=lw||ol;ctx.lineJoin='round';ctx.stroke();}}

/* ---------- two-bone IK ---------- */
function ik(S,T,side){
  let dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy);const dmax=L1+L2-.5,dmin=Math.abs(L1-L2)+.5;
  const dd=clamp(d,dmin,dmax);const base=Math.atan2(dy,dx);
  const A=Math.acos(clamp((L1*L1+dd*dd-L2*L2)/(2*L1*dd),-1,1));
  const c=[[S[0]+L1*Math.cos(base+A),S[1]+L1*Math.sin(base+A)],[S[0]+L1*Math.cos(base-A),S[1]+L1*Math.sin(base-A)]];
  const sc=e=>e[1]+side*e[0]*.5;                      // prefer an elbow that is low and outside
  const E=sc(c[0])>sc(c[1])?c[0]:c[1];
  const k=d>dmax?dmax/d:1;const H=[S[0]+dx*k,S[1]+dy*k];
  return {E,H};
}

/* ---------- parts ---------- */
function legs(ctx,p,hip){
  const sp=7+p.shift*.0;
  for(const s of[-1,1]){
    const fx=s*(15+sp)+p.x*0.35, hx=hip[0]+s*14;
    // jeans
    shape(ctx,()=>{ctx.moveTo(hx-14,hip[1]-6);ctx.lineTo(hx+14,hip[1]-6);ctx.lineTo(fx+11,-16);ctx.lineTo(fx-11,-16);ctx.closePath();},JEAN,3);
    ctx.save();ctx.globalAlpha=.35;ctx.fillStyle=JEAN_S;ctx.beginPath();ctx.moveTo(hx+s*2,hip[1]-6);ctx.lineTo(hx+14,hip[1]-6);ctx.lineTo(fx+11,-16);ctx.lineTo(fx+s*2,-16);ctx.closePath();ctx.fill();ctx.restore();
    // sneaker
    shape(ctx,()=>{ctx.moveTo(fx-12,-18);ctx.quadraticCurveTo(fx-14,-4,fx-14,0);ctx.lineTo(fx+s*5+17,0);ctx.quadraticCurveTo(fx+s*5+22,-6,fx+14,-14);ctx.lineTo(fx+12,-18);ctx.closePath();},SHOE,3);
    ctx.fillStyle=SOLE;ctx.fillRect(fx-14,-4,31+s*5,4);
  }
}
function torso(ctx,p){
  // jacket
  shape(ctx,()=>{ctx.moveTo(-40,-86);ctx.quadraticCurveTo(0,-96,40,-86);ctx.lineTo(44,-8);ctx.quadraticCurveTo(0,2,-44,-8);ctx.closePath();},JACK,3);
  // tee in the opening
  shape(ctx,()=>{ctx.moveTo(-15,-92);ctx.lineTo(15,-92);ctx.lineTo(13,-6);ctx.quadraticCurveTo(0,-2,-13,-6);ctx.closePath();},TEE,2.4);
  ctx.save();ctx.globalAlpha=.4;ctx.fillStyle=TEE_S;ctx.fillRect(2,-90,11,84);ctx.restore();
  // jacket shading + lapels
  ctx.save();ctx.globalAlpha=.3;ctx.fillStyle=JACK_S;ctx.beginPath();ctx.moveTo(26,-88);ctx.lineTo(40,-86);ctx.lineTo(44,-8);ctx.lineTo(24,-5);ctx.closePath();ctx.fill();ctx.restore();
  ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-15,-92);ctx.lineTo(-24,-70);ctx.moveTo(15,-92);ctx.lineTo(24,-70);ctx.stroke();
  // pocket
  ctx.strokeStyle=JACK_S;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-36,-30);ctx.lineTo(-22,-27);ctx.stroke();
  // bag strap (diagonal) and a small bag
  ctx.save();ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(28,-90);ctx.lineTo(-30,-14);ctx.stroke();ctx.strokeStyle=STRAP;ctx.lineWidth=6.5;ctx.stroke();ctx.restore();
  shape(ctx,()=>{ctx.roundRect(-58,-26,34,28,5);},STRAP,3);ctx.strokeStyle=STRAP_D;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-56,-18);ctx.lineTo(-26,-18);ctx.stroke();
  // collar
  ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-15,-92);ctx.quadraticCurveTo(0,-84,15,-92);ctx.stroke();
}
function hand(ctx,H,dir,type){
  ctx.save();ctx.translate(H[0],H[1]);
  const open=type==='open'||type==='flat';
  // wrist cuff direction
  ctx.rotate(dir-Math.PI/2);
  if(type==='point'){ // index finger
    ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(0,-24);ctx.stroke();ctx.strokeStyle=SKIN;ctx.lineWidth=8;ctx.stroke();
  }
  if(type==='thumb'){ctx.rotate(-(dir-Math.PI/2));ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(1,-6);ctx.lineTo(1,-22);ctx.stroke();ctx.strokeStyle=SKIN;ctx.lineWidth=9;ctx.stroke();ctx.rotate(dir-Math.PI/2);}
  shape(ctx,()=>{ctx.ellipse(0,0,open?11:12,open?13:11,0,0,TAU);},SKIN,2.6);
  if(!open){ctx.strokeStyle=SKIN_S;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();for(const x of[-5,0,5]){ctx.moveTo(x,-1);ctx.lineTo(x,5);}ctx.stroke();}
  else if(type==='open'){ctx.strokeStyle=SKIN_S;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-3,4);ctx.lineTo(-3,9);ctx.moveTo(3,4);ctx.lineTo(3,9);ctx.stroke();}
  ctx.restore();
}
function arm(ctx,S,T,side,type){
  const {E,H}=ik(S,T,side);
  cap(ctx,[S,E,H],23,JACK,3);
  ctx.save();ctx.globalAlpha=.28;ctx.lineCap='round';ctx.strokeStyle=JACK_S;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(S[0]+side*5,S[1]+3);ctx.lineTo(E[0]+side*4,E[1]+2);ctx.lineTo(H[0]+side*3,H[1]);ctx.stroke();ctx.restore();
  // cuff
  const dir=Math.atan2(H[1]-E[1],H[0]-E[0]);
  ctx.save();ctx.translate(H[0],H[1]);ctx.rotate(dir);ctx.fillStyle=JACK_L;ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(-14,-12.5,9,25,3);ctx.fill();ctx.stroke();ctx.restore();
  hand(ctx,[H[0]+Math.cos(dir)*9,H[1]+Math.sin(dir)*9],dir,type);
  // shoulder cap
  ctx.fillStyle=JACK;ctx.beginPath();ctx.arc(S[0],S[1],12,0,TAU);ctx.fill();
}

function face(ctx,p,o){
  const fx=p.turn*9, blink=o.blink, eo_=clamp(p.eo*(1-blink),0,1);
  // ears
  for(const s of[-1,1]){const ex=s*68+(s*p.turn>0?-p.turn*4:p.turn*-2);shape(ctx,()=>{ctx.ellipse(ex,8,11,13,0,0,TAU);},SKIN,2.6);ctx.fillStyle=SKIN_S;ctx.beginPath();ctx.ellipse(ex-s*1,9,5,7,0,0,TAU);ctx.fill();}
  // face
  const fp=()=>{ctx.moveTo(-67,-20);ctx.bezierCurveTo(-73,30,-42,66,0,68);ctx.bezierCurveTo(42,66,73,30,67,-20);ctx.bezierCurveTo(67,-54,40,-66,0,-66);ctx.bezierCurveTo(-40,-66,-67,-54,-67,-20);};
  shape(ctx,fp,SKIN,3.2);
  ctx.save();ctx.clip(new Path2D());ctx.restore();
  // cheeks
  for(const s of[-1,1]){const g=ctx.createRadialGradient(s*42+fx,34,2,s*42+fx,34,21);g.addColorStop(0,'rgba(238,143,134,.55)');g.addColorStop(1,'rgba(238,143,134,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s*42+fx,34,21,0,TAU);ctx.fill();}
  // eyes
  for(const s of[-1,1]){
    const ex=s*27+fx*(s*p.turn>0?1.15:.85), ey=10;
    if(p.happy>.5){ // closed happy arc
      ctx.strokeStyle=INK;ctx.lineWidth=5.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex-14,ey+3);ctx.quadraticCurveTo(ex,ey-14*p.happy-4,ex+14,ey+3);ctx.stroke();
    } else {
      const ry=22*eo_;
      if(ry<1.5){ctx.strokeStyle=INK;ctx.lineWidth=4.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex-14,ey+2);ctx.quadraticCurveTo(ex,ey+5,ex+14,ey+2);ctx.stroke();}
      else{
        ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,17.5,ry,0,0,TAU);ctx.fillStyle='#fffdf8';ctx.fill();ctx.clip();
        const ix=ex+p.gx*6.5,iy=ey+p.gy*5.5;
        ctx.fillStyle='#4b3426';ctx.beginPath();ctx.ellipse(ix,iy,12.2,14.5*Math.min(1,eo_*1.1),0,0,TAU);ctx.fill();
        ctx.fillStyle='#1f1511';ctx.beginPath();ctx.ellipse(ix,iy,6.6,8.2*Math.min(1,eo_*1.1),0,0,TAU);ctx.fill();
        ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ix+4,iy-5.2,4,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(ix-3.6,iy+4,1.5,0,TAU);ctx.fill();
        // upper lid shadow
        ctx.fillStyle='rgba(60,40,30,.25)';ctx.fillRect(ex-16,ey-ry-1,32,7);
        ctx.restore();
        ctx.strokeStyle=INK;ctx.lineWidth=3.6;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(ex,ey,17.5,ry,0,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
        ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(ex,ey,17.5,ry,0,.15,Math.PI-.15);ctx.stroke();
      }
    }
    // brow
    const br=s<0?p.bl:p.br, by=-27-br*9+(p.happy>.5?-3:0);
    const inner=[ex-s*11, by+p.bt*6+(br<-.2?3:0)], outer=[ex+s*12, by-p.bt*4-br*1.5+1];
    ctx.strokeStyle=HAIR;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(inner[0],inner[1]);ctx.quadraticCurveTo((inner[0]+outer[0])/2,Math.min(inner[1],outer[1])-3.5,outer[0],outer[1]);ctx.stroke();
  }
  // nose
  ctx.strokeStyle=SKIN_S;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(fx-3,27);ctx.quadraticCurveTo(fx,32,fx+4,28);ctx.stroke();
  // mouth
  const open=clamp(Math.max(p.gr*.55,o.lip*.95),0,1), sm=p.smile, mx=fx*1.1, my=45;
  const w=(12.5+sm*5)*p.mw*(1-open*.22);
  if(open<.07){
    ctx.strokeStyle=INK;ctx.lineWidth=3.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(mx-w,my-sm*5);ctx.quadraticCurveTo(mx,my+4+sm*12,mx+w,my-sm*5);ctx.stroke();
  } else {
    const h=3+open*20, cr=sm*5;
    ctx.beginPath();ctx.moveTo(mx-w,my-cr);ctx.quadraticCurveTo(mx,my-cr-2+ (sm>0?0:2),mx+w,my-cr);ctx.quadraticCurveTo(mx+w*.9,my-cr+h*1.1,mx,my-cr+h*1.25);ctx.quadraticCurveTo(mx-w*.9,my-cr+h*1.1,mx-w,my-cr);ctx.closePath();
    ctx.fillStyle=MOUTH;ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle=TONGUE;ctx.beginPath();ctx.ellipse(mx,my-cr+h*1.2,w*.62,h*.55,0,0,TAU);ctx.fill();
    if(open>.3||p.gr>.4){ctx.fillStyle='#fffdf6';ctx.fillRect(mx-w*.8,my-cr-2,w*1.6,Math.min(7,3+open*6));}
    ctx.restore();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(mx-w,my-cr);ctx.quadraticCurveTo(mx,my-cr-2,mx+w,my-cr);ctx.quadraticCurveTo(mx+w*.9,my-cr+h*1.1,mx,my-cr+h*1.25);ctx.quadraticCurveTo(mx-w*.9,my-cr+h*1.1,mx-w,my-cr);ctx.stroke();
  }
}
function hair(ctx,p,o){
  const sw=o.hairSway;
  ctx.save();
  if(HAIRSTYLE!=='spiky'){
    if(HAIRSTYLE==='bun')shape(ctx,()=>{ctx.arc(0,-108+sw*.5,24,0,TAU);},HAIR,3.2);
    if(HAIRSTYLE==='bob'){shape(ctx,()=>{ctx.roundRect(-80,-34,26,84,12);},HAIR,3.2);shape(ctx,()=>{ctx.roundRect(54,-34,26,84,12);},HAIR,3.2);}
    shape(ctx,()=>{ctx.moveTo(-74,-4);ctx.bezierCurveTo(-86,-60,-52,-104,0,-102+sw);ctx.bezierCurveTo(54,-104,88,-60,74,-4);ctx.bezierCurveTo(66,-38,34,-56,0,-50);ctx.bezierCurveTo(-34,-56,-66,-38,-74,-4);ctx.closePath();},HAIR,3.2);
    ctx.strokeStyle=HAIR_H;ctx.lineWidth=4;ctx.lineCap='round';ctx.globalAlpha=.8;ctx.beginPath();ctx.moveTo(-40,-86);ctx.quadraticCurveTo(-20,-98,0,-94);ctx.stroke();ctx.restore();return;
  }
  // back mass
  shape(ctx,()=>{ctx.moveTo(-74,-4);ctx.bezierCurveTo(-86,-60,-52,-104,0,-102+sw);ctx.bezierCurveTo(54,-104,88,-60,74,-4);ctx.bezierCurveTo(72,-30,66,-46,56,-52);ctx.lineTo(44,-34);ctx.lineTo(34,-52);ctx.lineTo(22,-30);ctx.lineTo(10,-56);ctx.lineTo(-2,-30);ctx.lineTo(-14,-54);ctx.lineTo(-26,-32);ctx.lineTo(-40,-50);ctx.lineTo(-52,-34);ctx.lineTo(-64,-46);ctx.closePath();},HAIR,3.2);
  // spiky tufts on top
  shape(ctx,()=>{ctx.moveTo(-34,-92);ctx.lineTo(-42+sw*.5,-118+sw);ctx.lineTo(-16,-98);ctx.lineTo(-6+sw*.6,-126+sw);ctx.lineTo(10,-100);ctx.lineTo(28+sw*.6,-122+sw);ctx.lineTo(34,-94);ctx.closePath();},HAIR,3);
  // highlights
  ctx.strokeStyle=HAIR_H;ctx.lineWidth=4;ctx.lineCap='round';ctx.globalAlpha=.8;
  ctx.beginPath();ctx.moveTo(-40,-86);ctx.quadraticCurveTo(-24,-100,-6,-96);ctx.moveTo(14,-96);ctx.quadraticCurveTo(34,-96,50,-80);ctx.moveTo(-58,-52);ctx.quadraticCurveTo(-52,-68,-42,-76);ctx.stroke();
  ctx.restore();
}
function head(ctx,p,o){
  face(ctx,p,o);hair(ctx,p,o);
}

/* ---------- layers added on top of the keyed pose ---------- */
const NODS=[1.5,7.25,16.9,19.45,26.95,32.62];
const BLINKS=[];for(let i=0;i<14;i++)BLINKS.push(1.1+i*3.25+hash(i*3.3)*1.4);
export function layers(t,p,lipv){
  const o={};
  // blink
  let bl=0;for(const b of BLINKS){const u=(t-b)/.15;if(u>0&&u<1)bl=Math.max(bl,Math.sin(u*Math.PI));}
  o.blink=bl; o.lip=lipv;
  // breathing and sway
  o.breath=Math.sin(t*TAU/3.0)*1.6;
  o.sway=Math.sin(t*TAU/2.7)*2.4+Math.sin(t*TAU/1.3+1)*.8;
  o.hairSway=Math.sin(t*TAU/1.7)*1.5;
  // nods on emphasis
  let nod=0;for(const n of NODS){const u=t-n;if(u>0&&u<.5)nod+=Math.sin(u/.5*Math.PI)*Math.exp(-u*3)*7;}
  o.nod=nod;
  // speech head motion
  o.speechY=lipv*1.8; o.speechR=Math.sin(t*5.3)*lipv*1.3;
  // idle gaze micro-saccades
  o.sx=(hash(Math.floor(t*1.7)*1.31)-.5)*.18; o.sy=(hash(Math.floor(t*1.7)*2.7)-.5)*.12;
  // typing
  o.type=p.typ;
  return o;
}

/* ---------- the figure ---------- */
export function drawPieter(ctx,t,lipv,opts={}){
  const p=poseAt(t,opts.keys||KEYS),o=layers(t,p,lipv);
  const SK=opts.swayK??1; o.sway*=SK;o.breath*=SK;o.hairSway*=SK;o.nod*=(opts.nodK??1);
  CURPASS=opts.pass||'both';
  const pass=CURPASS;
  if(pass!=='both'){const f=ctx.fill,s=ctx.stroke,fr=ctx.fillRect;
    ctx.fill=function(...a){if(pass==='line'){if(typeof this.fillStyle!=='string')return;const g=this.globalCompositeOperation,fs=this.fillStyle;this.globalCompositeOperation='destination-out';this.fillStyle='#000';f.apply(this,a);this.globalCompositeOperation=g;this.fillStyle=fs;return;}return f.apply(this,a);};
    ctx.fillRect=function(x,y,w,h){if(pass==='line'){const g=this.globalCompositeOperation,fs=this.fillStyle;this.globalCompositeOperation='destination-out';this.fillStyle='#000';fr.call(this,x,y,w,h);this.globalCompositeOperation=g;this.fillStyle=fs;return;}return fr.call(this,x,y,w,h);};
    ctx.stroke=function(...a){const c=this.strokeStyle,isLine=(c===INK||c===HAIR);if(pass==='fill'&&isLine)return;if(pass==='line'&&!isLine&&this.globalCompositeOperation!=='destination-out')return;return s.apply(this,a);};}
  const side=1;
  // apply layers
  const q={...p};
  q.gx=clamp(q.gx+o.sx,-1,1);q.gy=clamp(q.gy+o.sy,-1,1);
  const bob=opts.bounce||0;
  const hipX=q.x+o.sway*(.6), hipY=-130-bob+o.breath*.3;
  const lean=(q.lean+o.sway*.25)*Math.PI/180;
  const R=(x,y)=>[hipX+x*Math.cos(lean)-y*Math.sin(lean),hipY+x*Math.sin(lean)+y*Math.cos(lean)];
  ctx.save();ctx.lineJoin='round';
  legs(ctx,q,[hipX,hipY]);
  // torso
  ctx.save();ctx.translate(hipX,hipY);ctx.rotate(lean);ctx.scale(1,1+o.breath*.006);ctx.translate(0,130-130);ctx.save();ctx.translate(0,0);torso(ctx,q);ctx.restore();ctx.restore();
  // head
  const neck=R(0,-88);
  ctx.save();ctx.translate(neck[0]+q.hxo,neck[1]+q.hyo+o.nod*.6-o.speechY*.4);ctx.rotate((q.hrot+o.speechR+o.nod*.2)*Math.PI/180);
  // neck
  shape(ctx,()=>{ctx.roundRect(-13,-8,26,26,8);},SKIN_S,2.6);
  ctx.translate(0,-(68*HS-4));ctx.scale(HS,HS);head(ctx,q,o);ctx.restore();
  // arms
  const SL=R(-44,-80), SR=R(44,-80);
  const tb=q.typ*3.2, ph=t*15;
  const TL=[q.lx,q.ly+Math.sin(ph)*tb], TR=[q.rx,q.ry+Math.sin(ph+2.3)*tb];
  arm(ctx,SR,TR,1,q.hrt);
  arm(ctx,SL,TL,-1,q.hl);
  // desk + laptop
  if(q.lap>.02){
    const e=Math.min(1.08,back(clamp(q.lap),1.2));
    ctx.save();ctx.translate(0,-50);ctx.scale(e,e);ctx.translate(0,50);
    // desk
    shape(ctx,()=>{ctx.roundRect(-96,-104,192,12,5);},'#b98a5e',3);shape(ctx,()=>{ctx.rect(-86,-92,172,86);},'#a5764d',3);
    ctx.strokeStyle='#8a5e3a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-60,-70);ctx.lineTo(60,-70);ctx.stroke();
    // laptop lid (back faces the viewer)
    shape(ctx,()=>{ctx.roundRect(-52,-104-96,104,96,7);},'#6c7580',3.2);
    ctx.fillStyle='#808a96';ctx.beginPath();ctx.roundRect(-46,-104-90,92,10,4);ctx.fill();
    ctx.fillStyle=C_ACCENT;ctx.beginPath();ctx.arc(0,-104-50,8,0,TAU);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
    ctx.restore();
    // screen glow on the face is faked with a soft cyan wash over the cheeks (kept subtle)
  }
  ctx.restore();
  if(pass!=='both'){delete ctx.fill;delete ctx.stroke;delete ctx.fillRect;}
  CURPASS='both';
}
const C_ACCENT='#d19b12';

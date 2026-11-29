// Kenapa Sistem Gagal, Eps 01: a 1950s classroom film, drawn in code. All scene drawing happens here.
import {PAL,setClock,reg,REG,shape,plane,ink,text,star,sparkle,rays,arrow,dashed,spline,ellipse,rect,rrect,move,xform,starPts,paperFinish,measure,
  clamp,lerp,seg,ss,eo,eio,back,TAU,twos,hash,rng} from './engine/toon.js';
import {drawPieter,setPalette,makeKeys} from './figure.js';

let TL,V,S,LIP,LOGO,VERT=false,VW=1920,VH=1080,g,LK=1,KK=1,OX=960,OY=540;
const FW=1400,FA=new OffscreenCanvas(FW,FW),FB=new OffscreenCanvas(FW,FW),fa=FA.getContext('2d'),fb=FB.getContext('2d');
export const DUR=50;

/* ---------- shared timing constants (picture and sound read the same numbers) ---------- */
const MED=[{T:4.5,n:1,label:'KISAH',col:'coral'},{T:17.5,n:2,label:'PENELUSURAN',col:'teal'},{T:28.5,n:3,label:'RISET',col:'mustard'}];
const CAKE_T0=8.15, CAKE_ORDER=[3,11,0,7,13,5,9,1,14,6,12,2,10,8,4];
const DRAWER_OPEN=12.8, CALLOUT_T=13.35;
const SCR_T=[21.3,22.6,23.9], QUEUE_T0=24.8, SCRIB_T=26.45;
const WIPE_B=34.5, BARS_T=[37.0,38.6], WIPE_5=42.0, DRAWER_CLOSE=43.7, IRIS_OUT=45.4;

const K=(t,keys)=>{if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){const[a,va]=keys[i-1],[b,vb]=keys[i];return lerp(va,vb,eio((t-a)/(b-a)));}}return keys[keys.length-1][1];};
const POPS=(t,t0,d=.28)=>{const u=(t-t0)/d;return u<=0?0:u>=1?1:back(u,2.1);};

export function setup(tl,lip,logo,vert){TL=tl;V=tl.voice;S=tl.scene;LIP=lip;LOGO=logo;VERT=vert;VW=vert?1080:1920;VH=vert?1920:1080;OX=VW/2;OY=vert?740:540;KK=vert?.58:1;}
const lipAt=t=>{const f=t*LIP.hz,i=Math.floor(f);return lerp(LIP.v[i]??0,LIP.v[i+1]??0,f-i)/99;};

/* ---------- camera ---------- */
let CAM={cx:960,cy:540,z:1,rot:0};
function applyCam(c){CAM=c;const a=c.z*KK;g.setTransform(1,0,0,1,0,0);g.translate(OX,OY);g.rotate(c.rot||0);g.scale(a,a);g.translate(-(c.cx+(VERT||c.noshift?0:230)),-c.cy);
  LK=1/a;REG.dx=6*LK;REG.dy=4*LK;REG.jit=1.6*LK;}
const toScreen=(c,x,y)=>{const a=c.z*KK,dx=(x-c.cx-(VERT||c.noshift?0:230))*a,dy=(y-c.cy)*a,r=c.rot||0;return[OX+dx*Math.cos(r)-dy*Math.sin(r),OY+dx*Math.sin(r)+dy*Math.cos(r)];};
const camS1=t=>({cx:K(t,[[0,960],[4.5,880]]),cy:K(t,[[0,430],[2,440],[4.5,520]]),z:K(t,[[0,1],[4.5,1.12]]),rot:0});
const camS2=t=>({cx:K(t,[[4.5,820],[6.6,1060],[8.0,1560],[10.3,1580],[10.75,2380],[12.5,2470],[17.5,2480]]),
  cy:K(t,[[4.5,370],[8,520],[10.3,560],[12.4,620],[17.5,610]]),
  z:K(t,[[4.5,1],[6.6,1.04],[8.0,1.1],[10.3,1.2],[10.5,.9],[10.95,.92],[12.8,1.5],[17.5,1.62]]),
  rot:t>10.2&&t<11.1?Math.sin(seg(t,10.3,10.9)*Math.PI)*-.028:0});
const camS3=t=>({cx:K(t,[[17.5,2160],[20.0,2160],[20.5,760],[22.0,770],[22.55,1260],[23.5,1290],[23.95,1760],[24.6,1500],[25.5,1450],[26.1,2130],[27.6,2160],[28.5,2130]]),
  cy:K(t,[[17.5,540],[24.0,540],[24.6,590],[25.5,590],[26.1,520],[28.5,540]]),
  z:K(t,[[17.5,1.15],[20.0,1.2],[20.5,1.1],[24.0,1.22],[24.7,.62],[25.5,.64],[26.2,1.5],[27.6,1.5],[28.5,1.2]]),
  rot:(t>19.9&&t<20.6?Math.sin(seg(t,19.9,20.6)*Math.PI)*.025:0)+(t>25.5&&t<26.2?Math.sin(seg(t,25.5,26.2)*Math.PI)*-.025:0)});
const camS4a=t=>({cx:K(t,[[28.5,960],[29.0,960],[29.4,600],[31.3,560],[31.75,1380],[33.8,1400],[34.5,1000]]),
  cy:K(t,[[28.5,540],[29.4,500],[34.5,540]]),z:K(t,[[28.5,1],[29.4,1.28],[31.3,1.35],[31.75,1.28],[33.8,1.35],[34.5,1.0]]),
  rot:t>31.3&&t<31.85?Math.sin(seg(t,31.3,31.85)*Math.PI)*.03:0});
const camS4b=t=>({cx:K(t,[[34.9,900],[37.0,840],[38.6,930],[40.2,900],[42,900]]),cy:K(t,[[34.9,540],[37,520],[42,540]]),z:K(t,[[34.9,1.0],[37.0,1.1],[38.6,1.12],[40.2,1.0],[42,1.0]]),rot:0});
const camS5=t=>({cx:K(t,[[42,800],[45.4,850]]),cy:K(t,[[42,500],[45.4,560]]),z:K(t,[[42,1.0],[43.7,1.12],[45.4,1.4]]),rot:0});
const camS6=t=>({cx:960,cy:540,z:1,rot:0,noshift:1});

/* ---------- small drawing helpers (world coordinates) ---------- */
const S_=(pts,fill,line=4,o={})=>shape(g,pts,{fill,line:line*LK,...o});
const box=(x,y,w,h,fill,line=4,r=10,o)=>S_(rrect(x,y,w,h,r),fill,line,o);
const circ=(x,y,r,fill,line=4,o)=>S_(ellipse(x,y,r,r,36),fill,line,o);
const T_=(str,x,y,o)=>text(g,str,x,y,o);
const FSLAB=px=>`${px}px Slab`, FJOST=(px,w=600)=>`${w} ${px}px Jost`, FOLEO=px=>`${px}px Oleo`;
function bg(wall,floor,x0,x1,hy=740){
  plane(g,rect(x0,-900,x1-x0,hy+900),wall);plane(g,rect(x0,hy,x1-x0,1200),floor);
  ink(g,[[x0,hy],[x1,hy]],4*LK,{breaks:.35,seed:9,wob:.6});
  for(let x=x0+160;x<x1;x+=520){sparkle(g,x+hash(x)*80,160+hash(x,2)*300,22+hash(x,3)*20,{fill:PAL.white,alpha:.7});}
}
function person(x,y,s,col,hairc,pop=1){ // feet at (x,y): geometric customer
  if(pop<=0)return;g.save();g.translate(x,y);g.scale(s*pop,s*pop);
  S_(rrect(-20,-48,16,48,6),PAL.plum,3.4);S_(rrect(4,-48,16,48,6),PAL.plum,3.4);
  S_(rrect(-30,-120,60,80,22),col,3.6);
  S_(ellipse(0,-148,27,29,28),PAL.skin,3.6);S_(ellipse(0,-163,28,17,24,Math.PI,TAU),hairc,3.2);
  g.restore();
}
function cake(x,y,type,col,sc){
  if(sc<=0)return;g.save();g.translate(x,y);g.scale(sc,sc);
  if(type===0){box(-45,-60,90,60,col,3.4,10);box(-50,-76,100,24,PAL.white,3.2,12);circ(0,-90,9,PAL.coral,3);}
  else if(type===1){S_([[-34,0],[34,0],[28,-34],[-28,-34]],PAL.brownL,3.4);S_(ellipse(0,-44,40,26,28),col,3.4);circ(0,-66,8,PAL.coral,3);}
  else{S_(ellipse(0,-26,54,26,30),PAL.kraftL,3.4);ink(g,[[-30,-40],[30,-12]],3*LK,{});ink(g,[[-10,-50],[40,-24]],3*LK,{});ink(g,[[30,-40],[-30,-12]],3*LK,{});}
  g.restore();
}

/* ---------- characters through the two-cel register ---------- */
const PAL_PIETER={skin:'#F2C7A0',skinS:'#DDA37C',hair:'#3A2621',hairH:'#5B4034',jack:'#7E8538',jackS:'#646A2C',jackL:'#A7AE5B',tee:'#F4EAD5',teeS:'#D4C29F',jean:'#5B789E',jeanS:'#456080',shoe:'#F4EAD5',strap:'#C9955D',strapD:'#A2713F',hairStyle:'spiky'};
const PAL_WULAN={skin:'#D9A47C',skinS:'#C28A64',hair:'#2B1D1A',hairH:'#4A3530',jack:'#3FA7A0',jackS:'#257A74',jackL:'#8ACFC6',tee:'#F4EAD5',teeS:'#D4C29F',jean:'#6E4A6B',jeanS:'#583A56',shoe:'#F4EAD5',strap:'#E8B43A',strapD:'#C08A1E',hairStyle:'bob'};
const PAL_RINA={skin:'#F2C7A0',skinS:'#DDA37C',hair:'#8F8A86',hairH:'#B8B2AC',jack:'#E4613F',jackS:'#B8452B',jackL:'#F0917A',tee:'#F4EAD5',teeS:'#D4C29F',jean:'#6E4A6B',jeanS:'#583A56',shoe:'#F4EAD5',strap:'#E8B43A',strapD:'#C08A1E',hairStyle:'bun'};
function figure(ctx,x,y,s,o){ // x,y = feet; s in (screen or world) px per figure unit; o={keys,pal,t,lip,swayK,seed}
  const zf=ctx===g&&g.getTransform?Math.hypot(g.getTransform().a,g.getTransform().b):1;
  setPalette(o.pal);const tq=twos(o.t,12);
  for(const [c,pass] of [[fa,'fill'],[fb,'line']]){
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,FW,FW);c.setTransform(1,0,0,1,FW/2,FW-150);c.scale(s*zf,s*zf);c.lineJoin='round';
    drawPieter(c,tq,o.lip??0,{keys:o.keys,pass,swayK:o.swayK??.25,nodK:.6});
  }
  const off=reg(o.seed??5,1.1);
  ctx.save();ctx.translate(x-FW/2/zf,y-(FW-150)/zf);ctx.scale(1/zf,1/zf);
  ctx.globalAlpha*=o.alpha??1;
  ctx.drawImage(FA,off[0]*zf,off[1]*zf);ctx.drawImage(FB,0,0);ctx.restore();
}

/* ---------- acting ---------- */
const idle={lx:-54,ly:-120,rx:54,ry:-120,hl:'open',hrt:'open'};
const chin={rx:16,ry:-226,hrt:'fist'}, hip={lx:-47,ly:-134,hl:'fist'}, strap={lx:-30,ly:-178,hl:'fist'};
function pieterKeys(){const v=V;return makeKeys([
 {t:0,...idle,smile:.5},
 {t:1.0,b:.7,...chin,...hip,smile:.5,br:.4,hrot:-3,turn:-.15,gx:.1},
 {t:1.9,b:.4,...chin,...hip,gx:-.85,gy:.3,smile:.45,br:.5,hrot:-4,turn:-.3},
 {t:v.s1b[1]-1.1,b:.3,...chin,...hip,gx:-.9,gy:.4,smile:.3,br:.55,hrot:-9,hxo:-3,turn:-.35,bl:.3},
 {t:S.s2+.5,b:.6,...idle,...strap,smile:.55,hrot:0,hxo:0,turn:0,gx:0,gy:0,br:0,bl:0},
 {t:CAKE_T0,b:.4,...idle,...strap,smile:.7,gr:.2,gx:-.8,gy:.2,hrot:-4,turn:-.3,bl:.3,br:.3},
 {t:v.s2c[0]+.4,b:.5,...idle,...strap,smile:.4,gx:-.1,gy:0,hrot:0,turn:0,bl:.2,br:.2},
 {t:DRAWER_OPEN,b:.35,...idle,...strap,smile:.35,gx:-.95,gy:.35,turn:-.5,hrot:-5,bl:.4,br:.4,eo:1.08},
 {t:v.s2d[0]+.9,b:.5,...idle,...strap,smile:.6,gr:.15,gx:-.9,gy:.3,turn:-.5,hrot:-4,bl:.5,br:.5},
 {t:S.s3+.55,b:.55,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:.5,gy:.5,gx:-.1,smile:.6,hrot:2,hyo:3,turn:0,br:0,bl:0,eo:1},
 {t:v.s3a[0]+1.2,b:.3,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:.5,gy:-.1,gx:.1,smile:.7,gr:.1,hrot:0,hyo:1},
 {t:SCR_T[0]-.15,b:.2,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1.6,gy:.5,smile:.5,hrot:3},
 {t:SCR_T[1]-.15,b:.2,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1.6,gy:.5,smile:.5},
 {t:SCR_T[2]-.15,b:.2,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1.6,gy:.5,smile:.5},
 {t:SCR_T[2]+.7,b:.4,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:.4,gy:.45,smile:.4,bl:.5,br:.5,eo:1.06},
 {t:v.s3c[0]+.4,b:.35,lx:-30,ly:-106,rx:30,ry:-106,hl:'flat',hrt:'flat',lap:1,typ:1.3,gy:-.15,gx:.1,smile:.85,gr:.1,hrot:2,bl:.3,br:.3},
 {t:S.s4+.4,b:.5,...idle,lap:0,typ:0,...strap,smile:.5,gx:-.7,gy:.2,hrot:-3,turn:-.3,hyo:0,bl:0,br:0},
 {t:v.s4b[0]+.2,b:.4,...idle,...strap,smile:.3,gx:-.1,gy:.1,turn:.1,bl:.4,br:.2,hrot:2,bt:.3},
 {t:v.s4c[0]-.1,b:.5,...chin,lx:32,ly:-170,hl:'fist',smile:.35,gx:.1,gy:0,turn:0,hrot:-2,bt:.1,bl:.2,br:.2},
 {t:v.s4c[0]+2.0,b:.4,...chin,lx:32,ly:-170,hl:'fist',smile:.3,gr:0,gx:-.4,gy:.2,bt:.3,eo:.95},
 {t:S.s5+.3,b:.5,...idle,...strap,smile:.5,gx:-.8,gy:.3,turn:-.3,hrot:-3,bt:0,bl:.2,br:.2,eo:1},
 {t:v.s5a[0]+1.4,b:.3,lx:-68,ly:-112,rx:68,ry:-112,hl:'fist',hrt:'fist',smile:.7,lean:-3,hyo:3},
 {t:v.s5a[0]+1.75,b:.3,lx:-142,ly:-240,rx:142,ry:-240,hl:'thumb',hrt:'thumb',smile:.95,gr:.4,happy:.9,lean:0,hyo:-2,hrot:2,gx:0,gy:0,turn:0},
 {t:v.s5a[1]-.3,b:.3,lx:-142,ly:-240,rx:142,ry:-240,hl:'thumb',hrt:'thumb',smile:.9,gr:.2,happy:0,gx:-.95,gy:.1,turn:-.5,hrot:-4},
 {t:S.s6+.4,b:.5,lx:-148,ly:-258,rx:148,ry:-258,hl:'thumb',hrt:'thumb',smile:1,gr:.85,happy:1,hrot:0,turn:0,hyo:-3,lean:0},
 {t:S.s6+3.0,b:.6,lx:-148,ly:-258,rx:148,ry:-258,hl:'thumb',hrt:'thumb',smile:1,gr:.7,happy:1,hrot:2}
]);}
let KP,KW,KR;
function minorKeys(){
 KW=makeKeys([{t:0,lx:-42,ly:-176,rx:42,ry:-176,hl:'flat',hrt:'flat',smile:.6},
  {t:S.s3+2.4,b:.4,lx:-42,ly:-176,rx:42,ry:-176,hl:'flat',hrt:'flat',smile:.6,gx:-.6},
  {t:SCR_T[0]-.3,b:.35,lx:-138,ly:-232,rx:42,ry:-176,hl:'point',hrt:'flat',smile:.6,gx:-.9,gy:-.1,turn:-.4},
  {t:SCR_T[1]-.3,b:.35,lx:-142,ly:-246,rx:42,ry:-176,hl:'point',hrt:'flat',smile:.6,gx:-.9,turn:-.4},
  {t:SCR_T[2]-.3,b:.35,lx:-148,ly:-236,rx:42,ry:-176,hl:'point',hrt:'flat',smile:.5,gx:-.9,turn:-.4,bl:.3},
  {t:SCRIB_T-.3,b:.4,lx:-42,ly:-176,rx:42,ry:-176,hl:'flat',hrt:'flat',smile:.7,gx:-.3,bt:0},
  {t:S.s4+.3,b:.5,lx:-50,ly:-124,rx:56,ry:-150,hl:'open',hrt:'open',smile:.1,bt:.4,gx:.2,gy:.3,eo:.9},
  {t:v4(1),b:.3,lx:-50,ly:-124,rx:56,ry:-150,hl:'open',hrt:'open',smile:-.15,bt:.6,gy:.35,eo:.85}]);
 KR=makeKeys([{t:0,lx:-54,ly:-120,rx:76,ry:-190,hl:'open',hrt:'flat',smile:.6},
  {t:S.s4+.4,b:.4,lx:-54,ly:-120,rx:84,ry:-206,hl:'open',hrt:'flat',smile:.85,br:.4,gx:.4,hrot:2},
  {t:V.s4b[0],b:.4,lx:-54,ly:-120,rx:76,ry:-190,hl:'open',hrt:'open',smile:.5}]);
}
const v4=i=>V.s4b[0]+i*.1;

/* ---------- scene 1: the empty report ---------- */
function scene1(t){
  const lt=t;bg(PAL.blueL,PAL.blue,-400,2500,760);
  for(let i=0;i<5;i++)sparkle(g,200+i*480,820+(i%2)*60,26,{fill:PAL.white,alpha:.55});
  const slide=back(seg(lt,0,.75),1.4),x0=620,y0=200+(1-slide)*900;
  // card shadow, body
  S_(rrect(x0+16,y0+18,680,600,18),PAL.paperDD,0,{off:[0,0],alpha:.5});
  box(x0,y0,680,600,PAL.white,4.4,18,{grain:.25});
  S_(rrect(x0,y0,680,96,18),PAL.coral,4.4);g.save();S_(rect(x0+2,y0+52,676,42),PAL.coral,0,{off:[0,0]});g.restore();
  T_('LAPORAN PENJUALAN',x0+340,y0+66,{font:FSLAB(40),fill:PAL.white,plate:PAL.coralD,align:'center',track:1});
  T_('3 MINGGU SISTEM BARU',x0+36,y0+138,{font:FJOST(24,600),fill:PAL.inkSoft,track:3});
  T_('KUE',x0+36,y0+186,{font:FSLAB(26),fill:PAL.ink,plate:PAL.mustardL});T_('TERJUAL',x0+440,y0+186,{font:FSLAB(26),fill:PAL.ink,plate:PAL.mustardL});
  for(let i=0;i<5;i++){const y=y0+226+i*72,u=ss(seg(lt,.9+i*.2,1.6+i*.2));
    ink(g,[[x0+26,y+40],[x0+654,y+40]],2.4*LK,{upto:u,breaks:.1,seed:i+3});
    dashed(g,[[x0+36,y+8],[x0+360,y+8]],3.4*LK,18,12,0,PAL.inkSoft,u);
    dashed(g,[[x0+450,y+8],[x0+630,y+8]],3.4*LK,18,12,0,PAL.inkSoft,u);}
  // a lonely stamp "0" kind of dot on the last row
  const pr=POPS(lt,3.0);if(pr>0){g.save();g.translate(x0+560,y0+226+3*72+16);g.scale(pr,pr);circ(0,0,20,PAL.mustardL,3.4);g.restore();}
}

/* ---------- scene 2: the bakery, the case, the drawer ---------- */
function scene2(t){
  const lt=t-S.s2;bg(PAL.mustardL,PAL.mustard,-400,3700,760);
  // awning and sign
  for(let i=0;i<8;i++){const x=300+i*100;S_([[x,230],[x+100,230],[x+100,330],[x,330]],i%2?PAL.white:PAL.coral,3.2);S_(ellipse(x+50,330,50,26,20,0,Math.PI),i%2?PAL.white:PAL.coral,3.2);}
  box(380,96,640,104,PAL.plum,4.4,16);T_('TOKO KUE BU RINA',700,172,{font:FSLAB(54),fill:PAL.white,plate:PAL.coralD,align:'center',track:2});
  box(340,380,720,350,PAL.white,4,12,{grain:.2});S_(rect(380,420,640,270),PAL.blueL,3.2);
  star(g,700,555,62,{n:8,inner:.55,fill:PAL.mustardL,line:3.4*LK,rot:lt*.3});T_('RAMAI',700,566,{font:FSLAB(34),fill:PAL.ink,align:'center'});
  // display case
  box(1200,360,800,400,PAL.tealL,4.4,20,{alpha:1,grain:.2});S_(rect(1230,392,740,336),PAL.white,3.4,{alpha:.9});
  for(let r=0;r<3;r++){const y=500+r*110;ink(g,[[1240,y],[1960,y]],5*LK,{seed:r+4});
    for(let c=0;c<5;c++){const i=r*5+c,tv=CAKE_T0+CAKE_ORDER.indexOf(i)*.1,sc=1-POPS(t,tv,.22)*.0-ss(seg(t,tv,tv+.2)),cols=[PAL.pink,PAL.mustard,PAL.brownL,PAL.coralL,PAL.avocadoL];
      cake(1290+c*140,y,(i+r)%3,cols[(i*2+r)%5],sc);
      if(t>tv&&t<tv+.35){sparkle(g,1290+c*140,y-40,40*(1-seg(t,tv,tv+.35)),{fill:PAL.white,rot:i});}}}
  ink(g,[[1200,360],[1200,760]],5*LK,{breaks:.1,seed:3});
  // counter, register, drawer
  box(2100,600,1100,190,PAL.kraft,4.4,10);S_(rect(2100,568,1100,46),PAL.kraftL,4.4);
  box(2380,380,320,190,PAL.chrome,4.4,18);box(2410,404,160,66,PAL.white,3.4,8);
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)box(2410+c*38,486+r*24,30,18,c%2?PAL.mustardL:PAL.blueL,2.6,4);
  const op=ss(seg(t,DRAWER_OPEN,DRAWER_OPEN+.35));
  box(2370,660,340,70+op*56,PAL.inkSoft,3.4,8);   // interior shadow
  g.save();g.translate(2540,690);g.rotate(-.06);box(-130,-30-op*34,260,60,PAL.blue,3.6,8);ink(g,[[-130,-6-op*34],[130,-6-op*34]],2.4*LK,{});g.restore();
  box(2350,664+op*46,380,92,PAL.kraftD,4.2,10);box(2490,696+op*46,100,22,PAL.kraftL,3.2,10);
  // the drawer's bell ring on opening
  if(t>DRAWER_OPEN&&t<DRAWER_OPEN+.5){const u=seg(t,DRAWER_OPEN,DRAWER_OPEN+.5);ink(g,ellipse(2540,700,40+u*140,20+u*70,36),4*LK,{closed:true,alpha:1-u,breaks:.3});}
}
function calloutWorld(t){ // screen space call-out on the notebook
  if(t<CALLOUT_T||t>17.0)return;const c=CAM,sc=POPS(t,CALLOUT_T,.35)*(1-ss(seg(t,16.65,16.95))),R=VERT?330:310,ctr=VERT?[540,520]:[960,430];if(sc<=.01)return;
  const [ax,ay]=toScreen(c,2540,690);
  g.save();g.setTransform(1,0,0,1,0,0);
  ink(g,[[ctr[0],ctr[1]+R*.7*sc],[ax,ay-30]],4,{wob:.2,breaks:.1,seed:5});
  ink(g,ellipse(ax,ay,70,38,28),4,{closed:true,breaks:.3,seed:8});
  g.translate(ctr[0],ctr[1]);g.scale(sc,sc);
  const R_=ellipse(0,0,R,R,64);shape(g,R_,{fill:PAL.white,line:5,breaks:.12,seed:2,off:[10,8]});
  g.save();g.beginPath();R_.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
  // notebook, native scale, two pages
  g.fillStyle=PAL.blueL;g.fillRect(-R,-R,2*R,2*R);
  shape(g,rrect(-250,-190,500,380,14),{fill:PAL.blue,line:4,off:[6,5]});
  shape(g,rrect(-236,-176,236,352,10),{fill:PAL.white,line:3.4,off:[3,3]});shape(g,rrect(0,-176,236,352,10),{fill:PAL.white,line:3.4,off:[3,3]});
  const Rn=rng(77);
  for(let i=0;i<8;i++){const y=-136+i*38;ink(g,[[-220,y],[-20,y]],2,{color:PAL.blueD,breaks:.1,seed:i});ink(g,[[20,y],[220,y]],2,{color:PAL.blueD,breaks:.1,seed:i+9});}
  const wr=ss(seg(t,CALLOUT_T+.3,CALLOUT_T+2.2));
  for(let i=0;i<8;i++){ // scribbled lines and tally marks
    const y=-146+i*38,pts=[];for(let k=0;k<=18;k++)pts.push([-212+k*(i%2?9:11),y+Math.sin(k*1.8+i)*7+Rn()*3]);
    ink(g,pts,3.4,{upto:clamp(wr*8-i*.9),wob:.3,seed:i+30});}
  for(let i=0;i<4;i++){const x=40+i*52,u=clamp(wr*5-i);for(let k=0;k<4;k++)ink(g,[[x+k*9,-130],[x+k*9+1,-92]],3.6,{upto:clamp(u*4-k)});ink(g,[[x-4,-94],[x+36,-128]],3.6,{upto:clamp(u*4-3)});}
  for(let i=0;i<5;i++){const x=40+i*40;ink(g,[[x,-60+Rn()*4],[x+26,-52+Rn()*6],[x+8,-40]],3,{upto:clamp(wr*6-i-2),seed:i});}
  star(g,170,120,34,{n:8,inner:.5,fill:PAL.mustard,line:3.4,rot:.2,alpha:clamp(wr*3-1.2)});
  g.restore();
  g.restore();
  g.save();g.setTransform(1,0,0,1,0,0);T_('BUKU TULIS',ctr[0],ctr[1]+R+62,{font:FSLAB(46),fill:PAL.ink,plate:PAL.mustard,align:'center',track:2,alpha:sc});g.restore();
}

/* ---------- scene 3: three screens, a queue, one scribble ---------- */
function scene3(t){
  const lt=t-S.s3;bg(PAL.tealL,PAL.tealD,-400,3300,760);
  // Wulan behind the counter
  figure(g,2330,790,.92,{keys:KW,pal:PAL_WULAN,t,seed:21,swayK:.2});
  box(60,610,2900,190,PAL.kraft,4.4,10);S_(rect(60,578,2900,46),PAL.kraftL,4.4);
  // three screens
  const nm=['MASUK','PILIH','BAYAR'];
  for(let i=0;i<3;i++){const x=760+i*500,on=t>=SCR_T[i],pp=POPS(t,S.s3+.2+i*.12,.3);
    g.save();g.translate(x,420);g.scale(pp,pp);
    box(-190,-170,380,300,on?PAL.white:PAL.paperD,4.4,16);box(-168,-146,336,252,on?PAL.blueL:PAL.white,3.4,10);
    S_(rect(-168,-146,336,52),on?PAL.coral:PAL.paperDD,3.4);T_(nm[i],0,-108,{font:FJOST(30,700),fill:on?PAL.white:PAL.inkSoft,align:'center',track:4});
    for(let k=0;k<3;k++)ink(g,[[-140,-60+k*36],[k===1?20:80,-60+k*36]],3.4*LK,{color:PAL.inkSoft,seed:i*4+k});
    box(40,40,110,46,on?PAL.mustard:PAL.paperDD,3.4,12);
    S_(rect(-30,130,60,50),PAL.chromeD,3.4);S_(rect(-90,176,180,18),PAL.chrome,3.4);
    if(on){star(g,-150,-190,40,{n:8,inner:.5,fill:PAL.mustard,line:3.4*LK});circ(-150,-190,28,PAL.ink,0);T_(String(i+1),-150,-176,{font:FSLAB(36),fill:PAL.paper,align:'center'});}
    g.restore();
    if(t>=SCR_T[i]&&t<SCR_T[i]+.55){const u=seg(t,SCR_T[i],SCR_T[i]+.55);ink(g,ellipse(x,420,200+u*170,170+u*140,40),4*LK,{closed:true,alpha:1-u,breaks:.25,seed:i});}}
  // the customer hops from screen to screen
  const cxs=[560,1010,1510,1960];let cx=560,hop=0;
  for(let i=0;i<3;i++){const a=SCR_T[i]-.35,b=SCR_T[i]+.15;if(t>=a){const u=seg(t,a,b);cx=lerp(i?cxs[i]:560,cxs[i],ss(u));if(u>0&&u<1)hop=Math.sin(u*Math.PI)*60;}}
  const cu=POPS(t,S.s3+1.0,.35);person(cx,860-hop,1.55,PAL.coral,PAL.hair,cu);
  // queue grows to the left
  for(let i=0;i<9;i++){const tq=QUEUE_T0+i*.2,p=POPS(t,tq,.3);person(170+i*150,880+((i%2)*40),1.4,[PAL.mustard,PAL.avocado,PAL.blue,PAL.pink,PAL.kraftL][i%5],[PAL.hair,PAL.brown,PAL.plum][i%3],p);}
  // notebook with a single scribble
  box(1840,520,360,70,PAL.blue,4.4,10);S_(rect(1856,500,160,72),PAL.white,3.4);S_(rect(2022,500,160,72),PAL.white,3.4);
  for(let k=0;k<3;k++){ink(g,[[1870,516+k*18],[2004,516+k*18]],2*LK,{color:PAL.blueD});ink(g,[[2036,516+k*18],[2168,516+k*18]],2*LK,{color:PAL.blueD});}
  const su=seg(t,SCRIB_T,SCRIB_T+.55);ink(g,[[2050,512],[2090,566],[2110,508],[2152,560]],5.6*LK,{upto:su,wob:.3,seed:44,color:PAL.coralD});
  if(su>0&&su<1)sparkle(g,2152,540,26,{fill:PAL.white,rot:t*3});
}

/* ---------- scene 4: who does it help? two colour blocks, then two bars ---------- */
function scene4a(t){
  const lt=t-S.s4;
  plane(g,rect(-800,-900,1760,1700),PAL.pink);plane(g,rect(-800,760,1760,1000),PAL.coral);
  plane(g,rect(960,-900,1840,1700),PAL.blueL);plane(g,rect(960,760,1840,1000),PAL.blueD);
  ink(g,[[960,-400],[960,1400]],8*LK,{breaks:.15,seed:5});ink(g,[[-800,760],[960,760]],4*LK,{breaks:.35,seed:9});ink(g,[[960,760],[2800,760]],4*LK,{breaks:.35,seed:10});
  for(let i=0;i<6;i++)sparkle(g,120+i*320,160+(i%3)*90,22,{fill:PAL.white,alpha:.7});
  const litL=seg(t,V.s4a[0]+.2,V.s4a[0]+.6)*(1-seg(t,V.s4a[1],V.s4a[1]+.3)),litR=seg(t,V.s4b[0]+.2,V.s4b[0]+.6)*(1-seg(t,V.s4b[1],V.s4b[1]+.3));
  g.save();g.beginPath();g.rect(-800,-900,1760,1700);g.clip();if(litL>0)rays(g,640,520,30,1500,PAL.mustardL,{alpha:.4*litL,rot:t*.25});g.restore();
  g.save();g.beginPath();g.rect(960,-900,1840,1700);g.clip();if(litR>0)rays(g,1320,520,30,1500,PAL.mustardL,{alpha:.4*litR,rot:-t*.25});g.restore();
  // Bu Rina side
  figure(g,250,930,.9,{keys:KR,pal:PAL_RINA,t,seed:31,swayK:.15});
  g.save();g.translate(640,520);const pL=POPS(t,S.s4+.35,.35);g.scale(pL,pL);
  box(-200,-250,400,500,PAL.white,4.4,16);S_(rrect(-200,-250,400,96,16),PAL.coral,4.4);S_(rect(-198,-200,396,44),PAL.coral,0,{off:[0,0]});
  T_('BU RINA',0,-184,{font:FSLAB(44),fill:PAL.white,plate:PAL.coralD,align:'center',track:2});T_('LAPORAN',0,-110,{font:FJOST(34,700),fill:PAL.ink,align:'center',track:5});
  for(let i=0;i<3;i++)box(-120+i*90,40-(i+1)*50,64,(i+1)*50+60,[PAL.teal,PAL.mustard,PAL.coral][i],3.6,6);
  star(g,130,-60,44,{n:8,inner:.5,fill:PAL.mustard,line:3.4*LK});
  g.restore();
  // Wulan side
  figure(g,1700,930,.9,{keys:KW,pal:PAL_WULAN,t,seed:41,swayK:.15});
  g.save();g.translate(1320,520);const pR=POPS(t,S.s4+.55,.35);g.scale(pR,pR);
  box(-200,-250,400,500,PAL.white,4.4,16);S_(rrect(-200,-250,400,96,16),PAL.teal,4.4);S_(rect(-198,-200,396,44),PAL.teal,0,{off:[0,0]});
  T_('WULAN',0,-184,{font:FSLAB(44),fill:PAL.white,plate:PAL.tealD,align:'center',track:2});T_('KERJA TAMBAHAN',0,-110,{font:FJOST(32,700),fill:PAL.ink,align:'center',track:3});
  const Rn=rng(9);for(let i=0;i<5;i++){const pts=[];for(let k=0;k<=14;k++)pts.push([-140+k*20,-40+i*38+Math.sin(k*1.7+i)*9+Rn()*3]);ink(g,pts,3.6*LK,{wob:.3,seed:i+2});}
  for(let i=0;i<3;i++)circ(-130+i*60,180,16,PAL.mustardL,3.2);
  g.restore();
}
function scene4b(t){
  const lt=t-WIPE_B-.4;plane(g,rect(-900,-900,3800,3000),PAL.mustardL);rays(g,960,560,36,1900,PAL.mustard,{alpha:.28,rot:t*.08});
  plane(g,rect(-900,760,3800,1200),PAL.mustard);ink(g,[[-900,760],[2800,760]],4*LK,{breaks:.35,seed:7});
  // source chip
  const pc=POPS(t,WIPE_B+.7,.35);g.save();g.translate(1100,250);g.scale(pc,pc);
  box(-390,-62,780,124,PAL.white,4.2,22);T_('STUDI 1989',-360,-12,{font:FJOST(26,700),fill:PAL.coralD,track:5});T_('Davis, Bagozzi, Warshaw, 1989',-360,36,{font:FJOST(40,600),fill:PAL.ink});
  star(g,330,0,34,{n:8,inner:.5,fill:PAL.mustard,line:3.4*LK,rot:t*.5});g.restore();
  // bars: direction of the finding only, no numbers
  const g1=eo(seg(t,BARS_T[0],BARS_T[0]+.9)),g2=eo(seg(t,BARS_T[1],BARS_T[1]+.6));
  T_('MANFAAT',430,368,{font:FSLAB(52),fill:PAL.ink,plate:PAL.coralL,track:2,alpha:ss(seg(t,BARS_T[0]-.4,BARS_T[0]))});
  box(430,396,980*Math.max(.001,g1),150,PAL.coral,4.6,14);
  T_('KEMUDAHAN',430,654,{font:FSLAB(52),fill:PAL.ink,plate:PAL.tealL,track:2,alpha:ss(seg(t,BARS_T[1]-.4,BARS_T[1]))});
  box(430,682,260*Math.max(.001,g2),130,PAL.teal,4.6,14);
  if(t>BARS_T[0]+.9){const pu=POPS(t,BARS_T[0]+1.0,.35);g.save();g.translate(1500,470);g.scale(pu,pu);star(g,0,0,122,{n:12,inner:.78,fill:PAL.mustardL,line:3.6*LK,rot:t*.2});T_('JAUH',0,-6,{font:FSLAB(40),fill:PAL.ink,align:'center'});T_('LEBIH BESAR',0,38,{font:FJOST(28,700),fill:PAL.ink,align:'center'});g.restore();}
}

/* ---------- scene 5: the drawer shuts ---------- */
function scene5(t){
  bg(PAL.avocadoL,PAL.avocado,-800,2800,760);
  const cl=ss(seg(t,DRAWER_CLOSE,DRAWER_CLOSE+.38)),dy=(1-cl)*150;
  box(240,230,1480,600,PAL.brownL,4.6,18);S_(rect(300,290,1360,230),PAL.inkSoft,4);   // cabinet and dark opening
  const open=1-cl;if(open>.02){g.save();g.translate(960,430);g.rotate(-.05);box(-260,-60+(1-open)*30,520,130,PAL.blue,4.4,10);for(let k=0;k<4;k++)ink(g,[[-230,-34+k*26+(1-open)*30],[230,-34+k*26+(1-open)*30]],2.4*LK,{color:PAL.blueD});ink(g,[[-120,-30],[-60,20],[-30,-34],[40,22],[90,-30]],5*LK,{wob:.3,seed:3,color:PAL.coralD});g.restore();}
  box(300,430+dy,1360,330,PAL.kraft,4.6,14);box(820,520+dy,320,62,PAL.kraftL,4.2,16);T_('KASIR',980,700+dy,{font:FSLAB(60),fill:PAL.ink,plate:PAL.kraftL,align:'center',track:6});
  if(t>DRAWER_CLOSE&&t<DRAWER_CLOSE+.55){const u=seg(t,DRAWER_CLOSE+.3,DRAWER_CLOSE+.55);ink(g,ellipse(980,760,300+u*320,60+u*70,40),4*LK,{closed:true,alpha:1-u,breaks:.3});}
}

/* ---------- scene 6: end card ---------- */
function scene6(t){
  plane(g,rect(-800,-800,3600,2800),PAL.paper);rays(g,960,540,40,1700,PAL.mustardL,{alpha:.6,rot:.15});rays(g,960,540,40,1700,PAL.coralL,{alpha:.25,rot:.15+TAU/80});
  for(let i=0;i<8;i++)sparkle(g,160+i*240,120+(i%3)*70+(i>4?760:0),24,{fill:PAL.white,alpha:.9});
}

/* ---------- screen-space furniture ---------- */
function medallion(cx,cy,r,n,label,col,sc){
  if(sc<=0)return;g.save();g.setTransform(1,0,0,1,0,0);g.translate(cx,cy);g.scale(sc,sc);
  star(g,0,0,r*1.32,{n:16,inner:.82,fill:PAL[col+'L']||PAL[col],line:4,rot:.1});
  shape(g,ellipse(0,0,r,r,56),{fill:PAL.ink,line:0,off:[7,6]});shape(g,ellipse(0,0,r*.84,r*.84,56),{fill:PAL.paper,line:4,breaks:.1});
  text(g,String(n),0,r*.4,{font:FSLAB(r*1.15),fill:PAL.ink,plate:PAL[col],align:'center'});
  text(g,'BAGIAN '+n,0,-r*.5,{font:FJOST(r*.2,700),fill:PAL.inkSoft,align:'center',track:5});
  g.restore();
  g.save();g.setTransform(1,0,0,1,0,0);text(g,label,cx,cy+r*1.62*sc,{font:FSLAB(Math.round(r*.34*Math.min(1,sc))),fill:PAL.ink,plate:PAL[col+'L']||PAL.mustardL,align:'center',track:6,alpha:Math.min(1,sc*1.2)});g.restore();
}
function header(t,k){ // step header: ink disc, "BAGIAN n DARI 3", title
  const m=MED[k],a=seg(t,m.T+.75,m.T+1.15);if(a<=0)return;const fade=1-seg(t,(MED[k+1]?MED[k+1].T:S.s5)-.4,(MED[k+1]?MED[k+1].T:S.s5)-.1);if(fade<=0)return;
  const x=lerp(-420,VERT?60:90,eo(twos(a,12)))  ,y=VERT?120:96;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=fade;
  shape(g,ellipse(x+40,y+26,40,40,32),{fill:PAL.ink,line:0,off:[5,4]});text(g,String(m.n),x+40,y+44,{font:FSLAB(46),fill:PAL.paper,align:'center'});
  text(g,'BAGIAN '+m.n+' DARI 3',x+100,y+2,{font:FJOST(22,700),fill:PAL.inkSoft,track:5});
  text(g,m.label,x+100,y+52,{font:FSLAB(40),fill:PAL.ink,plate:PAL[m.col+'L']||PAL.mustardL,track:3});
  g.restore();
}
function titleCard(t){
  const a=seg(t,.15,.55),b=1-seg(t,4.1,4.45);if(a<=0||b<=0)return;
  const x=lerp(-700,VERT?60:90,eo(twos(a,12))),y=VERT?150:110;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=b;
  text(g,'Kenapa Sistem Gagal',x,y+44,{font:FOLEO(VERT?74:84),fill:PAL.ink,plate:PAL.coralL,seed:2});
  text(g,'EPS 01',x+4,y+104,{font:FSLAB(38),fill:PAL.ink,plate:PAL.mustardL,track:8});g.restore();
}
function statusLabel(t){
  const a=seg(t,5.3,5.7),b=1-seg(t,28.1,28.45);if(a<=0||b<=0)return;
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(a,b);
  const str='ILUSTRASI · TOKOH DAN ANGKA REKAAN',px=VERT?20:22;g.font=FJOST(px,700);g.letterSpacing='3px';const w=g.measureText(str).width+56;g.letterSpacing='0px';
  const x=VW-w-(VERT?36:60),y=VERT?36:36;shape(g,rrect(x,y,w,48,12),{fill:PAL.paper,line:3.4,seed:6,off:[4,3]});text(g,str,x+28,y+32,{font:FJOST(px,700),fill:PAL.inkSoft,track:3});g.restore();
}
const CAP=[[.30,4.9,'Sistem kasir baru sudah tiga minggu. Laporan penjualannya hampir kosong.'],
 [4.95,10.25,'Toko kue Bu Rina, tokoh rekaan, ramai. Etalasenya habis tiap sore.'],
 [10.28,17.0,'Aku mencari jawabannya, dan ketemu di laci kasir: sebuah buku tulis penuh coretan.'],
 [17.9,20.9,'Wulan, kasirnya, tidak menolak.'],
 [20.94,25.6,'Satu pelanggan butuh tiga layar, dan antrean sudah memanjang sebelum layar ketiga.'],
 [25.65,28.3,'Buku tulis cukup satu coretan.'],
 [28.85,31.55,'Sistem itu berguna untuk Bu Rina yang ingin laporan.'],
 [31.6,34.7,'Untuk Wulan, ia cuma menambah kerja.'],
 [34.75,41.4,'Studi tahun 1989 menemukan manfaat berpengaruh jauh lebih besar daripada kemudahan.'],
 [42.3,45.7,'Yang tidak membantu orangnya akan dikerjakan diam-diam di laci.']];
export const srtCues=()=>CAP.map(([t0,t1,text])=>({t0,t1,text}));
function wrap(str,maxW,font){g.font=font;const w=str.split(' ');let ln='',L=[];for(const x of w){const tt=ln?ln+' '+x:x;if(g.measureText(tt).width>maxW&&ln){L.push(ln);ln=x;}else ln=tt;}L.push(ln);return L;}
function caption(t){
  const c=CAP.find(c=>t>=c[0]&&t<c[1]);if(!c||t>=S.s6-.1)return;
  const a=ss(seg(t,c[0],c[0]+.14)),rise=(1-a)*14;const px=VERT?36:40,maxW=VERT?900:1080,cx=VERT?540:740,by=VERT?1330:990;
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;
  const lines=wrap(c[2],maxW,FJOST(px,600)),lh=px*1.3,h=lines.length*lh+34;let wmax=0;for(const l of lines)wmax=Math.max(wmax,measure(g,l,FJOST(px,600)));
  const w=wmax+130,x=cx-w/2,y=by-h+rise;
  shape(g,rrect(x,y,w,h,22),{fill:PAL.paper,line:3.6,seed:8,off:[5,4],grain:.2});
  const spin=t*1.2;star(g,x+36,y+h/2,16,{n:4,inner:.4,fill:PAL.mustard,line:0,rot:spin});star(g,x+w-36,y+h/2,16,{n:4,inner:.4,fill:PAL.coral,line:0,rot:-spin});
  lines.forEach((l,i)=>text(g,l,cx,y+px+14+i*lh,{font:FJOST(px,600),fill:PAL.ink,align:'center',seed:9}));
  g.restore();
}
function pieterOverlay(t){
  if(t<.6||t>=S.s6-.05)return;
  g.save();g.setTransform(1,0,0,1,0,0);
  const x=VERT?800:1660,y=VERT?1860:1062,s=VERT?1.08:.9;
  const enter=ss(seg(t,.6,1.1)),slide=(1-enter)*260;
  g.globalAlpha=1;figure(g,x+slide,y,s,{keys:KP,pal:PAL_PIETER,t,lip:lipAt(twos(t,12)),seed:5,swayK:.2});g.restore();
}
function endCardOverlay(t){
  if(t<S.s6)return;g.save();g.setTransform(1,0,0,1,0,0);
  const u=eo(seg(t,S.s6,S.s6+.6));
  const pc=VERT?[540,1180]:[560,1050],ps=(VERT?1.75:1.95)*(.6+.4*u);
  figure(g,pc[0],pc[1],ps,{keys:KP,pal:PAL_PIETER,t,lip:0,seed:5,swayK:.12,alpha:u});
  // logo plate
  const lw=VERT?840:760,lh=lw*LOGO.height/LOGO.width,lx=VERT?(VW-lw)/2-30:1010,ly=VERT?1500:(VH-lh)/2-70-0,pp=POPS(t,S.s6+.5,.4);
  g.save();g.translate(lx+(lw+60)/2,ly+(lh+60)/2);g.scale(pp,pp);g.translate(-(lx+(lw+60)/2),-(ly+(lh+60)/2));
  shape(g,rrect(lx,ly,lw+60,lh+60,26),{fill:PAL.white,line:4.6,seed:12,off:[10,8],grain:.2});g.drawImage(LOGO,lx+30,ly+30,lw,lh);
  star(g,lx+lw+60,ly-4,30,{n:8,inner:.5,fill:PAL.mustard,line:3.4,rot:.2});star(g,lx,ly+lh+64,22,{n:4,inner:.4,fill:PAL.coral,line:0,rot:.3});
  g.restore();
  text(g,'KENAPA SISTEM GAGAL · EPS 01',lx+(lw+60)/2,ly+lh+130,{font:FJOST(VERT?26:28,700),fill:PAL.inkSoft,align:'center',track:6,alpha:pp});
  g.restore();
}

/* ---------- frame ---------- */
const SC=[{cam:camS1,draw:scene1},{cam:camS2,draw:scene2},{cam:camS3,draw:scene3},null,{cam:camS5,draw:scene5},{cam:camS6,draw:scene6}];
function drawScene(i,t){
  if(i===3){if(t<WIPE_B+.4){applyCam(camS4a(t));scene4a(t);}else{applyCam(camS4b(t));scene4b(t);}return;}
  const c=SC[i].cam(Math.max(t,[0,S.s2,S.s3,S.s4,S.s5,S.s6][i]));applyCam(c);SC[i].draw(t);if(i===1)CAMSAVE=c;
}
let CAMSAVE=null;
const idxAt=t=>t<S.s2?0:t<S.s3?1:t<S.s4?2:t<S.s5?3:t<S.s6?4:5;
function colourWipe(t,t0,t1,col,dir){ // block wipe: covers, then uncovers
  const u=seg(t,t0,t1);if(u<=0||u>=1)return false;const h=VH,w=VW;g.save();g.setTransform(1,0,0,1,0,0);
  const p1=ss(clamp(u*2)),p2=ss(clamp(u*2-1));
  const pts=dir==='up'?(u<.5?rect(0,h*(1-p1),w,h*p1+60):rect(0,0,w,h*(1-p2)+0.01)):(u<.5?rect(0,0,w*p1,h):rect(w*p2,0,w*(1-p2)+.01,h));
  shape(g,pts,{fill:PAL[col],line:0,off:[8,6]});
  const edge=dir==='up'?(u<.5?[[0,h*(1-p1)],[w,h*(1-p1)]]:[[0,h*(1-p2)],[w,h*(1-p2)]]):(u<.5?[[w*p1,0],[w*p1,h]]:[[w*p2,0],[w*p2,h]]);
  ink(g,edge,7,{breaks:.2,seed:3});g.restore();return u<.5;
}
export function renderFilm(ctx,t,Q){
  g=ctx;setClock(t);if(!KP){KP=pieterKeys();minorKeys();}
  g.setTransform(1,0,0,1,0,0);g.fillStyle=PAL.paper;g.fillRect(0,0,VW,VH);
  // which scene(s)
  let i=idxAt(t),iris=null;
  for(const m of MED){if(t>=m.T-.5&&t<m.T+.7)iris=m;}
  const irisOut=(t>=IRIS_OUT&&t<S.s6+.7);
  if(iris){
    const k=MED.indexOf(iris)+1,u=seg(t,iris.T,iris.T+.65),cxs=VW/2,cys=VERT?OY:VH/2;
    if(t<iris.T)drawScene(k-1,t);else drawScene(k-1,t);
    const r=ss(u)*Math.hypot(VW,VH)*.62;
    if(u>0){g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.arc(cxs,cys,r,0,TAU);g.clip();drawScene(k,t);g.restore();}
    const pop=t<iris.T?POPS(t,iris.T-.45,.3):1+u*5;
    if(u<.95){medallion(cxs,cys,VERT?170:190,iris.n,iris.label,iris.col,pop*(1-ss(seg(u,.5,1))));}
  } else if(irisOut){
    const u=seg(t,IRIS_OUT,S.s6+.3);drawScene(4,t);
    const k=t<S.s6?ss(seg(t,IRIS_OUT,S.s6-.1)):1;
    if(t<S.s6){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=PAL.ink;g.beginPath();g.rect(0,0,VW,VH);const [ax,ay]=toScreen(CAM,980,520);g.arc(ax,ay,Math.hypot(VW,VH)*.6*(1-k)+70,0,TAU,true);g.fill('evenodd');g.restore();}
    else{drawScene(5,t);const v=ss(seg(t,S.s6,S.s6+.6));g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=PAL.ink;g.beginPath();g.rect(0,0,VW,VH);g.arc(VW/2,VH/2,Math.hypot(VW,VH)*.6*v+1,0,TAU,true);g.fill('evenodd');g.restore();}
  } else {
    drawScene(i,t);
    // the colour-block wipes
    if(i===3&&t>=WIPE_B&&t<WIPE_B+.8)colourWipe(t,WIPE_B,WIPE_B+.8,'mustard','up');
    if(t>=WIPE_5-.1&&t<WIPE_5+.8){const u=seg(t,WIPE_5-.1,WIPE_5+.8);drawScene(u<.5?3:4,t);colourWipe(t,WIPE_5-.1,WIPE_5+.8,'avocado','side');}
  }
  // screen furniture
  calloutWorld(t);
  titleCard(t);for(let k=0;k<3;k++)header(t,k);statusLabel(t);
  caption(t);pieterOverlay(t);endCardOverlay(t);
  g.setTransform(1,0,0,1,0,0);paperFinish(g,VW,VH,1);
}
export function events(){
  const ev=[];const E=(t,type,o={})=>ev.push({t:+t.toFixed(3),type,...o});
  for(const m of MED){E(m.T-.3,'stamp');E(m.T,'iris');}
  for(let i=0;i<15;i++)E(CAKE_T0+i*.1,'pop',{n:i});
  E(DRAWER_OPEN,'drawer');E(CALLOUT_T,'pop2');
  for(let i=0;i<3;i++)E(SCR_T[i],'beep',{n:i});
  for(let i=0;i<9;i++)E(QUEUE_T0+i*.2,'pop',{n:i});
  E(SCRIB_T,'scratch',{d:.55});E(S.s4+.35,'pop2');E(S.s4+.55,'pop2');E(WIPE_B,'swish');E(WIPE_B+.7,'stamp');E(BARS_T[0],'swish');E(BARS_T[1],'swish');
  E(WIPE_5-.1,'swish');E(DRAWER_CLOSE,'thump');E(IRIS_OUT,'iris');E(S.s6,'chord');E(S.s6+.5,'stamp');
  return ev;
}
export function texts(t){
  const o=[],W=(id,text,a,b,x0,y0,x1,y1)=>{if(t>=a&&t<b)o.push({id,text,x0,y0,x1,y1});};
  W('title','Kenapa Sistem Gagal EPS 01',.7,4.1,60,60,900,240);
  W('status','ILUSTRASI TOKOH DAN ANGKA REKAAN',5.7,28.1,0,0,VW,100);
  W('chip','Davis, Bagozzi, Warshaw, 1989',WIPE_B+1.1,WIPE_5-.1,400,100,1520,240);
  W('m1','MANFAAT',BARS_T[0],WIPE_5-.1,430,300,900,400);W('m2','KEMUDAHAN',BARS_T[1],WIPE_5-.1,430,600,900,700);
  W('callout','BUKU TULIS',CALLOUT_T+.4,S.s3,600,780,1320,860);
  return o;
}

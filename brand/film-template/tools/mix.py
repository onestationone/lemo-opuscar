"""Dibuang dari Rumah Sendiri: the sound. A cool-jazz combo at 60 bpm (vibraphone, pizzicato bass, brushes, flute and clarinet), foley on every visible action,
Alvar's narration. The first shot opens on a room tone only; the stop after the chart is a real silence (everything but nothing), and the first sound after it is one bass note.
Reads cues.json and timeline.json (from tools/timeline.py), voice/*.wav. Run from the library root."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio import sfx as X
from core.audio.sfx import SR, add, bp, lp, hp, compress, limit

K = json.load(open(os.path.join(HERE, 'cues.json'))); TL = json.load(open(os.path.join(HERE, 'timeline.json')))
DUR = K['DUR']; N = int(DUR * SR); S.seed(31)
SC = K['sc']; HOLD = (K['hold7'][0], K['hold7'][1] - .02)
ev = []
def E(t, inst, p, d, v, pan=0.0): ev.append((t, inst, p, d, v, pan))
def D(**k): ev.append(k)
quiet = lambda t: HOLD[0] <= t < HOLD[1]
def beats(a, b, step=1.0):
    t = a; k = 0
    while t < b - 1e-6:
        yield k, t; t += step; k += 1

CH = [(['D2', 'F2', 'A2', 'C3'], ['F4', 'A4', 'C5', 'E5']), (['G1', 'B1', 'D2', 'F2'], ['B4', 'D5', 'F5', 'G4']),
      (['C2', 'E2', 'G2', 'B2'], ['E4', 'G4', 'B4', 'D5']), (['A1', 'C2', 'E2', 'G2'], ['C5', 'E5', 'G5', 'A4'])]
def combo(a, b, bass=True, vibes=True, brush=True, wood=False, vv=.34, bv=.62):
    for k, t in beats(a, b):
        if quiet(t): continue
        bar, bt = int(t // 4) % 4, int(t) % 4; bs, tn = CH[bar]
        if bass: E(t, 'contrabass_pizz', bs[bt], .8, bv, .1)
        if vibes and bt in (1, 3): E(t, 'vibraphone', tn[(bt + bar) % 4], .9, vv, -.25); E(t + .02, 'vibraphone', tn[(bt + bar + 2) % 4], .9, vv * .8, -.2)
        if brush:
            E(t, 'hihat', None, None, .10, .3); E(t + .667, 'hihat', None, None, .08, .3)
        if wood and bt in (0, 2): E(t + .5, 'woodblock', None, None, .28, -.4)
def phrase(a, notes, inst='flute_stac', v=.4, pan=.25, step=.5):
    for i, n in enumerate(notes):
        if n and not quiet(a + i * step): E(a + i * step, inst, n, step * .9, v, pan)

# 1  the room: bass and a slow vibraphone only, nothing before the first word
combo(.6, SC[1], brush=False, vv=.26, bv=.5)
E(K['title'], 'timpani', 'D2', 1.0, .4, 0)
# 2  the garage: brushes come in, a small questioning clarinet
combo(SC[1], SC[2], vv=.3)
phrase(SC[1] + 2, ['A4', None, 'F4', 'E4', None, 'D4'], 'clarinet_stac', .36, -.2, .6)
phrase(K['age'] - .1, ['C5', 'E5', 'G5'], 'glockenspiel', .4, .3, .2)
# 3  step one: brighter, flute line, a glockenspiel on each door
combo(SC[2], SC[3], vv=.36, wood=True)
phrase(K['t3'], ['E5', 'G5', 'A5', 'G5', 'E5', None, 'D5', 'E5'], 'flute_stac', .4, .3, .5)
for tb, p in ((K['door1'], 'C6'), (K['door2'], 'E6')): E(tb, 'glockenspiel', p, 1.4, .5, .3)
# 4  step two: curious, clarinet answers, the toy gets a xylophone
combo(SC[3], SC[4], vv=.32, wood=True)
phrase(K['t4'], ['G4', 'A4', 'C5', None, 'A4', 'G4', 'E4', None], 'clarinet_stac', .38, -.25, .5)
for k, t in beats(K['toy'], SC[4], .5): E(t, 'xylophone', ['C6', 'E6', 'G6', 'E6'][k % 4], .2, .3, .3)
# 5  step three: pointed, woodblock and snare ticks, the cuts land on strikes
combo(SC[4], SC[5], vv=.3, wood=True, bv=.66)
for k in range(8): E(K['strike0'] + k * .19, 'woodblock', None, None, .5, -.3 + .08 * k)
E(K['four'], 'glockenspiel', 'G6', 1.4, .55, .3); E(K['four'] + .05, 'timpani', 'C3', 1.0, .5, 0)
# 6  proof: the line draws and the band rises, strings swell under the chart
combo(SC[5], SC[6] - .05, vv=.38, bv=.68)
for i, p in enumerate(['C4', 'E4', 'G4']): D(t=K['chart'][0], inst='violins', pitch=p, dur=SC[6] - K['chart'][0] - .1, vel=.26, pan=.2, attack=1.0)
for k, t in beats(K['chart'][0], K['chart'][1], .5): E(t, 'vibraphone', ['C5', 'D5', 'E5', 'G5', 'A5', 'C6'][min(5, int((t - K['chart'][0]) / (K['chart'][1] - K['chart'][0]) * 6))], .8, .3, .3)
E(K['chart'][1], 'glockenspiel', 'C7', 1.6, .5, .3)
# 7  the stop, then one bass note; then three small steps, one per icon
E(HOLD[1] + .02, 'contrabass_pizz', 'C2', 1.4, .7, 0)
combo(K['t7'] - .05, SC[7], bass=True, vibes=False, brush=False, vv=.3, bv=.5)
for i, (p, q) in enumerate((('C5', 'E5'), ('E5', 'G5'), ('G5', 'C6'))): E(K['ic'][i], 'vibraphone', p, 1.0, .42, -.1 + .1 * i); E(K['ic'][i] + .12, 'vibraphone', q, 1.0, .4, .1)
# 8  the door opens: major chord, horns and a bell, resolves
for p in ['C4', 'E4', 'G4', 'B4']: D(t=K['doorOpen'][0], inst='horn', pitch=p, dur=DUR - K['doorOpen'][0] - .3, vel=.3, pan=0, attack=.5)
D(t=K['doorOpen'][0], inst='cellos', pitch='C3', dur=DUR - K['doorOpen'][0] - .3, vel=.4, pan=-.3, attack=.4); D(t=K['doorOpen'][0], inst='violins', pitch='G5', dur=DUR - K['doorOpen'][0] - .3, vel=.3, pan=.3, attack=.6)
E(K['pieter'], 'timpani', 'C3', 1.4, .5, 0)
for i, p in enumerate(['C6', 'E6', 'G6', 'C7']): E(K['logo'] + i * .1, 'glockenspiel', p, 1.8, .5, .3)
music = S.render(ev, dur=DUR + 2); music = S.room(music, size=.3, mix=.1)[:N]

# ------------------------------------------------ foley
fx = np.zeros((N, 2), np.float32)
def addf(x, t, g=1.0, pan=0.0): add(fx, x, t, g, pan)
def hiss(d, lo=2500, hi=9000, v=1.0):
    x = bp(X.noise(d), lo, hi); e = np.minimum(1, X.t_(d) / .03) * np.minimum(1, (d - X.t_(d)) / .08); return (x * e * v).astype(np.float32)
def tone(f0, f1, d, v=1.0):
    tt = X.t_(d); f = f0 + (f1 - f0) * tt / d; ph = 2 * np.pi * np.cumsum(f) / SR; e = np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .05)
    return (np.sin(ph) * e * v).astype(np.float32)
room = lambda a, b, v=.3: addf(lp(X.brown(b - a), 260) * .6 * np.minimum(1, X.t_(b - a) / .4) * np.minimum(1, (b - a - X.t_(b - a)) / .5), a, v, 0)
# transitions: wipes are whooshes, irises a pop and a rising tone
for b, kind in ((SC[1], 'w'), (SC[2], 'i'), (SC[3], 'i'), (SC[4], 'i'), (SC[5], 'w'), (SC[6], 'w'), (SC[7] - .0, 'i')):
    if quiet(b - .3) and kind == 'w': continue
    if kind == 'w': addf(X.whoosh(.6, .9), b - .32, .4, 0)
    else: addf(tone(300, 900, .45, .3), b - .5, .1, 0); addf(X.pop(.9), b - .02, .4, 0); addf(X.whoosh(.5, .8), b, .25, 0)
# 1 the room: a clock, the phone tapped, the title stamped
room(0.0, SC[1], .35)
for tt in np.arange(.5, SC[1], 1.0): addf(X.click(1.6, .5), float(tt), .1, .4)
for tt in (1.2, 1.55, 2.2): addf(X.click(1.2, .8), tt, .12, .3)
addf(X.thump(1.0, 90), K['title'] + .06, .45, 0); addf(X.clack(1.0, .6), K['title'] + .08, .2, 0)
# 2 the garage: the year lands, footsteps on gravel, the sign swings and creaks, the age bubble pops
addf(X.thump(1.0, 80), K['y1985'] + .05, .5, 0); addf(X.clack(1.0, .6), K['y1985'] + .08, .25, 0)
room(SC[1], SC[2], .25)
for k, tt in enumerate(np.arange(K['walk2'], K['walk2'] + 3.9, 1 / 3)): addf(X.thump(.35, 150), float(tt), .22, -.3 + .1 * (k % 2)); addf(hiss(.08, 1500, 5000, .5), float(tt), .1, -.2)
addf(X.creak(1.0), K['sign'] - .05, .35, -.2); addf(X.clack(.8, .6), K['sign'] + .25, .3, -.2)
addf(X.pop(.9), K['age'], .4, .3); addf(X.ding(1.0), K['age'] + .1, .2, .3)
# 3 two doors
room(SC[2], SC[3], .25)
for tb in (K['door1'], K['door2']): addf(X.creak(.9), tb - .05, .35, -.3 if tb == K['door1'] else .3); addf(X.whoosh(.5, .8), tb + .1, .25, 0); addf(X.ding(1.2), tb + .4, .25, 0)
addf(X.thump(1.0, 90), K['t3'] + .06, .35, 0)
# 4 listening: pencils scratch, the ribbon pops, the tin toy winds and hops
room(SC[3], SC[4], .2)
for tt in np.arange(K['t4'] + .8, K['toy'] - .3, .55): addf(hiss(.22, 3000, 9000, .8), float(tt), .12, -.1)
addf(X.pop(.9), K['hasil'], .35, 0); addf(X.clack(1.0, .6), K['hasil'] + .05, .2, 0)
for k, tt in enumerate(np.arange(K['toy'], SC[4] - .2, 1 / 6)):
    addf(X.click(2.0, .6), float(tt), .1, .3)
    if k % 2 == 0: addf(X.thump(.3, 220), float(tt) + .02, .12, .3)
addf(X.thump(1.0, 90), K['t4'] + .06, .35, 0)
# 5 focus: tiles pop onto the board, each strike is a marker stroke, the four slide into the box
room(SC[4], SC[5], .2)
for i in range(12): addf(X.pop(.8), SC[4] + .3 + (i % 4) * .08 + (i // 4) * .12 + .1, .16, -.3 + .06 * i)
addf(X.pop(.9), K['y1997'] + .1, .3, .3); addf(X.ding(1.0), K['y1997'] + .15, .15, .3)
for k in range(8):
    ts = K['strike0'] + k * .19; addf(hiss(.14, 1800, 6000, 1.0), ts, .3, -.3 + .08 * k); addf(hiss(.1, 1800, 6000, 1.0), ts + .08, .25, -.3 + .08 * k); addf(X.thump(.5, 160), ts + .12, .15, -.3 + .08 * k)
addf(X.whoosh(.6, .9), K['four'] + .05, .35, 0); addf(hiss(.5, 1500, 5000, .7), K['four'] + .6, .25, 0); addf(X.thump(1.0, 70), K['four'] + .85, .5, 0); addf(X.ding(1.2), K['four'] + .9, .3, 0)
addf(X.thump(1.0, 90), SC[4] + .6 + .06, .3, 0)
# 6 proof: the line draws itself, the ring lands
room(SC[5], SC[6], .2)
addf(tone(220, 880, K['chart'][1] - K['chart'][0], .3), K['chart'][0], .1, 0); addf(hiss(K['chart'][1] - K['chart'][0], 2500, 7000, .6), K['chart'][0], .14, 0)
addf(X.pop(.9), K['chart'][1] - .1, .4, .3); addf(X.thump(1.0, 70), K['chart'][1] + .1, .45, 0); addf(X.ding(1.4), K['chart'][1] + .15, .3, .3)
# 7 after the stop: one pop and a bell per icon, then the door's iris
for i, ti in enumerate(K['ic']): addf(X.pop(.9 - .05 * i), ti, .4, -.2 + .2 * i); addf(X.ding(1.0 + .1 * i), ti + .05, .22, -.2 + .2 * i)
addf(X.thump(1.0, 90), K['t7'] + .06, .3, 0)
# 8 the door: a long creak, light swell, Pieter pops in, a bell for the logo
d0, d1 = K['doorOpen']
addf(X.creak(d1 - d0 + .3), d0 - .05, .5, -.4); addf(tone(180, 520, d1 - d0 + .3, .25), d0, .1, 0); addf(X.whoosh(.8, .9), d0 + .1, .3, 0)
addf(X.pop(.9), K['pieter'], .45, .3); addf(X.thump(.6, 120), K['pieter'] + .1, .3, .3)
addf(X.ding(1.3), K['logo'] + .05, .3, 0); addf(X.pop(.8), K['logo'], .25, 0)
room(SC[7], DUR, .22)
# the stop: everything but the voice is gated (a short fade, no reverb tail)
gate = np.ones(N); i0, i1 = int(HOLD[0] * SR), int(HOLD[1] * SR); fo, fi = int(.03 * SR), int(.012 * SR)
gate[i0:i0 + fo] = np.linspace(1, 0, fo); gate[i0 + fo:i1] = 0; gate[i1:i1 + fi] = np.linspace(0, 1, fi)
gate[:int(.35 * SR)] = np.linspace(0, 1, int(.35 * SR)) ** 3 * .2      # opens on a room tone only
music = music * gate[:, None]; fx = fx * gate[:, None]

# ------------------------------------------------ narration, ducking, master
voice = np.zeros(N)
for i, v in TL['voice'].items():
    x, sr = sf.read(os.path.join(HERE, 'voice', f'{i}.wav'))
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    i0 = int(v['t0'] * SR); x = x[:N - i0]; voice[i0:i0 + len(x)] += x
voice = hp(voice, 80); voice = compress(voice, thr=.12, ratio=3.0, att=.003, rel=.12)
env = np.convolve(np.abs(voice), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); env = np.clip(env / (np.percentile(env[env > 1e-4], 70) + 1e-9), 0, 1)
env = np.convolve(env, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
mid = np.stack([bp(music[:, c], 300, 4000, 2) for c in (0, 1)], 1); rest = music - mid; music = rest + mid * (1 - .6 * env)[:, None]
vst = np.stack([voice, voice], 1); vmask = env > .5
m_rms = float(np.sqrt(np.mean(music[vmask] ** 2))); v_rms = float(np.sqrt(np.mean(vst[vmask] ** 2)))
g_music = (v_rms / m_rms) * 10 ** (-9.0 / 20)
f_rms = float(np.sqrt(np.mean(fx[np.abs(fx).max(1) > 1e-3] ** 2)) + 1e-9); g_fx = (v_rms / f_rms) * 10 ** (-9.0 / 20)
music = music * (1 + .5 * (1 - env))[:, None]
mix = vst + music * g_music + fx * g_fx
db = lambda x, m: 20 * np.log10(np.sqrt(np.mean(x[m] ** 2)) + 1e-12)
print('voice', round(db(vst, vmask), 1), 'music(vo)', round(db(music * g_music, vmask), 1), 'music(gaps)', round(db(music * g_music, ~vmask), 1))
mix = np.stack([compress(mix[:, c], thr=.5, ratio=2.0) for c in (0, 1)], 1)
fade = np.ones(N); nf = int(.9 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 1.5; mix = mix * fade[:, None]
mix = mix / np.abs(mix).max() * .89; mix = np.stack([limit(mix[:, c], ceil=.4) for c in (0, 1)], 1); mix = mix / np.abs(mix).max() * .89
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
names = sorted({e[1] if isinstance(e, tuple) else e['inst'] for e in ev}); open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(S.credits(names)) + '\n')
print('ok', mix.shape, names)

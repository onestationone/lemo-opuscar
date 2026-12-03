# One timeline for the film, built from the real voice durations and word times (voice/words.json).
# Writes cues.json (read by the picture and the mix) and timeline.json (subtitles, voice starts).
import json, os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)) + '/..'
lines = json.load(open(H + '/voice/lines.json'))
ids = [l['id'] for l in lines]
dur = {i: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{H}/voice/{i}.mp3'], capture_output=True, text=True).stdout.strip()) for i in ids}
words = json.load(open(H + '/voice/words.json'))
def w(i, pat, nth=0, frac=.5):
    """seconds from the line's start to the nth word matching pat, else a fraction of the line"""
    hits = [a for x, a, b in words[i]['words'] if re.search(pat, x.lower())]
    return hits[nth] if len(hits) > nth else dur[i] * frac

# scene starts (script: 0 4 13 22 32 42 49 57) adjusted so each window holds its voice line
SC = [0, 4.0, 13.4, 22.2, 32.7, 41.7, 48.0, 56.5]
V = {'l01': .4, 'l02': SC[1] + .4, 'l03': SC[2] + .4, 'l04': SC[3] + .4, 'l05': SC[4] + .4, 'l06': SC[5] + .3, 'l07': SC[6] + .8, 'l08': SC[7] + .3}
end = {i: V[i] + dur[i] for i in ids}
DUR = round(end['l08'] + .8, 2)
K = {'DUR': DUR, 'sc': SC, 'V': {i: round(V[i], 3) for i in ids}}
# scene 1
K['title'] = .6
# scene 2: the year, the walk out, the sign, the age
K['y1985'] = round(V['l02'] + w('l02', r'1985|delapan'), 2)
K['walk2'] = round(V['l02'] + w('l02', r'disingkirkan') - .3, 2)
K['sign'] = round(V['l02'] + w('l02', r'apple'), 2)
K['age'] = round(V['l02'] + w('l02', r'umurnya'), 2)
# scene 3: header, title, the two doors
K['t3'] = round(V['l03'] + w('l03', r'mulai'), 2)
K['door1'] = round(V['l03'] + w('l03', r'next'), 2)
K['door2'] = round(V['l03'] + w('l03', r'studio'), 2)
# scene 4: the listening, the toy
K['t4'] = round(V['l04'] + w('l04', r'belajar'), 2)
K['toy'] = round(V['l04'] + w('l04', r'toy'), 2)
K['hasil'] = round(V['l04'] + w('l04', r'hasilnya'), 2)
# scene 5: year tag, the strikes, the four that stay
K['y1997'] = round(V['l05'] + w('l05', r'tahun'), 2)
K['strike0'] = round(V['l05'] + w('l05', r'memangkas'), 2)
K['four'] = round(V['l05'] + w('l05', r'empat|^4'), 2)
# scene 6: the line draws from "bangkit" to "dunia"
K['chart'] = [round(V['l06'] + w('l06', r'bangkit'), 2), round(V['l06'] + w('l06', r'dunia'), 2)]
# scene 7: the silence, the three icons, the door
K['hold7'] = [SC[6] - .05, V['l07'] - .02]
K['t7'] = round(V['l07'] + w('l07', r'dibu'), 2)
K['ic'] = [round(V['l07'] + w('l07', r'mulai'), 2), round(V['l07'] + w('l07', r'belajar'), 2), round(V['l07'] + w('l07', r'fokus'), 2)]
K['irisDoor'] = round(end['l07'] - .5, 2)
K['doorOpen'] = [round(end['l07'] + .15, 2), round(end['l07'] + .95, 2)]
K['pieter'] = round(SC[7] + .25, 2)
K['logo'] = round(SC[7] + .9, 2)
json.dump(K, open(H + '/cues.json', 'w'), indent=1)
subs = []
for k, i in enumerate(ids):
    t0 = V[i] - .05; t1 = max(end[i] + .5, t0 + 1.8, end[i] + .6)
    if k + 1 < len(ids): t1 = min(t1, V[ids[k + 1]] - .05)
    subs.append({'t0': round(t0, 2), 't1': round(t1, 2), 'text': lines[k]['text']})
json.dump({'subs': subs, 'voice': {i: {'t0': round(V[i], 3), 'dur': round(dur[i], 3)} for i in ids}}, open(H + '/timeline.json', 'w'), indent=1, ensure_ascii=False)
print('DUR', DUR); print(json.dumps(K))

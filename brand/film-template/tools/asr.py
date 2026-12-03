# Transcribe each narration line with faster-whisper (Indonesian), with word timestamps; compare with the intended text.
import json, sys, os, re
from faster_whisper import WhisperModel
import soundfile as sf, soxr, numpy as np
H=os.path.dirname(os.path.abspath(__file__))+'/..'
lines=json.load(open(H+'/voice/lines.json'))
m=WhisperModel(os.environ.get('WHISPER_MODEL','small'), device='cpu', compute_type='int8')
out={}
norm=lambda s: re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' '))
for L in lines:
    w,sr=sf.read(f"{H}/voice/{L['id']}.wav"); w=w.mean(1) if w.ndim>1 else w; w=soxr.resample(w,sr,16000).astype(np.float32)
    segs,_=m.transcribe(w, language='id', word_timestamps=True, beam_size=5)
    words=[(w.word.strip(), round(w.start,2), round(w.end,2)) for s in segs for w in s.words]
    heard=' '.join(w[0] for w in words)
    out[L['id']]={'heard':heard,'words':words}
    exp=norm(L.get('say',L['text'])); got=norm(heard)
    print(L['id'], 'OK ' if exp==got else 'DIFF', '|', heard, '' if exp==got else f'| expected: {exp}', flush=True)
json.dump(out,open(H+'/voice/words.json','w'),ensure_ascii=False,indent=1)

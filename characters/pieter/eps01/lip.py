# Mouth-openness envelope (100 Hz) from the voice lines placed on the timeline. Usage: lip.py [voice_dir] [out.json]
import json, os, sys, numpy as np, soundfile as sf, soxr
H=os.path.dirname(os.path.abspath(__file__))
vd=sys.argv[1] if len(sys.argv)>1 else 'voice'; out=sys.argv[2] if len(sys.argv)>2 else 'lip.json'
TL=json.load(open(H+'/timeline.json')); HZ=100; n=int((TL['dur']+1)*HZ); env=np.zeros(n)
for k,(t0,t1) in TL['voice'].items():
    w,sr=sf.read(f'{H}/{vd}/{k}.wav'); w=w.mean(1) if w.ndim>1 else w; w=soxr.resample(w,sr,8000)
    win=int(8000*.03); e=np.sqrt(np.convolve(w**2,np.ones(win)/win,'same'))
    idx=(np.arange(0,len(e),80)); v=e[idx]; s=int(round(t0*HZ)); m=min(len(v),n-s); env[s:s+m]=np.maximum(env[s:s+m],v[:m])
env=env/(np.percentile(env[env>0],95)+1e-9); env=np.clip(env,0,1)
# light smoothing so the mouth does not flutter
k=np.array([.25,.5,.25]); env=np.convolve(env,k,'same')
json.dump({'hz':HZ,'v':[int(round(x*99)) for x in env]},open(f'{H}/{out}','w'))
print('lip',out,len(env),'frames, talking',round(float((env>.08).mean()*100)),'%')

import json,sys
ep,s=sys.argv[1:3]
w=json.load(open(f'brand/voice/{ep}/want.json'))
mp=f'brand/voice/{ep}/manifest.json'
try:m=json.load(open(mp))
except Exception:m={}
m[s]=w[s];json.dump(m,open(mp,'w'),ensure_ascii=False,indent=1)

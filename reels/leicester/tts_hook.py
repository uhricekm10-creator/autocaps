import json, numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
L=[("This team had a zero point zero two percent chance...","This team had a 0.02% chance…",0.12),("and won the league.","and won the league.",0)]
sr=24000; out=[np.zeros(int(sr*0.15))]; t=0.15; lines=[]
for sp,cap,p in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.16,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-240):idx[-1]+480]; d=len(a)/sr
    words=cap.split(); w=[(25 if '%' in x else len(re.sub(r'\W','',x))+2) for x in words]; s=sum(w); c=t; ws=[]
    for x,n in zip(words,w): dd=d*n/s; ws.append([x,round(c,3),round(c+dd,3)]); c+=dd
    lines.append({'t0':round(t,3),'t1':round(t+d,3),'words':ws}); out.append(a); out.append(np.zeros(int(sr*p))); t+=d+p
y=np.concatenate(out); sf.write('audio/hook.wav',y,sr)
open('web/hookwords.js','w').write('const HOOK_LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr, lines)

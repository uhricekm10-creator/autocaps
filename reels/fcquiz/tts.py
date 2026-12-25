import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
exec(open('vo.py').read())
FIX={'FundedCup':'Funded Cup','Leicester':'Lester','Milan':'Mih-lan'}
sr=24000; out=[np.zeros(int(sr*0.15))]; t=0.15; lines={}
for lid,s,p in VO:
    sp=s
    for a,b in FIX.items(): sp=sp.replace(a,b)
    a,_=k.create(sp,voice='am_michael',speed=1.12,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-200):idx[-1]+400]
    lines[lid]={'t0':t,'t1':t+len(a)/sr,'text':s}; out.append(a); t+=len(a)/sr
    out.append(np.zeros(int(sr*p))); t+=p
sf.write('audio/vo.wav',np.concatenate(out),sr); json.dump(lines,open('audio/lines.json','w'),indent=1)
open('web/lines.js','w').write('const LINES='+json.dumps(lines)+';')
print(round(t,2))

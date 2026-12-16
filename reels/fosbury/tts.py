import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
# (spoken text, caption text, pause after)
L=[("He sprints at the bar...","He sprints at the bar…",0.15),
("and turns his back on it.","and turns his back on it.",0.35),
("Mexico City, nineteen sixty-eight.","Mexico City, 1968.",0.1),
("Everyone jumps face-first.","Everyone jumps face-first.",0.3),
("Dick Fosbury goes over backwards.","Dick Fosbury goes over backwards.",0.1),
("Head-first.","Head-first.",0.3),
("The crowd laughs.","The crowd laughs.",0.4),
("But look at his body.","But look at his body.",0.15),
("It arches around the bar, so his center of mass can pass under it.","It arches around the bar, so his center of mass can pass under it.",0.25),
("Less lifting. More height.","Less lifting. More height.",0.4),
("Third attempt.","Third attempt:",0.15),
("Two point two four meters.","2.24 meters.",0.1),
("Gold. Olympic record.","Gold. Olympic record.",0.4),
("Four years later, twenty-eight of forty Olympic jumpers copied him.","Four years later, 28 of 40 Olympic jumpers copied him.",0.4),
("Sometimes looking stupid...","Sometimes looking stupid…",0.1),
("just means you're early.","just means you're early.",0.6)]
sr=24000; out=[]; t=0.25; lines=[]; out.append(np.zeros(int(sr*0.25)))
for sp,cap,p in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.08,lang='en-us')
    # trim silence
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-240):idx[-1]+480]
    d=len(a)/sr
    words=cap.split(); w=[len(re.sub(r'\W','',x))+2 for x in words]; s=sum(w); c=t; ws=[]
    for x,n in zip(words,w):
        dd=d*n/s; ws.append([x,round(c,3),round(c+dd,3)]); c+=dd
    lines.append({'t0':round(t,3),'t1':round(t+d,3),'words':ws})
    out.append(a); out.append(np.zeros(int(sr*p))); t+=d+p
y=np.concatenate(out); sf.write('audio/vo.wav',y,sr)
json.dump(lines,open('audio/lines.json','w'),indent=0)
open('web/words.js','w').write('const LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr); [print(i,l['t0'],l['t1'],' '.join(x[0] for x in l['words'])) for i,l in enumerate(lines)]

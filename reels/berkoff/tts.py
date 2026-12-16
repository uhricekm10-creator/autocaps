import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
# (spoken text, caption text, pause after)
L=[("He dives in...","He dives in…",0.15),
("and doesn't come up.","and doesn't come up.",0.45),
("Nineteen eighty-eight.","1988.",0.1),
("Backstroke.","Backstroke.",0.1),
("Everyone surfaces right away.","Everyone surfaces right away.",0.35),
("David Berkoff stays under.","David Berkoff stays under.",0.15),
("Ten meters.","10 meters.",0.12),
("Twenty.","20.",0.12),
("Thirty-five.","35.",0.35),
("Kicking like a dolphin...","Kicking like a dolphin…",0.1),
("on his back.","on his back.",0.4),
("Up top, swimmers fight their own waves.","Up top, swimmers fight their own waves.",0.15),
("Down here, there are none.","Down here, there are none.",0.4),
("First man ever under fifty-five seconds.","First man ever under 55 seconds.",0.15),
("World record.","World record.",0.45),
("So the rules changed:","So the rules changed:",0.1),
("come up within ten meters.","come up within 10 meters.",0.45),
("His trick was...","His trick was…",0.15),
("too good to allow.","too good to allow.",0.6)]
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

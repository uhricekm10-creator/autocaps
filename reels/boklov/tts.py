import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
# (spoken text, caption text, pause after)
L=[("Nineteen eighty-five. Sweden.","1985. Sweden.",0.15),
("A ski jumper tries something weird.","A ski jumper tries something weird.",0.35),
("His skis open into a V.","His skis open into a V.",0.35),
("Everyone else keeps them parallel.","Everyone else keeps them parallel.",0.4),
("The judges hate it.","The judges hate it.",0.12),
("They cut his style points.","They cut his style points.",0.4),
("But Jan Boklov flies farther.","But Jan Boklöv flies farther.",0.4),
("The V catches air like a wing.","The V catches air like a wing.",0.15),
("More lift.","More lift.",0.1),
("Longer jumps.","Longer jumps.",0.4),
("He refuses to change.","He refuses to change.",0.4),
("Nineteen eighty-nine: he wins the whole World Cup.","1989: he wins the whole World Cup.",0.45),
("Nineteen ninety-two Olympics?","1992 Olympics?",0.12),
("Almost everyone flies the V.","Almost everyone flies the V.",0.4),
("Today, nobody jumps any other way.","Today, nobody jumps any other way.",0.45),
("They punished him...","They punished him…",0.15),
("for being right.","for being right.",0.6)]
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

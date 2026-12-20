import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
L=[("Meet Rene Higuita.","Meet René Higuita.",0.15),
("Colombia's goalkeeper... who played like a striker.","Colombia's goalkeeper… who played like a striker.",0.35),
("World Cup, nineteen ninety.","World Cup, 1990.",0.15),
("He dribbles way out of his box...","He dribbles way out of his box…",0.1),
("and Roger Milla steals the ball.","and Roger Milla steals the ball.",0.15),
("Empty net. Colombia go out.","Empty net. Colombia go out.",0.4),
("Any other keeper would never leave his line again.","Any other keeper would never leave his line again.",0.2),
("Not Higuita.","Not Higuita.",0.45),
("Wembley, nineteen ninety-five. England versus Colombia.","Wembley, 1995. England vs Colombia.",0.3),
("Jamie Redknapp tries to lob him from thirty yards.","Jamie Redknapp tries to lob him from 30 yards.",0.25),
("Higuita could just catch it.","Higuita could just catch it.",0.2),
("Instead... he dives forward...","Instead… he dives forward…",0.1),
("and kicks it away with his heels, over his head.","and kicks it away with his heels, over his head.",0.45),
("Wembley can't believe it.","Wembley can't believe it.",0.35),
("The best part?","The best part?",0.2),
("It was already offside. It didn't even count.","It was already offside. It didn't even count.",0.4),
("Nil nil. But the world never forgot...","0–0. But the world never forgot…",0.1),
("the Scorpion Kick.","the Scorpion Kick.",0.8)]
sr=24000; out=[]; t=0.25; lines=[]; out.append(np.zeros(int(sr*0.25)))
for sp,cap,p in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.16,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-240):idx[-1]+480]
    d=len(a)/sr
    words=cap.split(); w=[len(re.sub(r'\W','',x))+2 for x in words]; s=sum(w); c=t; ws=[]
    for x,n in zip(words,w):
        dd=d*n/s; ws.append([x,round(c,3),round(c+dd,3)]); c+=dd
    lines.append({'t0':round(t,3),'t1':round(t+d,3),'words':ws})
    out.append(a); out.append(np.zeros(int(sr*p*0.7))); t+=d+p*0.7
y=np.concatenate(out); sf.write('audio/vo.wav',y,sr)
json.dump(lines,open('audio/lines.json','w'),indent=0)
open('web/words.js','w').write('const LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr); [print(i,l['t0'],l['t1'],' '.join(x[0] for x in l['words'])) for i,l in enumerate(lines)]

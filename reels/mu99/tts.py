import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
L=[("Ninetieth minute of the Champions League final. Byern's ribbons are already on the trophy.","90th minute of the Champions League final. Bayern's ribbons are already on the trophy.",0.3),
("Then came the craziest three minutes in football.","Then came the craziest three minutes in football.",0.35),
("May twenty sixth, nineteen ninety nine. Camp Nou. Manchester United against Byern Munich.","May 26, 1999. Camp Nou. Manchester United vs Bayern Munich.",0.3),
("United are without Roy Keane and Paul Scholes. Both suspended.","United are without Roy Keane and Paul Scholes. Both suspended.",0.3),
("Sixth minute. Mario Basler. Free kick. One nil Byern.","6th minute. Mario Basler. Free kick. 1–0 Bayern.",0.3),
("Then Byern hit the post... and the bar.","Then Bayern hit the post… and the bar.",0.35),
("Ninety minutes. Still one nil. Three minutes of added time.","90 minutes. Still 1–0. Three minutes of added time.",0.3),
("The UEFA president leaves his seat to hand the trophy to Byern.","The UEFA president leaves his seat to hand the trophy to Bayern.",0.3),
("Corner. Even goalkeeper Peter Shmyke-ul goes up.","Corner. Even goalkeeper Peter Schmeichel goes up.",0.25),
("Giggs mishits it. Teddy Sheringham. One one!","Giggs mishits it. Teddy Sheringham. 1–1!",0.35),
("Moments later, another corner.","Moments later, another corner.",0.2),
("Sheringham flicks it on. Sole-shar! Two one!","Sheringham flicks it on. Solskjær! 2–1!",0.4),
("Both goals came from substitutes.","Both goals came from substitutes.",0.3),
("Byern's players collapse on the grass.","Bayern's players collapse on the grass.",0.35),
("It would have been Sir Matt Busby's ninetieth birthday.","It would have been Sir Matt Busby's 90th birthday.",0.35),
("United win the treble. Ferguson: Football. Bloody hell.","United win the treble. Ferguson: Football. Bloody hell.",0.8)]
sr=24000; out=[]; t=0.25; lines=[]; out.append(np.zeros(int(sr*0.25)))
for sp,cap,p in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.16,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-240):idx[-1]+480]
    d=len(a)/sr
    words=cap.split(); w=[(len(re.sub(r'\W','',x))*2+4 if re.search(r'[0-9]',x) else len(re.sub(r'\W','',x))+2) for x in words]; s=sum(w); c=t; ws=[]
    for x,n in zip(words,w):
        dd=d*n/s; ws.append([x,round(c,3),round(c+dd,3)]); c+=dd
    lines.append({'t0':round(t,3),'t1':round(t+d,3),'words':ws})
    out.append(a); out.append(np.zeros(int(sr*p*0.7))); t+=d+p*0.7
y=np.concatenate(out); sf.write('audio/vo.wav',y,sr)
json.dump(lines,open('audio/lines.json','w'),indent=0)
open('web/words.js','w').write('const LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr); [print(i,l['t0'],l['t1'],' '.join(x[0] for x in l['words'])) for i,l in enumerate(lines)]

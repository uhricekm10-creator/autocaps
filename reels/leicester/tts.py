import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
L=[("In twenty fifteen, the bookies gave Leicester City odds of five thousand to one to win the Premier League.","In 2015, the bookies gave Leicester City odds of 5000-1 to win the Premier League.",0.35),
("A year earlier, they had almost been relegated.","A year earlier, they had almost been relegated.",0.35),
("The new manager? Claudio Ranieri.","The new manager? Claudio Ranieri.",0.15),
("He promised his players pizza... if they kept a clean sheet.","He promised his players pizza… if they kept a clean sheet.",0.35),
("Up front: Jamie Vardy. A few years earlier, he was working in a factory and playing non-league football.","Up front: Jamie Vardy. A few years earlier, he was working in a factory and playing non-league football.",0.3),
("On the wing: Riyad Mahrez, signed for around four hundred thousand pounds.","On the wing: Riyad Mahrez, signed for around £400,000.",0.3),
("In midfield, N'Golo Kante seemed to be everywhere.","In midfield, N'Golo Kanté seemed to be everywhere.",0.3),
("Kasper Schmeichel in goal. Captain Wes Morgan at the back.","Kasper Schmeichel in goal. Captain Wes Morgan at the back.",0.35),
("Vardy scored in eleven games in a row. A Premier League record.","Vardy scored in 11 games in a row. A Premier League record.",0.35),
("By Christmas, Leicester were top.","By Christmas, Leicester were top.",0.4),
("May the second, twenty sixteen. The players watch Chelsea against Tottenham at Vardy's house.","May 2, 2016. The players watch Chelsea vs Tottenham at Vardy's house.",0.3),
("Spurs have to win. Chelsea equalise... two two.","Spurs have to win. Chelsea equalise… 2–2.",0.25),
("Leicester are champions!","Leicester are champions!",0.45),
("Five thousand to one.","5000-1.",0.8)]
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

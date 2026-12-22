import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
L=[("This corner is one of the smartest goals in Champions League history.","This corner is one of the smartest goals in Champions League history.",0.3),
("But how did Liverpool get here?","But how did Liverpool get here?",0.35),
("May twenty nineteen. Champions League semi-final. Barcelona against Liverpool.","May 2019. Champions League semi-final. Barcelona vs Liverpool.",0.3),
("Luis Suarez scores against his old club.","Luis Suárez scores against his old club.",0.3),
("Then Messi scores twice. The second, a free kick. His six hundredth goal for Barcelona.","Then Messi scores twice. The second? A free kick. His 600th goal for Barcelona.",0.3),
("Three nil. Liverpool need four goals at Anfield.","3–0. Liverpool need four goals at Anfield.",0.35),
("And it gets worse. Mo Salah and Roberto Firmino are injured.","And it gets worse. Mo Salah and Roberto Firmino are injured.",0.25),
("Salah watches from the stands in a shirt that says: Never give up.","Salah watches from the stands in a shirt that says: Never Give Up.",0.4),
("Seventh minute. Divock Origi. One nil.","7th minute. Divock Origi. 1–0.",0.3),
("At half time, Andy Robertson is injured. Georginio Wijnaldum comes on.","At half-time, Andy Robertson is injured. Georginio Wijnaldum comes on.",0.25),
("He scores twice in two minutes. Three three on aggregate.","He scores twice in two minutes. 3–3 on aggregate.",0.35),
("Seventy ninth minute. Corner for Liverpool. A ball boy gets the ball back fast.","79th minute. Corner for Liverpool. A ball boy gets the ball back fast.",0.2),
("Barcelona are not ready. Trent Alexander-Arnold takes it quickly.","Barcelona aren't ready. Trent Alexander-Arnold takes it quickly.",0.15),
("Origi! Four nil!","Origi! 4–0!",0.45),
("Anfield sings: You'll Never Walk Alone.","Anfield sings: You'll Never Walk Alone.",0.35),
("Weeks later, Liverpool won the Champions League.","Weeks later, Liverpool won the Champions League.",0.8)]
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

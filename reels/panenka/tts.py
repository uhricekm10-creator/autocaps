import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
# (spoken text, caption text, pause after)
L=[("Prague, the nineteen seventies.","Prague, the 1970s.",0.25),
("After training, Antonin Panenka stayed behind...","After training, Panenka stayed behind…",0.1),
("to take penalties against his own keeper.","to take penalties against his own keeper.",0.3),
("The bet: beer and chocolate.","The bet: beer and chocolate.",0.2),
("And Panenka kept losing.","And Panenka kept losing.",0.4),
("So he tried something crazy.","So he tried something crazy.",0.2),
("Wait for the dive... then chip it down the middle.","Wait for the dive… then chip it down the middle.",0.5),
("Nineteen seventy-six. The Euro final.","1976. The Euro final.",0.15),
("Against world champions West Germany.","Against world champions West Germany.",0.3),
("Two all. Penalties.","2–2. Penalties.",0.3),
("Hoeness blasts it over the bar.","Hoeneß blasts it over the bar.",0.35),
("One kick to win it all.","One kick to win it all.",0.35),
("Myer dives...","Maier dives…",0.1),
("and the ball floats into the middle.","and the ball floats into the middle.",0.4),
("Czechoslovakia, champions of Europe!","Czechoslovakia, champions of Europe!",0.45),
("Zidane did it in a World Cup final.","Zidane did it in a World Cup final.",0.15),
("Pirlo did it against England.","Pirlo did it against England.",0.35),
("Today, it carries his name:","Today, it carries his name:",0.15),
("the Panenka.","the Panenka.",0.8)]
sr=24000; out=[]; t=0.25; lines=[]; out.append(np.zeros(int(sr*0.25)))
for sp,cap,p in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.16,lang='en-us')
    # trim silence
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

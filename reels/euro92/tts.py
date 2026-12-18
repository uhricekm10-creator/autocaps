import json, numpy as np, soundfile as sf, re, sys
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
# (spoken text, caption text, pause after)
L=[("Nineteen ninety World Cup.","1990 World Cup.",0.15),
("The most boring one ever.","The most boring one ever.",0.4),
("A defender passes back.","A defender passes back.",0.12),
("The keeper picks it up...","The keeper picks it up…",0.1),
("and just waits.","and just waits.",0.4),
("Fewest goals per game in World Cup history.","Fewest goals per game in World Cup history.",0.5),
("Two years later: Euro ninety-two.","Two years later: Euro '92.",0.25),
("Denmark didn't even qualify.","Denmark didn't even qualify.",0.4),
("Then Yugoslavia gets banned.","Then Yugoslavia gets banned.",0.2),
("Denmark gets the call:","Denmark gets the call:",0.1),
("ten days before kickoff.","10 days before kickoff.",0.4),
("The coach was about to redo his kitchen.","The coach was about to redo his kitchen.",0.45),
("Nobody believes in them.","Nobody believes in them.",0.25),
("So they play the boring way.","So they play the boring way.",0.35),
("Pass it back.","Pass it back.",0.1),
("Keeper grabs it.","Keeper grabs it.",0.1),
("Clock runs.","Clock runs.",0.45),
("They beat France.","They beat France.",0.25),
("They knock out the Dutch on penalties.","They knock out the Dutch on penalties.",0.45),
("Final: Germany, the world champions.","Final: Germany, the world champions.",0.3),
("Denmark wins two-nil!","Denmark wins 2–0!",0.5),
("Weeks later, the rule changes:","Weeks later, the rule changes:",0.15),
("no more picking up back passes.","no more picking up back passes.",0.5),
("The team that wasn't invited...","The team that wasn't invited…",0.2),
("won the last tournament of the old football.","won the last tournament of the old football.",0.7)]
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

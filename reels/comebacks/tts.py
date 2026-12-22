import json, re, difflib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-dur.onnx',D+'voices-v1.0.bin'); TK=k.tokenizer
# name -> IPA (kokoro/misaki symbols). Longest keys first.
NAMES={
'Ousmane Dembélé':'uːsmˈɑːn dɛmbɛlˈeɪ','Dembélé':'dɛmbɛlˈeɪ','Suárez':'swˈɑːɹɛz','Mohamed':'moʊhˈɑːmɛd','Salah':'sˈɑːlə','Firmino':'fɪɹmˈiːnoʊ',
'Jürgen':'jˈɜːɡən','Origi':'oʊɹˈiːɡi','Coutinho':'kuːtʃˈiːnjoʊ','Georginio':'dʒɔːɹdʒˈiːnjoʊ','Wijnaldum':'vˈeɪnɑːldəm','Shaqiri':'ʃɑːtʃˈiːɹi',
'Camp Nou':'kˈæmp nˈaʊ','Ángel Di María':'ˈɑːnhɛl di mɑːɹˈiːə','Luis Enrique':'lwˈiːs ɛnɹˈiːkeɪ','Kurzawa':'kuɹzˈɑːvə','Neymar':'neɪmˈɑːɹ',
'Sergi Roberto':'sˈɛɹdʒi ɹoʊbˈɛɹtoʊ','La Remontada':'lˈɑː ɹˌɛmɔntˈɑːdə','Juventus':'juːvˈɛntəs','Olympiacos':'oʊlˌɪmpiɑːkˈɔs',
'Pirlo':'pˈɪɹloʊ','Kaká':'kɑːkˈɑː','Hernán':'ɛɹnˈɑːn','Benítez':'bɛnˈiːtɛz','Dietmar':'dˈiːtmɑːɹ','Hamann':'hˈɑːmən','Riise':'ɹˈiːsə',
'Vladimír':'vlˈɑːdɪmiːɹ','Šmicer':'ʃmˈiːtsɚ','Xabi':'ʃˈɑːbi','Jerzy':'jˈɛʒi','Dudek':'dˈuːdɛk','Carragher':'kˈæɹəɡɚ','Grobbelaar':'ɡɹˈoʊbəlɑːɹ',
'Serginho':'sɛɹʒˈiːnjoʊ','Bayern':'bˈaɪɚn','Basler':'bˈɑːzlɚ','Mehmet':'mˈɛmɛt','Scholl':'ʃˈɔl','Jancker':'jˈæŋkɚ','Solskjær':'sˈoʊlʃɛɹ',
'Schmeichel':'ʃmˈaɪkəl','Paris Saint-Germain':'pˈæɹɪs sˈæn ʒɛɹmˈæn','Deportivo':'dˌeɪpɔɹtˈiːvoʊ','UEFA':'juːˈeɪfə','Alisson':'ɐlˈiːsən'}
KEYS=sorted(NAMES,key=len,reverse=True); RX=re.compile('|'.join(re.escape(x) for x in KEYS))
def phon(text):  # returns list of (word, phonemes)
    out=[]; pos=0
    for m in RX.finditer(text):
        if m.start()>pos: out.append(('T',text[pos:m.start()]))
        out.append(('N',m.group())); pos=m.end()
    if pos<len(text): out.append(('T',text[pos:]))
    ph=[]
    for ty,x in out:
        if ty=='N': ph.append(NAMES[x]); continue
        if x.startswith("'s") and ph: ph[-1]+='z'; x=x[2:]
        p=TK.phonemize(x,'en-us').strip() if x.strip() else ''
        if p: ph.append(p)
    return ' '.join(ph)
L=[
('h0',"They were losing. Not by a little. By everything.","They were losing. Not by a little. By everything.",0.5),
('h1',"Three nil down at half time. Four nil down after the first leg. One nil down in the ninetieth minute, with the ribbons already on the trophy.","3–0 down at half-time. 4–0 down after the first leg. 1–0 down in the 90th minute, with the ribbons already on the trophy.",0.5),
('h2',"And somehow, they all came back. These are the four greatest comebacks in football history.","And somehow, they all came back. These are the four greatest comebacks in football history.",3.0),
# 4
('a0',"Number four. Liverpool against Barcelona. May twenty nineteen.","Number four. Liverpool vs Barcelona. May 2019.",0.6),
('a0b',"A year earlier, Barcelona had thrown away a three goal lead against Roma. They promised: never again.","A year earlier, Barcelona had thrown away a three-goal lead against Roma. They promised: never again.",0.6),
('a1',"One week earlier, at Camp Nou, Barcelona beat Liverpool three nil.","One week earlier, at Camp Nou, Barcelona beat Liverpool 3–0.",0.3),
('a2',"Luis Suárez scored against his old club.","Luis Suárez scored against his old club.",0.3),
('a3',"Lionel Messi scored twice. The second, a free kick into the top corner. His six hundredth goal for Barcelona.","Lionel Messi scored twice. The second, a free kick into the top corner. His 600th goal for Barcelona.",0.6),
('a3b',"In the last minute, Ousmane Dembélé missed a chance to make it four. Nobody thought it mattered.","In the last minute, Ousmane Dembélé missed a chance to make it four. Nobody thought it mattered.",0.6),
('a4',"And it got worse. For the second leg, Liverpool lost Mohamed Salah to a head injury, and Roberto Firmino to a groin injury.","And it got worse. For the second leg, Liverpool lost Mohamed Salah to a head injury, and Roberto Firmino to a groin injury.",0.3),
('a5',"Salah watched from the stands, in a T-shirt that said: Never give up.","Salah watched from the stands, in a T-shirt that said: Never Give Up.",0.7),
('a5b',"Jürgen Klopp told his players: if we fail, let's fail in the most beautiful way.","Jürgen Klopp told his players: if we fail, let's fail in the most beautiful way.",0.7),
('a6',"Seventh minute. Jordan Henderson's shot is saved, and Divock Origi taps in the rebound. One nil.","7th minute. Jordan Henderson's shot is saved, and Divock Origi taps in the rebound. 1–0.",1.4),
('a6b',"Then Alisson kept them alive, with saves from Messi and Coutinho.","Then Alisson kept them alive, with saves from Messi and Coutinho.",0.6),
('a7',"At half time, Andy Robertson can't continue. Georginio Wijnaldum comes on.","At half-time, Andy Robertson can't continue. Georginio Wijnaldum comes on.",0.3),
('a8',"Fifty fourth minute. Trent Alexander-Arnold crosses, and Wijnaldum smashes it in.","54th minute. Trent Alexander-Arnold crosses, and Wijnaldum smashes it in.",1.2),
('a9',"Two minutes later, a cross from Shaqiri, and Wijnaldum heads it home. Three nil. Three three on aggregate.","Two minutes later, a cross from Shaqiri, and Wijnaldum heads it home. 3–0. 3–3 on aggregate.",1.4),
('a10',"Seventy ninth minute. A corner. Trent walks away, then turns back, and takes it instantly.","79th minute. A corner. Trent walks away, then turns back, and takes it instantly.",0.3),
('a11',"Barcelona aren't ready. Origi is. Four nil!","Barcelona aren't ready. Origi is. 4–0!",1.5),
('a11b',"Trent was twenty years old. Klopp called his players: mentality giants.","Trent was 20 years old. Klopp called his players: mentality giants.",0.6),
('a12',"Anfield sings You'll Never Walk Alone. And three weeks later, Liverpool win the Champions League.","Anfield sings You'll Never Walk Alone. And three weeks later, Liverpool win the Champions League.",3.0),
# 3
('b0',"Number three. Barcelona against Paris Saint-Germain. March twenty seventeen.","Number three. Barcelona vs Paris Saint-Germain. March 2017.",0.6),
('b1',"In Paris, P S G crushed Barcelona four nil.","In Paris, PSG crushed Barcelona 4–0.",0.3),
('b1b',"Ángel Di María scored twice. It looked like the end of an era.","Ángel Di María scored twice. It looked like the end of an era.",0.4),
('b2',"No team in Champions League history had ever come back from four goals down.","No team in Champions League history had ever come back from four goals down.",0.6),
('b2b',"But Luis Enrique said: if they can score four against us, we can score six.","But Luis Enrique said: if they can score four against us, we can score six.",0.7),
('b3',"Third minute at Camp Nou. Suárez heads it in.","3rd minute at Camp Nou. Suárez heads it in.",1.1),
('b4',"Just before half time, Kurzawa turns the ball into his own net.","Just before half-time, Kurzawa turns the ball into his own net.",1.1),
('b5',"Early in the second half, Neymar is brought down. Messi scores the penalty. Three nil.","Early in the second half, Neymar is brought down. Messi scores the penalty. 3–0.",1.4),
('b6',"Then, sixty second minute. Edinson Cavani. Three one.","Then, 62nd minute. Edinson Cavani. 3–1.",1.1),
('b7',"Away goals counted double. Barcelona now need three more goals, with less than half an hour left.","Away goals counted double. Barcelona now need three more goals, with less than half an hour left.",0.6),
('b8',"For twenty five minutes, nothing.","For 25 minutes, nothing.",0.5),
('b9',"Then, eighty eighth minute. Neymar curls a free kick into the top corner. Four one.","Then, 88th minute. Neymar curls a free kick into the top corner. 4–1.",1.2),
('b10',"Ninety first minute. Suárez goes down in the box. Penalty. Neymar. Five one.","91st minute. Suárez goes down in the box. Penalty. Neymar. 5–1.",1.3),
('b11',"Ninety fifth minute. The last attack. Neymar chips it into the box. Sergi Roberto stretches out his leg.","95th minute. The last attack. Neymar chips it into the box. Sergi Roberto stretches out his leg…",0.2),
('b12',"Six one! Six five on aggregate. Spain called it: La Remontada.","6–1! 6–5 on aggregate. Spain called it: La Remontada.",1.6),
('b12b',"The roar after the goal was picked up by a seismograph near the stadium, as a micro earthquake.","The roar after the goal was picked up by a seismograph near the stadium, as a micro-earthquake.",0.4),
('b12c',"Neymar scored twice and set up the winner, all in the last seven minutes.","Neymar scored twice and set up the winner, all in the last seven minutes.",0.4),
('b12d',"The twist? In the next round, Juventus knocked Barcelona out, three nil.","The twist? In the next round, Juventus knocked Barcelona out, 3–0.",3.0),
# 2
('c0',"Number two. A C Milan against Liverpool. The Champions League final. Istanbul, two thousand five.","Number two. AC Milan vs Liverpool. The Champions League final. Istanbul, 2005.",0.6),
('c0b',"Liverpool had finished fifth in the Premier League. They only got out of their group thanks to a late Gerrard thunderbolt against Olympiacos.","Liverpool had finished fifth in the Premier League. They only got out of their group thanks to a late Gerrard thunderbolt against Olympiacos.",0.4),
('c1',"Milan had Maldini, Pirlo, Kaká, and Shevchenko.","Milan had Maldini, Pirlo, Kaká and Shevchenko.",0.4),
('c2',"First minute. Pirlo's free kick, and Paolo Maldini volleys it in. Still the fastest goal in a Champions League final.","1st minute. Pirlo's free kick, and Paolo Maldini volleys it in. Still the fastest goal in a Champions League final.",1.2),
('c3',"Before half time, Hernán Crespo scores twice. Three nil Milan.","Before half-time, Hernán Crespo scores twice. 3–0 Milan.",1.4),
('c4',"Liverpool looked finished. But in the stands, their fans sang You'll Never Walk Alone.","Liverpool looked finished. But in the stands, their fans sang You'll Never Walk Alone.",0.4),
('c5',"Rafa Benítez took off Steve Finnan, brought on Dietmar Hamann, and changed the system.","Rafa Benítez took off Steve Finnan, brought on Dietmar Hamann, and changed the system.",0.6),
('c6',"Fifty fourth minute. John Arne Riise crosses, and Steven Gerrard heads it in. Three one.","54th minute. John Arne Riise crosses, and Steven Gerrard heads it in. 3–1.",1.1),
('c7',"He waves his arms at the fans. Come on!","He waves his arms at the fans. Come on!",0.4),
('c8',"Two minutes later, Vladimír Šmicer shoots from distance. Three two.","Two minutes later, Vladimír Šmicer shoots from distance. 3–2.",1.2),
('c9',"Sixtieth minute. Gerrard is fouled in the box. Xabi Alonso's penalty is saved by Dida, but Alonso smashes in the rebound.","60th minute. Gerrard is fouled in the box. Xabi Alonso's penalty is saved by Dida, but Alonso smashes in the rebound.",0.3),
('c10',"Three three. Six minutes. Three goals.","3–3. Six minutes. Three goals.",1.5),
('c11',"Extra time. Liverpool are exhausted. Jamie Carragher is cramping.","Extra time. Liverpool are exhausted. Jamie Carragher is cramping.",0.3),
('c12',"Hundred and seventeenth minute. Shevchenko heads at goal from close range. Jerzy Dudek saves. The rebound. Dudek saves again.","117th minute. Shevchenko heads at goal from close range. Jerzy Dudek saves. The rebound… Dudek saves again.",1.4),
('c13',"Penalties. Dudek dances on his line, just like Bruce Grobbelaar in Liverpool's nineteen eighty four final. Serginho misses. Pirlo is saved.","Penalties. Dudek dances on his line, just like Bruce Grobbelaar in Liverpool's 1984 final. Serginho misses. Pirlo is saved.",0.4),
('c14',"And then, Shevchenko. Saved!","And then, Shevchenko… Saved!",1.3),
('c15',"Liverpool win their fifth European Cup, and keep the trophy for good.","Liverpool win their fifth European Cup, and keep the trophy for good.",3.0),
# 1
('d0',"And number one. Manchester United against Bayern Munich. The Champions League final. Barcelona, nineteen ninety nine.","And number one. Manchester United vs Bayern Munich. The Champions League final. Barcelona, 1999.",0.6),
('d1',"United had already won the league and the F A Cup. One more win, and they'd have the treble.","United had already won the league and the FA Cup. One more win, and they'd have the treble.",0.3),
('d2',"But captain Roy Keane and Paul Scholes were both suspended.","But captain Roy Keane and Paul Scholes were both suspended.",0.6),
('d2b',"Both were booked in the semi final in Turin, where United came back from two nil down to beat Juventus three two.","Both were booked in the semi-final in Turin, where United came back from 2–0 down to beat Juventus 3–2.",0.6),
('d3',"Sixth minute. Mario Basler's free kick curls around the wall. One nil Bayern.","6th minute. Mario Basler's free kick curls around the wall. 1–0 Bayern.",1.3),
('d4',"Bayern should have killed it. Mehmet Scholl chips it onto the post. Carsten Jancker's overhead kick hits the bar.","Bayern should have killed it. Mehmet Scholl chips it onto the post. Carsten Jancker's overhead kick hits the bar.",1.4),
('d5',"Ninety minutes. Still one nil. Three minutes of added time.","90 minutes. Still 1–0. Three minutes of added time.",0.3),
('d5b',"Ferguson had already thrown on two substitutes: Teddy Sheringham and Ole Gunnar Solskjær.","Ferguson had already thrown on two substitutes: Teddy Sheringham and Ole Gunnar Solskjær.",0.4),
('d6',"The UEFA president leaves his seat and heads down to the pitch. Bayern's ribbons are already on the trophy.","The UEFA president leaves his seat and heads down to the pitch. Bayern's ribbons are already on the trophy.",0.6),
('d7',"Corner. Even goalkeeper Peter Schmeichel goes up.","Corner. Even goalkeeper Peter Schmeichel goes up.",0.3),
('d8',"Ryan Giggs mishits his shot, and Teddy Sheringham turns it in. One one!","Ryan Giggs mishits his shot, and Teddy Sheringham turns it in. 1–1!",1.4),
('d9',"Seconds later, another corner. David Beckham crosses, Sheringham flicks it on, and Solskjær pokes it into the roof of the net.","Seconds later, another corner. David Beckham crosses, Sheringham flicks it on, and Solskjær pokes it into the roof of the net.",0.15),
('d10',"Two one!","2–1!",1.7),
('d11',"When the president reached the pitch, he said: the winners are crying, and the losers are dancing.","When the president reached the pitch, he said: the winners are crying, and the losers are dancing.",0.4),
('d12',"It would have been Sir Matt Busby's ninetieth birthday. United won the treble.","It would have been Sir Matt Busby's 90th birthday. United won the treble.",0.4),
('d13',"Alex Ferguson summed it up. Football. Bloody hell.","Alex Ferguson summed it up: Football. Bloody hell.",3.0),
# outro
('o0',"Four games. Four miracles.","Four games. Four miracles.",0.4),
('o0b',"Honourable mentions: Deportivo's four nil against Milan in two thousand four, and Roma's three nil against Barcelona in twenty eighteen.","Honourable mentions: Deportivo's 4–0 against Milan in 2004, and Roma's 3–0 against Barcelona in 2018.",0.5),
('o1',"Which comeback is the greatest? Tell us in the comments, and subscribe, so you never miss the next one.","Which comeback is the greatest? Tell us in the comments, and subscribe so you never miss the next one.",1.0)]
sr=24000; out=[]; t=0.4; lines={}; out.append(np.zeros(int(sr*0.4))); FR=600
vs=k.voices['am_michael']
def nw(x): return re.sub(r'[^a-z0-9]','',x.lower().replace('–','').replace('ü','u'))
for lid,sp,cap,p in L:
    ph=phon(sp); chars=[c for c in ph if c in TK.vocab]; toks=[TK.vocab[c] for c in chars]
    a,dur=k.sess.run(None,{'tokens':[[0,*toks,0]],'style':vs[len(toks)],'speed':np.array([1.12],dtype=np.float32)}); dur=dur.ravel()
    a=a.ravel(); cum=np.concatenate([[0],np.cumsum(dur)])*FR  # sample start of token i (0 = pad)
    STRIP='ˈˌː .,!?:;—…"()'
    P=[(c,cum[i+1],cum[i+2]) for i,c in enumerate(chars) if c not in STRIP]
    sw=[w for w in re.split(r'\s+',sp) if re.search(r'\w',w)]
    S=[]; own=[]
    for wi,w in enumerate(sw):
        q=phon(w); q=[c for c in q if c in TK.vocab and c not in STRIP]; S+=q; own+=[wi]*len(q)
    sm=difflib.SequenceMatcher(None,S,[c for c,_,_ in P],autojunk=False); rng=[[None,None] for _ in sw]
    for a0,b0,n in sm.get_matching_blocks():
        for o in range(n):
            w=own[a0+o]; _,x0,x1=P[b0+o]
            rng[w][0]=x0 if rng[w][0] is None else min(rng[w][0],x0); rng[w][1]=x1 if rng[w][1] is None else max(rng[w][1],x1)
    for wi in range(len(sw)):  # fill gaps
        if rng[wi][0] is None:
            prv=next((rng[q][1] for q in range(wi-1,-1,-1) if rng[q][1] is not None),cum[1]); nxt=next((rng[q][0] for q in range(wi+1,len(sw)) if rng[q][0] is not None),cum[-2]); rng[wi]=[prv,max(prv,nxt)]
    swt=[(sw[i],rng[i][0],rng[i][1]) for i in range(len(sw))]
    idx=np.where(np.abs(a)>0.01)[0]; st=max(0,idx[0]-240); en=idx[-1]+480; a=a[st:en]; d=len(a)/sr
    swt=[(w,t+(s0-st)/sr,t+(s1-st)/sr) for w,s0,s1 in swt]
    # align caption words to spoken words
    cw=cap.split(); A=[nw(x) for x in cw]; B=[nw(x[0]) for x in swt]
    sm=difflib.SequenceMatcher(None,A,B,autojunk=False); ws=[None]*len(cw)
    for tag,i1,i2,j1,j2 in sm.get_opcodes():
        if tag=='equal':
            for o in range(i2-i1): ws[i1+o]=[cw[i1+o],swt[j1+o][1],swt[j1+o][2]]
        else:
            if j2>j1: T0,T1=swt[j1][1],swt[j2-1][2]
            else: T0=swt[j1-1][2] if j1>0 else t; T1=swt[j1][1] if j1<len(swt) else T0
            for o in range(i2-i1): ws[i1+o]=[cw[i1+o],T0+(T1-T0)*o/(i2-i1),T0+(T1-T0)*(o+1)/(i2-i1)]
    ws=[[w,round(x,3),round(y,3)] for w,x,y in ws]
    lines[lid]={'t0':round(t,3),'t1':round(t+d,3),'words':ws}
    out.append(a); out.append(np.zeros(int(sr*p))); t+=d+p
y=np.concatenate(out); sf.write('audio/vo.wav',y,sr)
json.dump(lines,open('audio/lines.json','w'),indent=0)
open('web/words.js','w').write('const LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr)

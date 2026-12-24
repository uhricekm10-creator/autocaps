import json, re, difflib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-dur.onnx',D+'voices-v1.0.bin'); TK=k.tokenizer
# name -> IPA (kokoro/misaki symbols). Longest keys first.
NAMES={
'Emiliano':'ɛmiljˈɑːnoʊ','Martínez':'mɑːɹtˈiːnɛz','Kolo Muani':'kˈoʊloʊ muˈɑːni','Mbappé':'ɛmbɑːpˈeɪ','Kylian':'kˈiːliən','Lloris':'lˈɔːɹɪs',
'Julián Álvarez':'huːljˈɑːn ˈælvəɹɛz','Álvarez':'ˈælvəɹɛz','Mac Allister':'mək ˈælɪstɚ','Otamendi':'oʊtəmˈɛndi','Nicolás':'nɪkoʊlˈɑːs','Randal':'ɹˈændəl',
'Thuram':'tuːɹˈæm','Koundé':'kuːndˈeɪ','Montiel':'mɔntjˈɛl','Gonzalo':'ɡənzˈɑːloʊ','Lautaro':'laʊtˈɑːɹoʊ','Coman':'koʊmˈɑːn','Dybala':'dɪbˈɑːlə',
'Tchouaméni':'tʃuːɑːmˈeɪni','Aurélien':'ɔːɹˈeɪljɛn','Paredes':'pəɹˈeɪdɛs','Leandro':'liˈændɹoʊ','Deschamps':'deɪʃˈɑːn','Didier':'dˈiːdjeɪ','Giroud':'ʒiːɹˈuː',
'Lusail':'luːsˈaɪl','Di María':'di mɑːɹˈiːə','Qatar':'kˈʌtɑːɹ','Marcus':'mˈɑːɹkəs','Kingsley':'kˈɪŋzli','Scaloni':'skəlˈoʊni',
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
('h0',"The hundred and twenty-third minute of a World Cup final. Three three. Randal Kolo Muani is clean through.","The 123rd minute of a World Cup final. 3–3. Randal Kolo Muani is clean through.",0.3),
('h1',"One touch from making France world champions again.","One touch from making France world champions again.",0.25),
('h2',"Emiliano Martínez spreads himself… and saves.","Emiliano Martínez spreads himself… and saves.",0.7),
('h3',"This is the story of the greatest World Cup final ever played.","This is the story of the greatest World Cup final ever played.",1.6),
('c0',"Qatar, twenty twenty-two. Lionel Messi is thirty-five years old. Five World Cups, and no trophy. This is his last chance.","Qatar, 2022. Lionel Messi is 35 years old. Five World Cups, and no trophy. This is his last chance.",0.4),
('c0b',"Eight years earlier, he had been one game away. The twenty fourteen final against Germany. Lost one nil, in extra time.","Eight years earlier, he had been one game away. The 2014 final against Germany. Lost 1–0, in extra time.",0.4),
('c0c',"And at the last World Cup, France knocked Argentina out, four three. A nineteen-year-old Kylian Mbappé scored twice.","And at the last World Cup, France knocked Argentina out, 4–3. A 19-year-old Kylian Mbappé scored twice.",0.4),
('c1',"And in the very first game, Argentina lose. To Saudi Arabia. Two one.","And in the very first game, Argentina lose. To Saudi Arabia. 2–1.",0.4),
('c2',"But they never lose again. Mexico. Poland. Australia. The Netherlands, where Martínez saves two penalties in the shootout. And Croatia, three nil.","But they never lose again. Mexico. Poland. Australia. The Netherlands, where Martínez saves two penalties in the shootout. And Croatia, 3–0.",0.4),
('c3',"In the final: the holders, France. And Messi's teammate at Paris Saint-Germain, Kylian Mbappé.","In the final: the holders, France. And Messi's teammate at Paris Saint-Germain, Kylian Mbappé.",0.4),
('c4',"December the eighteenth. Lusail Stadium. Eighty-eight thousand, nine hundred and sixty-six people.","December 18th. Lusail Stadium. 88,966 people.",0.6),
('f0',"Twenty-third minute. Ángel Di María skips past Ousmane Dembélé, and goes down. Penalty.","23rd minute. Ángel Di María skips past Ousmane Dembélé, and goes down. Penalty.",0.3),
('f1',"Messi. Hugo Lloris goes the wrong way. One nil.","Messi. Hugo Lloris goes the wrong way. 1–0.",0.6),
('f2',"Thirty-sixth minute. One of the greatest team goals ever scored in a final.","36th minute. One of the greatest team goals ever scored in a final.",0.3),
('f3',"Messi flicks it first time to Julián Álvarez. Álvarez finds Alexis Mac Allister. Mac Allister squares it, and Di María finishes. Two nil.","Messi flicks it first time to Julián Álvarez. Álvarez finds Alexis Mac Allister. Mac Allister squares it, and Di María finishes. 2–0.",0.6),
('f4',"France haven't had a single shot. Didier Deschamps takes off Olivier Giroud and Ousmane Dembélé, before half time.","France haven't had a single shot. Didier Deschamps takes off Olivier Giroud and Ousmane Dembélé, before half-time.",0.4),
('f5',"Seventy-nine minutes gone. Still not one French shot on target. Messi is eleven minutes from the trophy.","79 minutes gone. Still not one French shot on target. Messi is 11 minutes from the trophy.",0.6),
('m0',"Eightieth minute. Nicolás Otamendi pulls down Kolo Muani. Penalty.","80th minute. Nicolás Otamendi pulls down Kolo Muani. Penalty.",0.3),
('m1',"Mbappé. Two one.","Mbappé. 2–1.",0.5),
('m2',"Ninety-seven seconds later, Mbappé plays it to Marcus Thuram, gets it back, and volleys. Two two!","97 seconds later, Mbappé plays it to Marcus Thuram, gets it back, and volleys. 2–2!",0.8),
('m3',"Ninety-seven seconds. That's all it took.","97 seconds. That's all it took.",0.5),
('m4',"In stoppage time, Lloris tips a Messi shot over the bar. Extra time.","In stoppage time, Lloris tips a Messi shot over the bar. Extra time.",0.6),
('e0',"Hundred and eighth minute. Lautaro Martínez shoots. Lloris saves. Messi pokes in the rebound. Jules Koundé clears it, but it's already over the line. Three two!","108th minute. Lautaro Martínez shoots. Lloris saves. Messi pokes in the rebound. Jules Koundé clears it, but it's already over the line. 3–2!",0.6),
('e1',"Messi is ten minutes from the trophy. Again.","Messi is 10 minutes from the trophy. Again.",0.5),
('e2',"Hundred and sixteenth minute. Mbappé shoots, and the ball hits Gonzalo Montiel's arm. Penalty.","116th minute. Mbappé shoots, and the ball hits Gonzalo Montiel's arm. Penalty.",0.3),
('e3',"Mbappé. Three three. The first hat-trick in a World Cup final since Geoff Hurst, in nineteen sixty-six.","Mbappé. 3–3. The first hat-trick in a World Cup final since Geoff Hurst, in 1966.",0.6),
('e4',"And then, the last minute. One long ball over the top, and Kolo Muani is through.","And then, the last minute. One long ball over the top, and Kolo Muani is through.",0.2),
('e5',"Martínez. With his left leg. The save that kept Argentina alive.","Martínez. With his left leg. The save that kept Argentina alive.",0.9),
('p0',"Penalties.","Penalties.",0.4),
('p1',"Mbappé scores. Messi scores.","Mbappé scores. Messi scores.",0.4),
('p2',"Kingsley Coman. Saved by Martínez.","Kingsley Coman. Saved by Martínez.",0.4),
('p3',"Paulo Dybala scores.","Paulo Dybala scores.",0.3),
('p4',"Aurélien Tchouaméni. Wide.","Aurélien Tchouaméni. Wide.",0.4),
('p5',"Leandro Paredes scores. Kolo Muani scores.","Leandro Paredes scores. Kolo Muani scores.",0.5),
('p6',"And the last kick. Gonzalo Montiel. The man who gave away the penalty.","And the last kick: Gonzalo Montiel. The man who gave away the penalty.",0.5),
('p7',"Argentina are world champions!","Argentina are world champions!",1.4),
('p8',"Messi kisses the trophy. Then he lifts it, wearing a bisht, a traditional robe, given to him by the Emir of Qatar.","Messi kisses the trophy. Then he lifts it, wearing a bisht – a traditional robe given to him by the Emir of Qatar.",0.5),
('z0',"Messi finally has it. And he becomes the first player ever to win the Golden Ball twice.","Messi finally has it. And he becomes the first player ever to win the Golden Ball twice.",0.4),
('z1',"Mbappé scored a hat-trick in a World Cup final, won the Golden Boot, and lost.","Mbappé scored a hat-trick in a World Cup final, won the Golden Boot… and lost.",0.4),
('z2',"Martínez won the Golden Glove.","Martínez won the Golden Glove.",0.5),
('z3',"Back home, millions of fans filled the streets of Buenos Aires to welcome the champions.","Back home, millions of fans filled the streets of Buenos Aires to welcome the champions.",0.6),
('o0',"Six goals. Two comebacks. Penalties. Was this the greatest final ever? Tell us in the comments, and subscribe for the next one.","Six goals. Two comebacks. Penalties. Was this the greatest final ever? Tell us in the comments, and subscribe for the next one.",1.5)]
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

import json, re, difflib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-dur.onnx',D+'voices-v1.0.bin'); TK=k.tokenizer
# name -> IPA (kokoro/misaki symbols). Longest keys first.
NAMES={
'Real Madrid':'ɹeɪˈɑːl mədɹˈɪd','Stade de Reims':'stˈɑːd də ɹˈæns','Reims':'ɹˈæns','Fiorentina':'fjɔːɹɛntˈiːnə','Bernabéu':'bɛɹnəbˈeɪuː',
'Francisco Gento':'fɹænsˈɪskoʊ hˈɛntoʊ','Gento':'hˈɛntoʊ','Eintracht Frankfurt':'ˈaɪntɹɑːkt fɹˈæŋkfɚt','Ferenc Puskás':'fˈɛɹɛnts pˈʊʃkɑːʃ','Puskás':'pˈʊʃkɑːʃ',
'Alfredo Di Stéfano':'ælfɹˈeɪdoʊ di stˈɛfənoʊ','Di Stéfano':'di stˈɛfənoʊ','Benfica':'bɛnfˈiːkə','Eusébio':'juːsˈeɪbioʊ','Béla Guttmann':'bˈeɪlə ɡˈʊtmən',
'José Altafini':'hoʊzˈeɪ æltəfˈiːni','Helenio Herrera':'ɛlˈeɪnjoʊ ɛɹˈɛɹə','catenaccio':'kætənˈætʃoʊ','Sandro Mazzola':'sˈændɹoʊ mˈɑːtsoʊlə','San Siro':'sæn sˈɪɹoʊ',
'Partizan':'pˈɑːɹtɪzæn','Celtic':'sˈɛltɪk','Busby':'bˈʌzbi','Pierino Prati':'pjɛɹˈiːnoʊ pɹˈɑːti','Feyenoord':'fˈaɪənoʊɹt','Johan Cruyff':'jˈoʊhɑːn kɹˈaɪf','Cruyff':'kɹˈaɪf',
'Panathinaikos':'pænæθinaɪkˈɔs','Franz Beckenbauer':'fɹˈɑːnts bˈɛkənbaʊɚ','Atlético':'ætlˈɛtɪkoʊ','Georg Schwarzenbeck':'ɡeɪˈɔːɹk ʃvˈɑːɹtsənbɛk','Saint-Étienne':'sˈæn teɪtjˈɛn',
'Borussia Mönchengladbach':'boʊɹˈʊsiə mˈɜːnʃənɡlˌædbɑːk','Borussia':'boʊɹˈʊsiə','Paisley':'pˈeɪzli','Dalglish':'dælɡlˈiːʃ','Club Brugge':'klˈʌb bɹˈuːɡə','Clough':'klˈʌf',
'Malmö':'mˈælmɜː','Spink':'spˈɪŋk','Felix Magath':'fˈeɪlɪks mˈɑːɡɑːt','Michel Platini':'miːʃˈɛl plætiːnˈiː','Roma':'ɹˈoʊmə','Grobbelaar':'ɡɹˈoʊbəlɑːɹ','Heysel':'hˈaɪsəl',
'Steaua':'stˈeɪwə','Helmuth Duckadam':'hˈɛlmʊt dˈʊkədæm','Duckadam':'dˈʊkədæm','Rabah Madjer':'ɹˈɑːbɑː mˈædʒɛɹ','Madjer':'mˈædʒɛɹ','Juary':'ʒuˈɑːɹi',
'PSV Eindhoven':'pˈiː ˈɛs vˈiː ˈaɪntˌhoʊvən','Arrigo Sacchi':'ɑːɹˈiːɡoʊ sˈɑːki','Ruud Gullit':'ɹˈuːd ɡˈʊlɪt','Gullit':'ɡˈʊlɪt','Marco van Basten':'mˈɑːɹkoʊ væn bˈɑːstən',
'Van Basten':'væn bˈɑːstən','Frank Rijkaard':'fɹˈæŋk ɹˈaɪkɑːɹt','Rijkaard':'ɹˈaɪkɑːɹt','Bari':'bˈɑːɹi','Sampdoria':'sæmpdˈɔːɹiə','Ronald Koeman':'ɹˈoʊnɑːlt kˈuːmən',
'Basile Boli':'bæzˈiːl bˈoʊli','Marcel Desailly':'mɑːɹsˈɛl dɛsˈaɪi','Patrick Kluivert':'pˈætɹɪk klˈaɪvɚt','Gianluca Vialli':'dʒɑːnlˈuːkə viˈɑːli',
'Karl-Heinz Riedle':'kˈɑːɹl hˈaɪnts ɹˈiːdlə','Lars Ricken':'lˈɑːɹs ɹˈɪkən','Predrag Mijatović':'pɹˈɛdɹæɡ miˈjɑːtəvɪtʃ','Solskjær':'sˈoʊlʃɛɹ','Ole Gunnar':'ˈoʊlə ɡˈʊnɑːɹ',
'Valencia':'vəlˈɛnsiə','Oliver Kahn':'ˈɑːlɪvɚ kˈɑːn','Bayer Leverkusen':'bˈaɪɚ lˈeɪvɚkuːzən','Roberto Carlos':'ɹoʊbˈɛɹtoʊ kˈɑːɹloʊs','Zinedine Zidane':'zˈɪnədiːn zɪdˈæn',
'Andriy Shevchenko':'ˈɑːndɹi ʃɛvtʃˈɛŋkoʊ','Shevchenko':'ʃɛvtʃˈɛŋkoʊ','José Mourinho':'hoʊzˈeɪ moʊɹˈiːnjoʊ','Mourinho':'moʊɹˈiːnjoʊ','Monaco':'mˈɑːnəkoʊ',
'Paolo Maldini':'pˈaʊloʊ mɑːldˈiːni','Hernán Crespo':'ɛɹnˈɑːn kɹˈɛspoʊ','Steven Gerrard':'stˈiːvən dʒˈɛɹɑːɹd','Vladimír Šmicer':'vlˈɑːdɪmiːɹ ʃmˈiːtsɚ','Xabi Alonso':'ʃˈɑːbi əlˈɑːnsoʊ',
'Jerzy Dudek':'jˈɛʒi dˈuːdɛk','Dudek':'dˈuːdɛk','Jens Lehmann':'jˈɛns lˈeɪmən',"Samuel Eto'o":'sˈæmjuəl ˈɛtoʊ',"Eto'o":'ˈɛtoʊ','Juliano Belletti':'ʒuliˈɑːnoʊ bɛlˈɛti',
'Filippo Inzaghi':'fɪlˈɪpoʊ ɪntsˈɑːɡi','Edwin van der Sar':'ˈɛdwɪn væn dɚ sˈɑːɹ','Nicolas Anelka':'nɪkoʊlˈɑː ənˈɛlkə','Pep Guardiola':'pˈɛp ɡwɑːɹdiˈoʊlə',
'Diego Milito':'diˈeɪɡoʊ mɪlˈiːtoʊ','Pedro':'pˈɛdɹoʊ','David Villa':'dəvˈiːd vˈiːjə','Thomas Müller':'tˈoʊmɑːs mˈjuːlɚ','Didier Drogba':'dˈiːdjeɪ dɹˈɒɡbə','Drogba':'dɹˈɒɡbə',
'Arjen Robben':'ˈɑːɹjən ɹˈɑːbən','Robben':'ɹˈɑːbən','Sergio Ramos':'sˈɛɹhioʊ ɹˈɑːmoʊs','Ramos':'ɹˈɑːmoʊs','Luka Modrić':'lˈuːkə mˈoʊdɹɪtʃ','Gareth Bale':'ɡˈæɹəθ bˈeɪl',
'Marcelo':'mɑːɹsˈɛloʊ','Cristiano Ronaldo':'kɹɪstʃˈɑːnoʊ ɹɒnˈɑːldoʊ','Ronaldo':'ɹɒnˈɑːldoʊ','La Décima':'lɑː dˈeɪsiːmə','Ivan Rakitić':'ˈiːvɑːn ɹˈækɪtɪtʃ','Luis Suárez':'lwˈiːs swˈɑːɹɛz',
'Suárez':'swˈɑːɹɛz','Neymar':'neɪmˈɑːɹ','Juanfran':'hwɑːnfɹˈɑːn','Kyiv':'kˈiːv','Loris Karius':'lˈɔːɹɪs kˈɑːɹiʊs','Divock Origi':'dˈiːvɒk oʊɹˈiːɡi','Mohamed Salah':'moʊhˈɑːmɛd sˈɑːlə',
'Kingsley Coman':'kˈɪŋzli koʊmˈɑːn','Kai Havertz':'kˈaɪ hˈɑːvɚts','Thomas Tuchel':'tˈoʊmɑːs tˈuːkəl','Thibaut Courtois':'tˈiːboʊ kʊɹtwˈɑː','Vinícius Júnior':'vɪnˈiːsiəs ʒˈuːnjɔːɹ',
'Vinícius':'vɪnˈiːsiəs','Rodri':'ɹˈɒdɹi','Dani Carvajal':'dˈæni kɑːɹvəhˈɑːl','Achraf Hakimi':'ˈæʃɹæf hɑːkˈiːmi','Désiré Doué':'deɪziˈɹeɪ duˈeɪ','Doué':'duˈeɪ',
'Khvicha Kvaratskhelia':'kvˈiːtʃə kvɑːɹɑːtskˈɛliə','Senny Mayulu':'sˈɛni mɑːjˈuːluː','Budapest':'bˈuːdəpɛst','Eberechi Eze':'ɛbˈɛɹɛtʃi ˈɛzeɪ','Lucas Beraldo':'lˈuːkəs bɛɹˈɑːldoʊ',
'Ousmane Dembélé':'uːsmˈɑːn dɛmbɛlˈeɪ','Paris Saint-Germain':'pˈæɹɪs sˈæn ʒɛɹmˈæn','Inter':'ˈɪntɚ',"L'Équipe":'leɪkˈiːp','Juventus':'juːvˈɛntəs','Bayern':'bˈaɪɚn','UEFA':'juːˈeɪfə',
'Lisbon':'lˈɪzbən','Hampden':'hˈæmpdən','Kvaratskhelia':'kvɑːɹɑːtskˈɛliə','Gabriel':'ɡˈæbɹiəl','Ricken':'ɹˈɪkən','Kluivert':'klˈaɪvɚt','Zidane':'zɪdˈæn','Koeman':'kˈuːmən','Platini':'plætiːnˈiː','Real':'ɹeɪˈɑːl','Coman':'koʊmˈɑːn','Carvajal':'kɑːɹvəhˈɑːl'}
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
exec(open('vo.py').read())
L=[(i,s,s,p) for i,s,p in VO]
sr=24000; out=[]; t=0.4; lines={}; out.append(np.zeros(int(sr*0.4))); FR=600
vs=k.voices['am_michael']
def nw(x): return re.sub(r'[^a-z0-9]','',x.lower().replace('–','').replace('ü','u'))
for lid,sp,cap,p in L:
    ph=phon(sp); chars=[c for c in ph if c in TK.vocab]; toks=[TK.vocab[c] for c in chars]
    a,dur=k.sess.run(None,{'tokens':[[0,*toks,0]],'style':vs[len(toks)],'speed':np.array([1.22],dtype=np.float32)}); dur=dur.ravel()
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
    out.append(a); p=p*0.6; out.append(np.zeros(int(sr*p))); t+=d+p
y=np.concatenate(out); sf.write('audio/vo.wav',y,sr)
json.dump(lines,open('audio/lines.json','w'),indent=0)
open('web/words.js','w').write('const LINES='+json.dumps(lines)+';')
print('dur',len(y)/sr)

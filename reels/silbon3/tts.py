import json, re, difflib, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/859285105781/scratchpad/tts/'
k=Kokoro(D+'kokoro-dur.onnx',D+'voices-v1.0.bin'); TK=k.tokenizer
NAMES={'Pedro':'pˈeɪdɹoʊ'}
KEYS=sorted(NAMES,key=len,reverse=True); RX=re.compile('|'.join(re.escape(x) for x in KEYS))
def phon(text):
    out=[];pos=0
    for m in RX.finditer(text):
        if m.start()>pos: out.append(('T',text[pos:m.start()]))
        out.append(('N',m.group()));pos=m.end()
    if pos<len(text): out.append(('T',text[pos:]))
    ph=[]
    for ty,x in out:
        if ty=='N': ph.append(NAMES[x]);continue
        p=TK.phonemize(x,'en-us').strip() if x.strip() else ''
        if p: ph.append(p)
    return ' '.join(ph)
exec(open('vo.py').read())
STRIP='ˈˌː .,!?:;—…"()'
def nw(x): return re.sub(r'[^a-z0-9]','',x.lower())
def run(VO,tag,lead=0.25):
    sr=24000; out=[np.zeros(int(sr*lead))]; t=lead; lines={}; FR=600
    from scipy.signal import resample_poly
    for row in VO:
        lid,voice,spd,sp,p=row[:5]; pf=row[5] if len(row)>5 else 1.0
        vs=k.voices[voice]; ph=phon(sp); chars=[c for c in ph if c in TK.vocab]; toks=[TK.vocab[c] for c in chars]
        a,dur=k.sess.run(None,{'tokens':[[0,*toks,0]],'style':vs[len(toks)],'speed':np.array([spd],dtype=np.float32)}); dur=dur.ravel(); a=a.ravel()
        cum=np.concatenate([[0],np.cumsum(dur)])*FR
        P=[(c,cum[i+1],cum[i+2]) for i,c in enumerate(chars) if c not in STRIP]
        sw=[w for w in re.split(r'\s+',sp) if re.search(r'\w',w)]
        S=[];own=[]
        for wi,w in enumerate(sw):
            q=[c for c in phon(w) if c in TK.vocab and c not in STRIP]; S+=q; own+=[wi]*len(q)
        sm=difflib.SequenceMatcher(None,S,[c for c,_,_ in P],autojunk=False); rg=[[None,None] for _ in sw]
        for a0,b0,n in sm.get_matching_blocks():
            for o in range(n):
                w=own[a0+o]; _,x0,x1=P[b0+o]
                rg[w][0]=x0 if rg[w][0] is None else min(rg[w][0],x0); rg[w][1]=x1 if rg[w][1] is None else max(rg[w][1],x1)
        for wi in range(len(sw)):
            if rg[wi][0] is None:
                prv=next((rg[q][1] for q in range(wi-1,-1,-1) if rg[q][1] is not None),cum[1]); nxt=next((rg[q][0] for q in range(wi+1,len(sw)) if rg[q][0] is not None),cum[-2]); rg[wi]=[prv,max(prv,nxt)]
        idx=np.where(np.abs(a)>0.01)[0]; st=max(0,idx[0]-240); en=idx[-1]+480; a=a[st:en]
        if pf!=1.0: a=resample_poly(a,int(round(1000/pf)),1000)
        d=len(a)/sr
        ws=[[sw[i],round(t+(rg[i][0]-st)/sr/pf,3),round(t+(rg[i][1]-st)/sr/pf,3)] for i in range(len(sw))]
        lines[lid]={'t0':round(t,3),'t1':round(t+d,3),'words':ws,'voice':voice,'fx':row[6] if len(row)>6 else ''}
        out.append(a); out.append(np.zeros(int(sr*p))); t+=d+p
    y=np.concatenate(out); sf.write(f'audio/vo_{tag}.wav',y,sr)
    json.dump(lines,open(f'audio/lines_{tag}.json','w'),indent=0)
    open(f'web/words_{tag}.js','w').write('const LINES='+json.dumps(lines)+';')
    print(tag,round(t,2)); [print(' ',k_,v['t0'],v['t1']) for k_,v in lines.items()]
run(M,'s')

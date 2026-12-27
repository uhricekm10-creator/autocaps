import json, numpy as np, soundfile as sf, subprocess, sys
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
D='/tmp/claude-0/s/859285105781/scratchpad/'; U=D+'up/'
k=Kokoro(D+'tts/kokoro-dur.onnx',D+'tts/voices-v1.0.bin')
tr=json.load(open(U+'tr.json'))['segments']
WOMAN={'Keep your lantern lit,','and when he calls your name, never answer.','Quick, in here.'}
sr=44100; bed,bsr=sf.read(U+'sep/htdemucs/orig/no_vocals.wav'); assert bsr==sr
N=len(bed); v=np.zeros(N); vw=np.zeros(N)
def stretch(a, f):  # time-stretch by factor f (>1 faster) via ffmpeg atempo
    sf.write(D+'rd/a.wav',a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'rd/a.wav','-af',f'atempo={f:.4f}',D+'rd/b.wav']); return sf.read(D+'rd/b.wav')[0]
for i,s in enumerate(tr):
    txt=s['text'].strip(); w=txt in WOMAN
    voice,spd,pitch=('bf_isabella',0.88,0.9) if w else ('am_michael',0.95,0.93)
    a,asr=k.create(txt,voice=voice,speed=spd,lang='en-gb' if w else 'en-us')
    a=resample_poly(a,sr,asr)
    # pitch down: resample (lowers pitch + lengthens), then atempo back
    a=resample_poly(a,100,int(round(100*pitch))); a=stretch(a,1/pitch)
    nz=np.where(np.abs(a)>0.01*np.abs(a).max())[0]; a=a[max(0,nz[0]-200):nz[-1]+2000]
    t0=s['start']; nxt=tr[i+1]['start'] if i+1<len(tr) else s['end']+1.5
    slot=max(s['end'],nxt-0.12)-t0; L=len(a)/sr
    if L>slot: a=stretch(a,min(1.35,L/slot)); 
    print(f"{t0:6.2f} slot {slot:5.2f} len {L:5.2f} -> {len(a)/sr:5.2f} {'W' if w else 'N'} {txt}")
    j=int(t0*sr); seg=a[:N-j]; (vw if w else v)[j:j+len(seg)]+=seg
def lp(x,f,o=2): return sosfilt(butter(o,f,fs=sr,output='sos'),x)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def comp(x,th=0.25,r=3.0):
    e=np.sqrt(np.convolve(x*x,np.ones(441)/441,'same'))+1e-9; g=np.where(e>th,(th+(e-th)/r)/e,1.0); return x*g
v=v+lp(v,180)*0.55-bp(v,3500,6500)*0.18; v=comp(v/np.abs(v).max()*0.9)
vw=vw+lp(vw,250)*0.3; vw=comp(vw/max(1e-9,np.abs(vw).max())*0.8)
t=np.arange(int(0.9*sr))/sr; IR=np.random.default_rng(3).standard_normal(len(t))*np.exp(-t/0.22); IR/=np.abs(IR).sum()**0.5*8
voc=v+vw*0.9; voc=voc*0.84+fftconvolve(voc,IR)[:N]*0.16*2.2; voc=voc/np.abs(voc).max()*0.9
mix=bed*0.85+voc[:,None]; mix/=max(1,np.abs(mix).max()/0.97)
sf.write(U+'redub.wav',mix,sr); print('ok')

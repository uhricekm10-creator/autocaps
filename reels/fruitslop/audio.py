import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=12.0; N=int(sr*DUR); R=np.random.default_rng(7)
vo,vsr=sf.read('audio/vo.wav')
if vo.ndim>1: vo=vo.mean(1)
from scipy.signal import resample_poly
from math import gcd
g=gcd(sr,vsr); vo=resample_poly(vo,sr//g,vsr//g)
fx=np.zeros(N)
def lp(x,a): return lfilter([a],[1,-(1-a)],x)
def hp(x,a): return x-lp(x,a)
def add(t,x,g=1.0):
    i=int(t*sr); n=min(len(x),N-i)
    if n>0: fx[i:i+n]+=x[:n]*g
def env(n,a,d): t=np.arange(n)/sr; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def fade(n,a,b): i=np.arange(n); return np.minimum(1,i/(a*sr))*np.minimum(1,(n-i)/(b*sr))
def pop(f=900): n=int(0.12*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*f*t*(1+2*t))*env(n,0.002,0.03)*0.35
def ding(f=1320): n=int(1.2*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.01*t)+0.25*np.sin(2*np.pi*f*3.02*t))*env(n,0.002,0.35)*0.22
def stampfx():
    a=thud()*0.7; b=pop(400)*0.5; a[:len(b)]+=b; return a
def kick(): n=int(0.2*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(150-90*t)*t)*env(n,0.003,0.05)+np.sin(2*np.pi*420*t)*env(n,0.002,0.012)*0.25)*0.85
def thud(): n=int(0.35*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(70-40*t)*t)*env(n,0.004,0.09)*0.9
def catch(): n=int(0.15*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(160-60*t)*t)*env(n,0.003,0.035)*0.6
def softkick(): return kick()*0.55
from scipy.signal import butter, sosfilt
def bp(x,f1,f2): return sosfilt(butter(2,[f1,f2],btype='band',fs=sr,output='sos'),x)
def lowp(x,f,o=4): return sosfilt(butter(o,f,fs=sr,output='sos'),x)
def swish():
    n=int(0.22*sr); t=np.arange(n)/sr; f=np.linspace(500,1300,n); ph=np.cumsum(2*np.pi*f/sr)
    return (np.sin(ph)+0.3*np.sin(2*ph))*np.sin(np.pi*t/t[-1])**3*0.07
def card_flip(): return pop(500)*0.5
def net(): n=int(0.45*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(95-40*t)*t)*env(n,0.004,0.08)*0.7+lowp(R.standard_normal(n),900)*env(n,0.005,0.07)*0.35)
def crowd(d,level=1.0,cheer=True):
    n=int(d*sr); t=np.arange(n)/sr; out=np.zeros(n)
    for v in range(70):
        f0=R.uniform(150,330); st=R.uniform(0,0.25); vib=1+0.02*np.sin(2*np.pi*R.uniform(4,7)*t+R.uniform(0,6))
        rise=1+0.12*np.clip((t-st)/0.4,0,1)*(1-np.clip((t-st-0.6)/max(d-0.6,0.1),0,1)*0.5)
        ph=np.cumsum(2*np.pi*f0*vib*rise/sr); w=sum(np.sin(k*ph)/k for k in range(1,9))
        a=np.clip((t-st)/0.12,0,1)*np.exp(-np.clip(t-st-R.uniform(0.4,d),0,None)*3)*R.uniform(0.5,1)
        out+=w*a
    out=bp(out,250,2600)*0.6+bp(out,650,1100)*0.8
    out=lowp(out,3200)
    return out/np.abs(out).max()*fade(n,0.15,0.5)*level*0.9
def cheer(d,l=1.0): return crowd(d,l,True)

def heel():  # dull leather-on-heel thump + a bright tick
    n=int(0.3*sr); t=np.arange(n)/sr
    return (np.sin(2*np.pi*(120-60*t)*t)*env(n,0.002,0.07)+np.sin(2*np.pi*780*t)*env(n,0.001,0.01)*0.3)*0.9
def flagflap():
    n=int(0.5*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(180+60*np.sin(2*np.pi*9*t))*t)*env(n,0.01,0.15)*0.25
def gasp(d,l): # voiced "ooh": lower, falling
    x=crowd(d,1.0); n=len(x); t=np.arange(n)/sr
    return lowp(x,1400)*l*1.4

def squelch():
    n=int(0.6*sr); t=np.arange(n)/sr; out=np.sin(2*np.pi*(80-40*t)*t)*env(n,0.003,0.12)*0.9
    for i in range(7):
        st=int((0.01+i*0.045)*sr); m=int(0.09*sr); tt=np.arange(m)/sr; f0=900-i*90
        b=np.sin(2*np.pi*(f0*(1-3*tt))*tt)*env(m,0.002,0.03)*0.35; k=min(m,n-st); out[st:st+k]+=b[:k]
    return out
def slurp(d=0.8):
    n=int(d*sr); t=np.arange(n)/sr; f=300+180*np.sin(2*np.pi*7*t); ph=np.cumsum(2*np.pi*f/sr)
    return np.sin(ph)*(0.5+0.5*np.sin(2*np.pi*11*t))*fade(n,0.03,0.1)*0.25
def crack(): return pop(1400)*0.8+np.concatenate([np.zeros(int(0.05*sr)),pop(700)])[:int(0.12*sr)]*0.7
CUTS=[1.8,3.3,4.35,5.1,6.0,6.9,8.0,9.6]
for t0 in CUTS: add(t0-0.06,swish(),0.5)
for t0,f in [(0.15,1000),(1.85,1100),(3.85,900),(5.15,800),(6.15,900),(6.95,1000),(10.95,700),(11.15,1200)]: add(t0,pop(f),0.55)
for i,t0 in enumerate([2.0,2.3,2.6,2.9,3.4,3.7]): add(t0,pop(1300+i*80),0.35)
add(2.6,ding(1760),0.4)
add(4.5,stampfx(),0.7); add(4.85,crack(),1.0)
for i in range(3): add(5.6+i*0.22,pop(1500),0.4)
add(6.0,swish(),0.8)
add(7.05,kick(),1.0); add(7.6,catch(),1.3); add(7.6,ding(1320),0.6); add(7.62,cheer(1.2,0.35))
add(8.15,squelch(),1.2); add(8.18,cheer(1.0,0.25)); add(8.65,ding(2093),0.5)
add(9.75,slurp(0.9),1.0); add(10.9,stampfx(),0.7)
BPM=112; BT=60/BPM; mus=np.zeros(N)
def madd(t,x,g=1.0):
    i=int(t*sr); 
    if i>=N: return
    n=min(len(x),N-i); mus[i:i+n]+=x[:n]*g
def hz(m): return 440*2**((m-69)/12)
def marimba(m,d=0.5):
    n=int(d*sr); t=np.arange(n)/sr; f=hz(m)
    return (np.sin(2*np.pi*f*t)*np.exp(-t/0.28)+0.35*np.sin(2*np.pi*f*3.98*t)*np.exp(-t/0.05)+0.15*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/0.015))*np.minimum(1,t/0.002)*0.3
def pizz(m,d=0.45):
    n=int(d*sr); t=np.arange(n)/sr; f=hz(m)
    return (np.sin(2*np.pi*f*t)+0.4*np.sin(4*np.pi*f*t)+0.15*np.sin(6*np.pi*f*t))*np.exp(-t/0.16)*np.minimum(1,t/0.004)*0.45
def glock(m,d=1.2):
    n=int(d*sr); t=np.arange(n)/sr; f=hz(m)
    return (np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/0.1))*np.exp(-t/0.5)*np.minimum(1,t/0.001)*0.18
def pad(ms,d,att=0.6,rel=0.8,bright=1800):
    n=int(d*sr); t=np.arange(n)/sr; x=np.zeros(n)
    for m in ms:
        for det in (-0.08,0.0,0.08):
            f=hz(m+det); ph=2*np.pi*f*t+R.uniform(0,6); x+=sum(np.sin(k*ph)/k for k in range(1,7))
    x=lowp(x,bright,2); e=np.minimum(1,t/att)*np.minimum(1,(d-t)/rel)
    return x*e/len(ms)*0.16
def brass(ms,d,att=0.05):
    n=int(d*sr); t=np.arange(n)/sr; x=np.zeros(n)
    for m in ms:
        f=hz(m); ph=2*np.pi*f*t*(1+0.003*np.sin(2*np.pi*5*t)); x+=sum(np.sin(k*ph)/k for k in range(1,10))
    x=lowp(x,2400,2); e=np.minimum(1,t/att)*np.exp(-t/1.6)*np.minimum(1,(d-t)/0.4)
    return x*e/len(ms)*0.3
def bdrum(): n=int(0.3*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(95*np.exp(-t*18)+45)*t)*np.exp(-t/0.12)*0.55
def timp(m=40,d=1.2): n=int(d*sr); t=np.arange(n)/sr; f=hz(m); return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t)*np.exp(-t/0.3))*np.exp(-t/0.45)*np.minimum(1,t/0.004)*0.5
def heart(): return bdrum()*0.8
# chord tables (roots for C major playful): C Am F G
PROG=[(48,[60,64,67]),(45,[57,60,64]),(41,[53,57,60]),(43,[55,59,62])]
MEL=[72,76,79,76, 72,74,76,72, 69,72,76,72, 71,74,79,74]
def playful(t0,t1,lvl=1.0,mel=True):
    beat=0; t=t0
    while t<t1-0.05:
        bar=int(beat//4)%4; root,ch=PROG[bar]; b=beat%4
        madd(t,pizz(root if b%2==0 else root+7),0.9*lvl)
        if b in (0,2): madd(t,bdrum(),0.5*lvl)
        madd(t+BT/2,marimba(ch[(beat*2+1)%3]+12,0.4),0.35*lvl)
        if mel: madd(t,marimba(MEL[(beat)%16],0.6),0.55*lvl)
        beat+=1; t=t0+beat*BT


BPM=132; BT=60/BPM
def tremolo(m,d,lvl=1.0):
    n=int(d*sr); out=np.zeros(n); step=int(BT/4*sr)
    for i in range(0,n,step):
        x=marimba(m,0.18)*0.6; k=min(len(x),n-i); out[i:i+k]+=x[:k]
    return out*lvl
def tarantella(t0,t1,lvl=1.0,minor=False):
    prog=[(45,[57,60,64]),(40,[52,56,59])] if minor else [(48,[60,64,67]),(43,[55,59,62])]
    mel=[76,74,72,71, 72,74,76,79] if not minor else [76,74,72,71, 69,71,72,68]
    i=0; t=t0
    while t<t1-0.05:
        root,ch=prog[(i//4)%2]
        madd(t,pizz(root if i%2==0 else root+7,0.3),0.8*lvl)
        madd(t+BT/2,marimba(ch[i%3]+12,0.25),0.3*lvl)
        madd(t,marimba(mel[i%8],0.3),0.45*lvl); madd(t+BT*0.5,marimba(mel[(i+1)%8],0.25),0.25*lvl)
        if i%2==0: madd(t,bdrum(),0.35*lvl)
        i+=1; t=t0+i*BT
tarantella(0.0,4.35)
madd(1.8,pad([60,64,67,71],1.5,0.2,0.4,2200),0.6)
for i,t0 in enumerate([4.35,4.6,4.85]): madd(t0,brass([40+i,47+i,52+i],0.24 if i<2 else 0.7,0.01),1.0); madd(t0,timp(33+i),0.9)
madd(5.1,pad([45,52,57,60],1.8,0.2,0.3,1300),1.0)
for i in range(int(1.8/(BT/2))): madd(5.1+i*BT/2,pizz(33 if i%2==0 else 40,0.25),0.6)
madd(6.0,pad([40,47,52,56],0.9,0.05,0.3,1400),1.0)
for i in range(4): madd(6.0+i*0.22,heart(),0.8)
n=int(1.1*sr); tt=np.arange(n)/sr; f=np.linspace(hz(72),hz(84),n)
madd(6.9,np.sin(np.cumsum(2*np.pi*f/sr))*np.minimum(1,tt/0.2)*np.minimum(1,(1.1-tt)/0.1)*0.07,1.0)
madd(7.6,timp(36),1.0); madd(7.6,brass([48,55,60,64,67],0.4),0.8)
madd(8.15,timp(36),1.1); madd(8.15,brass([48,55,60,64,67,72],1.4),1.1)
for i,m in enumerate([72,76,79,84,88]): madd(8.2+i*0.08,glock(m),0.8)
tarantella(9.6,11.0,0.8)
for i,m in enumerate([67,66,65,64]): madd(11.0+i*0.18,brass([m-12],0.2 if i<3 else 0.6,0.02),0.6)
madd(11.75,glock(84),0.7)
# duck under the voice
venv=np.abs(np.interp(np.arange(N),np.arange(len(vo)),vo,right=0)) if len(vo)>=1 else np.zeros(N)
venv=lfilter([1-np.exp(-1/(0.05*sr))],[1,-np.exp(-1/(0.05*sr))],venv); venv=np.minimum(1,venv/ (venv.max()*0.25+1e-9))
duck=1-0.7*venv
mus=lowp(mus,9000,2)*duck
vo_r=np.zeros(N); L=min(len(vo),N); vo_r[:L]=vo[:L]
vo_n=vo_r/np.abs(vo_r).max()
fx_n=fx/max(1e-6,np.abs(fx).max())
mus_n=mus/max(1e-6,np.abs(mus).max())
mix=vo_n*1.0+fx_n*0.42+mus_n*0.12
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
sf.write('audio/music.wav',mus_n,sr)
print('ok',len(mix)/sr)

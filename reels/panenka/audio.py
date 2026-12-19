import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=37.4; N=int(sr*DUR); R=np.random.default_rng(7)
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
def whoosh(d=0.35,hi=0.3):
    n=int(d*sr); x=R.standard_normal(n); y=lp(x,hi)*np.sin(np.pi*np.arange(n)/n)**2; return y*0.7
def pop(f=900): n=int(0.12*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*f*t*(1+2*t))*env(n,0.002,0.03)*0.35
def ding(f=1320): n=int(1.2*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.01*t)+0.25*np.sin(2*np.pi*f*3.02*t))*env(n,0.002,0.35)*0.22
def splash(d=0.9,big=1.0):
    n=int(d*sr); x=R.standard_normal(n)
    body=hp(lp(x,0.5),0.02)*env(n,0.004,0.18*big)
    drops=np.zeros(n)
    for _ in range(int(40*big)):
        i=int(R.uniform(0.02,0.8)*n); m=int(0.03*sr); f=R.uniform(900,2600); t=np.arange(m)/sr
        seg=np.sin(2*np.pi*f*t*(1+6*t))*env(m,0.001,0.008)*R.uniform(0.1,0.35); k=min(m,n-i); drops[i:i+k]+=seg[:k]
    thump=np.sin(2*np.pi*(90-50*np.arange(n)/sr)*np.arange(n)/sr)*env(n,0.003,0.06)*0.5
    return (body*0.8+drops+thump)*big
def stroke_sl(): n=int(0.25*sr); return hp(lp(R.standard_normal(n),0.35),0.03)*env(n,0.01,0.06)*0.35
def underwater(d,lvl=1.0):
    n=int(d*sr); rumble=lp(R.standard_normal(n),0.004)*6
    hum=np.sin(2*np.pi*55*np.arange(n)/sr)*0.08
    return (rumble+hum)*fade(n,0.25,0.3)*lvl
def bubble_burst(d=0.6,k=10):
    n=int(d*sr); out=np.zeros(n)
    for _ in range(k):
        i=int(R.uniform(0,0.85)*n); m=int(0.05*sr); f=R.uniform(300,900); t=np.arange(m)/sr
        s=np.sin(2*np.pi*f*t*(1+12*t))*env(m,0.002,0.015)*R.uniform(0.15,0.4); kk=min(m,n-i); out[i:i+kk]+=s[:kk]
    return out
def crowd(d,level=1.0,cheer=False):
    n=int(d*sr); x=lp(R.standard_normal(n),0.08 if not cheer else 0.22)
    x=x+0.5*np.concatenate([np.zeros(int(0.09*sr)),x[:-int(0.09*sr)]])  # hall echo
    m=1+0.3*lp(R.standard_normal(n),0.0005)*30
    return x*m*fade(n,0.3,0.4)*level
def beep(d=0.35,f=1000): n=int(d*sr); t=np.arange(n)/sr; return np.sign(np.sin(2*np.pi*f*t))*0.12*fade(n,0.005,0.02)
def whistle(d=0.7):
    n=int(d*sr); t=np.arange(n)/sr; trill=1+0.04*np.sin(2*np.pi*28*t)
    ph=np.cumsum(2*np.pi*2900*trill/sr); return (np.sin(ph)*0.25+lp(R.standard_normal(n),0.6)*0.05)*fade(n,0.02,0.08)
# ---- timeline ----
def thud(): n=int(0.35*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(70-40*t)*t)*env(n,0.003,0.09)+lp(R.standard_normal(n),0.05)*env(n,0.002,0.05))*0.9
def kick(): n=int(0.18*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(140-80*t)*t)*env(n,0.001,0.04)+hp(R.standard_normal(n),0.2)*env(n,0.001,0.008)*0.6)*0.8
def catch(): n=int(0.15*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*110*t)*env(n,0.001,0.03)+lp(R.standard_normal(n),0.3)*env(n,0.001,0.02))*0.6
def card_flip(): n=int(0.08*sr); return hp(R.standard_normal(n),0.3)*env(n,0.001,0.015)*0.5
def tick(): n=int(0.04*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*2400*t)*env(n,0.0005,0.006)*0.35
def ring(d=0.8):
    n=int(d*sr); t=np.arange(n)/sr; g=(np.sin(2*np.pi*25*t)>0).astype(float)
    return (np.sin(2*np.pi*1100*t)+np.sin(2*np.pi*1350*t))*0.08*g*fade(n,0.01,0.05)
def stampfx():
    a=thud()*0.7; b=pop(400)*0.5; a[:len(b)]+=b; return a
def net(): n=int(0.4*sr); return lp(R.standard_normal(n),0.25)*env(n,0.005,0.12)*0.5
def cheer(d,l=1.0): return crowd(d,l,True)
def bar_ping(): n=int(0.9*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*620*t)+0.6*np.sin(2*np.pi*1570*t)+0.3*np.sin(2*np.pi*2730*t))*env(n,0.001,0.18)*0.3
def softkick(): return kick()*0.55
# ---- gentle replacements (no hiss) ----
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
CUTS=[4.95,7.35,10.35,12.05,14.85,17.4,19.7,20.95,22.95,24.45,27.2,29.5,31.7,33.4]
for t0 in CUTS: add(t0-0.06,swish(),0.5)
add(0.25,pop(800),0.6); add(2.15,pop(1000),0.6); add(3.95,pop(900),0.5)
add(5.85,kick(),1.0); add(6.18,catch(),1.2); add(6.22,pop(700),0.6)
add(7.45,card_flip(),1.0); add(7.8,pop(900),0.8); add(8.2,pop(1100),0.8); add(8.8,card_flip(),1.0)
for i in range(13): add(9.0+i*1.1/13,tick(),1.0)
for i,t0 in enumerate([10.45,10.78,11.1]): add(t0,pop(700+i*200),0.6)
add(11.05,ding(1320),0.8); add(11.15,pop(900),0.5)
add(12.3,pop(800),0.6); add(13.05,softkick(),1.0); add(13.1,pop(1000),0.6); add(14.35,net(),1.0)
add(14.9,cheer(1.4,0.18)); add(14.95,pop(900),0.6); add(15.75,pop(1000),0.5); add(16.0,pop(800),0.5)
add(17.45,pop(800),0.6); add(17.65,pop(1000),0.6); add(18.15,pop(900),0.6)
add(19.72,card_flip(),1.0); add(20.0,stampfx(),0.8)
for i in range(7): add(20.3+i*0.12+(0.06 if i%2 else 0),tick(),1.0)
add(21.55,kick(),1.0); add(21.9,cheer(1.0,0.3)); add(21.95,pop(600),0.6)
add(23.05,pop(900),0.5); add(23.15,stampfx(),0.7); add(23.35,pop(1000),0.5)
add(25.38,softkick(),1.0); add(26.75,net(),1.2); add(26.78,cheer(2.8,0.42)); add(26.8,stampfx(),0.6)
add(27.25,pop(1000),0.6); add(27.6,pop(800),0.6); add(28.0,cheer(1.4,0.28))
add(29.55,card_flip(),1.0); add(30.2,softkick(),1.0); add(30.85,bar_ping(),1.0); add(31.15,cheer(0.6,0.3))
add(31.75,card_flip(),1.0); add(32.3,softkick(),1.0); add(33.2,net(),1.0); add(33.22,cheer(0.5,0.3))
add(33.55,pop(800),0.6); add(34.85,stampfx(),0.7); add(34.95,ding(1760),0.8); add(35.5,pop(1000),0.5); add(36.9,ding(1320),0.5)
# ---- thematic underscore (synthesized, tonal, no noise) ----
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
# A: Prague / training / bet (playful)
playful(0.0,10.35)
# sunset idea: soft pad + glock twinkle
madd(10.35,pad([57,60,64,67],1.75,0.3,0.6),1.0); [madd(11.05+i*0.18,glock(m),0.9) for i,m in enumerate([76,79,84])]
# idea demo: playful again, lighter
playful(12.05,14.85,0.85)
madd(14.35,glock(84),0.8)
# B: Euro final / tension (A minor pulse)
madd(14.85,timp(33),1.0); madd(14.85,pad([45,52,57,60],2.6,0.4,0.6,1400),1.1)
for i in range(int((17.4-15.0)/(BT/2))): madd(15.0+i*BT/2,pizz(33 if i%4<2 else 40,0.3),0.5)
madd(17.4,timp(33),0.9); madd(17.4,pad([41,48,53,57],2.3,0.3,0.5,1400),1.1)
for i in range(int((19.7-17.4)/(BT/2))): madd(17.4+i*BT/2,pizz(29 if i%4<2 else 36,0.3),0.5)
madd(19.7,timp(36),1.0); madd(19.7,pad([45,52,57,60],1.3,0.2,0.4,1600),1.0)
# penalties: heartbeat + low pad
madd(20.95,pad([40,47,52,56],4.4,0.5,0.5,1200),1.1)
for i in range(6): madd(21.0+i*0.7,heart(),0.7); madd(21.18+i*0.7,heart(),0.45)
madd(21.6,timp(31),0.6)
madd(24.45,pad([45,52,57,60,64],1.0,0.3,0.3,1500),0.9)
for i in range(3): madd(24.5+i*0.35,heart(),0.8)
# C: the chip — suspense: music drops to a single high shimmer
n=int(1.4*sr); tt=np.arange(n)/sr; f=np.linspace(hz(76),hz(79),n)
madd(25.35,np.sin(np.cumsum(2*np.pi*f/sr))*np.minimum(1,tt/0.3)*np.minimum(1,(1.4-tt)/0.2)*0.06,1.0)
# D: GOAL — triumph in C major
madd(26.75,timp(36),1.1); madd(26.75,brass([48,55,60,64,67],2.7),1.1); madd(26.75,glock(84),1.0); madd(26.9,glock(88),0.9); madd(27.05,glock(91),0.9)
for i in range(int((29.5-26.75)/(BT/2))): madd(26.75+i*BT/2,marimba([72,76,79,84][i%4],0.4),0.45)
for i in range(int((29.5-26.75)/BT)): madd(26.75+i*BT,bdrum(),0.45); madd(26.75+i*BT,pizz([36,43][i%2]),0.8)
# E: montage Zidane / Pirlo — playful, lighter
playful(29.5,34.85,0.75)
# F: "the Panenka" — big final chord
madd(34.9,timp(36),1.0); madd(34.9,brass([48,55,60,64,67,72],2.5),1.0)
for i,m in enumerate([72,76,79,84,88]): madd(34.95+i*0.09,glock(m),0.8)
# duck under the voice
venv=np.abs(np.interp(np.arange(N),np.arange(len(vo)),vo,right=0)) if len(vo)>=1 else np.zeros(N)
venv=lfilter([1-np.exp(-1/(0.05*sr))],[1,-np.exp(-1/(0.05*sr))],venv); venv=np.minimum(1,venv/ (venv.max()*0.25+1e-9))
duck=1-0.45*venv
mus=lowp(mus,9000,2)*duck
vo_r=np.zeros(N); L=min(len(vo),N); vo_r[:L]=vo[:L]
vo_n=vo_r/np.abs(vo_r).max()
fx_n=fx/max(1e-6,np.abs(fx).max())
mus_n=mus/max(1e-6,np.abs(mus).max())
mix=vo_n*1.0+fx_n*0.42+mus_n*0.36
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
sf.write('audio/music.wav',mus_n,sr)
print('ok',len(mix)/sr)

import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=58.5; N=int(sr*DUR); R=np.random.default_rng(7)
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
CUTS=[4.3,7.75,9.45,11.5,14.1,15.15,18.55,21.65,23.0,24.62,25.75,26.55,27.33,28.8,29.75,32.45,34.55]
CUTS=[4.0,5.75,10.85,13.35,15.45,19.05,22.3,26.25,29.95,32.35,37.0,38.4,40.4,45.4,49.6,51.0,53.4]
for t0 in CUTS: add(t0-0.06,swish(),0.5)
for t0,f in [(0.3,800),(1.0,900),(1.7,1000),(2.4,1100),(5.8,800),(6.95,900),(8.9,1000),(9.7,800),(11.0,800),(12.2,900),(13.5,800),(15.85,800),(17.6,1000),(20.5,900),(21.55,800),(22.35,800),(23.55,900),(24.6,900),(25.9,1000),(26.3,800),(27.5,900),(29.95,800),(32.4,800),(33.55,900),(34.45,800),(34.95,1000),(35.6,900),(36.25,1100),(37.1,800),(38.45,800),(41.6,900),(43.1,800),(46.95,900),(47.35,1000),(51.05,800),(53.5,800),(56.3,900)]: add(t0,pop(f),0.8)
for t0 in [12.05,14.75,25.6,25.75,31.2,37.95,39.2,44.65,48.45,50.05]: add(t0,stampfx(),0.7)
for i in range(4): add(20.6+i*0.22,pop(600+i*150),0.7)
# rewind
n=int(1.7*sr); tt=np.arange(n)/sr; add(4.0,np.sin(2*np.pi*(900-450*tt)*tt*(1+0.3*np.sin(tt*40)))*fade(n,0.05,0.3)*0.25,1)
# kicks / goals
for k,g in [(11.76,11.98),(14.48,14.72),(31.0,31.2),(37.62,37.88),(38.9,39.2),(49.75,49.95)]: add(k,kick(),0.9); add(g,net(),0.8)
for k in [11.42,30.02,37.2,38.52]: add(k,softkick(),0.75)
for k in [13.66,30.48]: add(k,kick(),0.9)
add(30.64,softkick(),0.9)
def clang(): n=int(0.6*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*1180*t)+0.6*np.sin(2*np.pi*1730*t)+0.3*np.sin(2*np.pi*2610*t))*np.exp(-t/0.12)*np.minimum(1,t/0.001)*0.3
add(13.92,clang(),0.8)
add(16.25,kick(),1.0); add(17.2,net(),0.9)
add(43.7,swish(),0.4); add(44.25,catch(),0.8); add(48.4,softkick(),0.8)
# crowds
add(5.75,crowd(5.1,0.3),1); add(10.85,crowd(8.2,0.25),1); add(12.0,cheer(1.0,0.6),1); add(14.75,cheer(0.6,0.6),1); add(17.2,cheer(1.8,0.75),1)
add(29.95,crowd(2.4,0.3),1); add(31.2,cheer(1.1,0.7),1); add(32.35,crowd(4.6,0.25),1); add(37.0,crowd(3.4,0.3),1)
add(37.95,cheer(0.45,0.7),1); add(39.2,cheer(1.15,0.85),1); add(40.4,crowd(9.2,0.25),1); add(50.0,cheer(1.0,0.95),1); add(51.0,cheer(2.4,0.6),1); add(53.4,cheer(5.0,0.7),1)
add(45.6,gasp(0.8,0.35),1)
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

def cumbia(t0,t1,lvl=1.0,mel=True,minor=False):
    prog=[(45,[57,60,64]),(40,[56,59,64])] if minor else [(43,[55,59,62]),(38,[54,57,62])]   # G-D (major) / Am-E (minor)
    mel_ = [69,72,76,74, 72,71,69,68] if minor else [74,79,83,81, 79,78,76,74]
    beat=0; t=t0
    while t<t1-0.05:
        root,ch=prog[(beat//4)%2]; b=beat%4
        madd(t,pizz(root if b%2==0 else root+7),0.85*lvl)
        madd(t+BT*0.75,pizz(root+12,0.25),0.35*lvl)  # cumbia push
        if b in (0,2): madd(t,bdrum(),0.45*lvl)
        madd(t+BT/2,marimba(ch[(beat*2+1)%3]+12,0.35),0.32*lvl)
        if mel and b in (0,1,3): madd(t,marimba(mel_[(beat)%8],0.55),0.5*lvl)
        beat+=1; t=t0+beat*BT
BT=60/112
BTA=60/96
def anthem(t0,t1,lvl=1.0):  # slow original hymn-like chords (not YNWA's melody)
    prog=[[48,55,60,64],[45,52,57,60],[41,53,57,60],[43,55,59,62]]
    t=t0; i=0
    while t<t1-0.1:
        d=min(BTA*4,t1-t); madd(t,pad(prog[i%4],d+0.3,0.5,0.6,1500),lvl); madd(t,pizz(prog[i%4][0]-12,1.0),0.5*lvl); i+=1; t+=BTA*4
# hook: ticking tension
for i in range(int(3.9/0.5)): madd(0.05+i*0.5,pizz(45 if i%2==0 else 52,0.3),0.7); madd(0.05+i*0.5,heart(),0.4)
madd(0.0,pad([45,52,57],3.9,0.5,0.4,900),0.7)
# 1st leg: confident Barça march (minor)
cumbia(5.75,13.3,0.6,mel=False,minor=True)
madd(12.1,brass([57,60,64],0.8,0.02),0.6)
madd(13.35,pad([45,52,57],2.1,0.3,0.3,1000),0.8)
madd(15.45,pad([45,51,57],3.6,0.6,0.3,900),0.9)
for i in range(6): madd(15.5+i*0.13,pizz(57-i,0.3),0.5)
madd(17.2,brass([57,61,64,69],1.4,0.02),0.8); madd(17.2,timp(45),0.8)
# 3-0 + injuries: sad
madd(19.05,pad([45,52,57,60],3.2,0.2,0.8,900),1.0); madd(19.1,timp(33,1.5),0.7)
madd(22.3,pad([41,48,53,57],4.0,0.5,0.8,900),1.0)
for i in range(4): madd(22.4+i*1.0,heart(),0.5)
# Never Give Up: hopeful
anthem(26.25,29.95,0.8)
for i,m in enumerate([72,76,79]): madd(29.0+i*0.12,glock(m),0.7)
# comeback build
playful(29.95,32.3,0.6,mel=False)
madd(31.1,brass([60,64,67],1.0,0.02),0.8)
madd(32.35,pad([45,52,57],4.6,0.5,0.4,1100),0.8)
for i in range(9): madd(32.5+i*0.5,heart(),0.45)
playful(37.0,40.35,0.7,mel=False)
madd(37.95,glock(79),0.7); madd(39.15,brass([60,64,67,72],1.2,0.02),0.85); madd(39.15,timp(36),0.8)
# 79': tension, clock-like
for i in range(int(9.2/0.3)): madd(40.45+i*0.3,pizz(52 if i%4 else 45,0.2),0.5+0.02*i)
madd(40.4,pad([45,52,57],9.2,1.0,0.2,1000),0.7)
# 4-0!
madd(50.0,brass([48,55,60,64,67],1.8,0.02),1.0); madd(50.0,timp(36),1.0)
for i,m in enumerate([72,76,79,84,88]): madd(50.05+i*0.08,glock(m),0.8)
anthem(51.0,53.4,1.0)
anthem(53.4,58.4,0.9)
madd(53.5,brass([60,64,67,72],2.5,0.05),0.7)
for i,m in enumerate([72,76,79,84]): madd(55.2+i*0.1,glock(m),0.7)
# duck under the voice
venv=np.abs(np.interp(np.arange(N),np.arange(len(vo)),vo,right=0)) if len(vo)>=1 else np.zeros(N)
venv=lfilter([1-np.exp(-1/(0.05*sr))],[1,-np.exp(-1/(0.05*sr))],venv); venv=np.minimum(1,venv/ (venv.max()*0.25+1e-9))
duck=1-0.7*venv
mus=lowp(mus,9000,2)*duck
vo_r=np.zeros(N); L=min(len(vo),N); vo_r[:L]=vo[:L]
vo_n=vo_r/np.abs(vo_r).max()
fx_n=fx/max(1e-6,np.abs(fx).max())
mus_n=mus/max(1e-6,np.abs(mus).max())
mix=vo_n*1.0+fx_n*0.42+mus_n*0.09
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
sf.write('audio/music.wav',mus_n,sr)
print('ok',len(mix)/sr)

import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=50.0; N=int(sr*DUR); R=np.random.default_rng(7)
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
CUTS=[6.1,8.8,10.8,14.1,15.75,17.95,20.05,24.35,27.3,29.05,30.8,34.7,36.6,42.3,45.2,46.6]
for t0 in CUTS: add(t0-0.06,swish(),0.5)
# tags pop in
for t0,f in [(0.2,800),(1.0,700),(9.15,1000),(8.85,800),(10.9,800),(12.0,900),(14.25,900),(14.4,1100),(15.8,800),(16.5,1000),(18.0,800),(20.15,900),(20.45,1100),(22.1,1200),(24.45,900),(24.75,1100),(27.4,900),(27.7,1100),(29.15,900),(29.45,1100),(30.8,800),(36.65,800),(38.4,900),(40.4,1000),(42.35,800),(47.6,1000)]: add(t0,pop(f),0.8)
for t0 in [3.35,6.5,8.2,19.1,23.3,26.4,28.2,29.9,33.4,35.05,44.2]: add(t0,stampfx(),0.7)
add(3.35,ding(1320),0.6); add(3.42,ding(1760),0.6); add(22.1,ding(1568),0.5); add(22.17,ding(2093),0.45)
# S5 factory: rhythmic machine clanks (tonal, soft)
for i in range(9): add(15.8+i*0.24,thud(),0.25); add(15.92+i*0.24,pop(300),0.15)
# non-league kick + net
for k in range(4): add(18.0+k*0.18,softkick(),0.6)
add(18.75,kick(),0.9); add(19.05,net(),0.8)
# Mahrez touches
for i in range(11): add(20.15+i*0.38,softkick(),0.55)
for tp in [20.05+(12.5-6)/17*4.3-0.25,20.05+(17.5-6)/17*4.3-0.25,20.05+(21.5-6)/17*4.3-0.25]: add(tp+0.35,thud(),0.5)
# Kante clones
for tp in [24.45,24.95,25.4,25.85,26.3]: add(tp,pop(700),0.7); add(tp+0.2,softkick(),0.7)
# Schmeichel + Morgan
add(27.6,kick(),0.9); add(28.15,catch(),1.0); add(29.85,heel(),0.9)
# stadium ambience + cheers
add(14.1,crowd(1.65,0.35),1); add(20.05,crowd(10.8,0.22),1); add(23.3,cheer(1.0,0.5),1); add(28.2,cheer(1.0,0.6),1); add(29.95,cheer(0.8,0.45),1)
add(30.8,cheer(3.9,0.65),1)
# living room: muffled TV crowd, then the equaliser roar on TV, then the room erupts
tvc=lowp(crowd(7.6,0.25),900); add(36.6,tvc,1)
add(44.15,lowp(cheer(1.2,0.7),1100),1)
add(45.2,cheer(1.4,0.8),1)
add(46.6,cheer(3.4,0.8),1)
add(46.75,stampfx(),0.6)
add(34.6,stampfx(),0.6); add(34.75,ding(1760),0.8); add(36.6,ding(1320),0.45)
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
# S1 bookies: playful
playful(0.0,6.0,0.8)
# S2 relegation: minor tension -> survived
cumbia(6.1,8.2,0.8,mel=True,minor=True)
for i,m in enumerate([72,76,79,84]): madd(8.2+i*0.09,glock(m),0.8)
# Ranieri + pizza: Italian-flavoured playful
playful(8.8,14.0,0.85)
for i,m in enumerate([79,83,86]): madd(12.0+i*0.1,glock(m),0.7)
# Vardy hero stinger
madd(14.15,brass([55,59,62,67],1.5,0.03),0.8); madd(14.15,timp(43),0.8)
# factory: sad pad + slow plucks
madd(15.75,pad([57,60,64],2.2,0.3,0.6,1200),1.0)
for i in range(4): madd(15.8+i*0.55,pizz([45,52,48,52][i],0.5),0.6)
# non-league: bouncy, then goal hit
cumbia(17.95,20.0,0.7)
for i,m in enumerate([74,78,81]): madd(19.1+i*0.08,glock(m),0.8)
# the squad: uplifting march
playful(20.05,30.75,0.9)
for t0 in [23.3,26.4,28.2]: madd(t0,glock(84),0.6)
# record run: rising glock per game, brass on the record
for i in range(11): madd(31.0+i*(2.2/11),glock(72+[0,2,4,5,7,9,11,12,14,16,17][i]),0.7)
madd(33.4,brass([60,64,67,72],1.3,0.02),0.8); madd(33.4,timp(36),0.7)
# Christmas: bells
for i,m in enumerate([76,76,76,76,76,76,76,79,72,74,76]): madd(34.75+i*0.17,glock(m,0.8),0.8)
madd(34.7,pad([60,64,67],1.9,0.2,0.5,2000),0.7)
# living room: low tension pad + heartbeat
madd(36.6,pad([45,52,57],5.7,1.0,0.5,900),1.0)
for i in range(8): madd(37.0+i*0.7,heart(),0.55)
madd(42.3,pad([47,54,59],2.0,0.3,0.2,1100),1.0)
for i in range(9): madd(42.4+i*0.2,heart(),0.7)
# 2-2 hit, then champions
madd(44.2,brass([55,59,62],0.9,0.02),0.8)
madd(45.2,brass([60,64,67,72],1.4,0.02),0.9); madd(45.2,timp(36),0.9)
for i,m in enumerate([72,76,79,84,88]): madd(45.25+i*0.08,glock(m),0.8)
playful(46.6,49.4,1.0)
madd(46.75,brass([48,55,60,64,67],3.0,0.02),0.9)
madd(49.2,glock(84,1.0),0.6)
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

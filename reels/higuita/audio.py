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
for t0 in CUTS: add(t0-0.06,swish(),0.5)
# tags / stamps
for t0,f in [(0.25,800),(1.45,1000),(4.35,800),(4.9,1000),(5.3,900),(6.05,1100),(6.3,800),(7.0,1000),(8.5,900),(9.55,800),(10.75,700),
             (11.6,900),(15.25,800),(16.75,1000),(17.4,900),(18.65,1100),(19.0,800),(21.7,900),(22.0,1000),(25.8,900),(26.75,1000),(27.41,800),(28.85,900),(31.2,800),(32.5,900),(35.6,1000)]:
    add(t0,pop(f),0.55)
for t0 in [3.0,10.95,14.3,23.05,30.2]: add(t0,stampfx(),0.7)
# S1 keepy-ups + skin
for k in range(1,5): add(k*0.604,softkick(),0.9)
add(3.25,softkick(),0.9)
# S3 steal + fall
add(8.05,kick(),0.9); add(8.35,thud(),0.9)
# S4 empty net goal
add(10.05,kick(),1.0); add(10.5,net(),1.1); add(10.52,cheer(1.6,0.35))
add(9.5,cheer(1.0,0.12))
# Wembley ambience (warm, low)
add(15.15,crowd(6.4,0.09)); add(21.65,crowd(3.0,0.05))
# Redknapp lob
add(19.6,kick(),1.0)
# S10 dive
add(23.05,swish(),0.6)
# scorpion: real time, replay, close-up
add(24.79,heel(),1.2); add(24.85,gasp(1.0,0.35)); add(24.85,stampfx(),0.4)
add(26.24,heel(),0.9); add(26.91,heel(),1.0)
# S14 Wembley disbelief then joy
add(27.35,gasp(0.7,0.4)); add(27.9,cheer(1.8,0.45))
# offside flag
add(29.85,flagflap(),1.0); add(30.25,ding(1100),0.6)
# 0-0
add(32.55,stampfx(),0.5)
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
# 1990 intro: playful cumbia
cumbia(0.0,4.3)
# dribble -> tension (minor), steal stinger
cumbia(4.3,8.05,0.85,mel=True,minor=True)
for i,m in enumerate([76,72,69,64]): madd(8.05+i*0.11,marimba(m,0.5),0.7)
madd(8.1,timp(33),0.8)
madd(8.3,pad([45,48,52],1.15,0.2,0.4,1300),1.0)
# empty net: sad descending brass "womp"
madd(9.45,pad([40,47,52,55],1.3,0.3,0.3,1200),1.0)
for i,m in enumerate([55,54,53,52]): madd(10.75+i*0.22,brass([m,m-12],0.35 if i<3 else 0.8,0.02),0.55)
# rule card: soft pad, "Not Higuita" glock wink
madd(11.5,pad([48,52,55,59],2.7,0.5,0.6,1500),0.9)
for i,m in enumerate([79,83,86]): madd(14.2+i*0.12,glock(m),0.9)
madd(14.1,pad([43,50,55,59],1.1,0.2,0.3,1600),0.9)
# Wembley night: anthemic pad + slow pulse
madd(15.15,timp(38),0.8); madd(15.15,pad([38,45,50,54,57],3.4,0.6,0.6,1500),1.1)
madd(18.55,pad([43,50,55,59],3.1,0.4,0.4,1500),1.0)
for i in range(int((21.65-15.2)/BT)): madd(15.2+i*BT,pizz([38,45,43,45][i%4],0.4),0.55)
madd(19.6,timp(38),0.6)
# slow-motion suspense: heartbeat + high shimmer
madd(21.65,pad([40,47,52,55],3.2,0.5,0.4,1100),1.0)
for i in range(5): madd(21.7+i*0.62,heart(),0.7); madd(21.88+i*0.62,heart(),0.45)
n=int(1.7*sr); tt=np.arange(n)/sr; f=np.linspace(hz(76),hz(83),n)
madd(23.0,np.sin(np.cumsum(2*np.pi*f/sr))*np.minimum(1,tt/0.3)*np.minimum(1,(1.7-tt)/0.15)*0.06,1.0)
# SCORPION hit
madd(24.79,timp(38),1.1); madd(24.79,brass([50,57,62,66,69],1.0),1.0)
for i,m in enumerate([74,78,81,86]): madd(24.82+i*0.08,glock(m),0.8)
# replays: suspended pads
madd(25.75,pad([43,50,55,57,62],1.6,0.2,0.4,1500),0.9); madd(26.24,glock(86),0.6); madd(26.91,glock(90),0.6)
# crowd joy: triumphant D major
madd(27.9,timp(38),1.0); madd(27.9,brass([50,57,62,66,69],1.9),1.0)
for i in range(int((28.8-27.9)/(BT/2))): madd(27.9+i*BT/2,marimba([74,78,81,86][i%4],0.4),0.45)
# the best part / offside: comedic cumbia
cumbia(28.8,32.45,0.75)
madd(30.2,pizz(31,0.5),1.0); madd(30.45,pizz(30,0.6),1.0)
# 0-0: dry little chord
madd(32.45,pad([43,50,55,59],2.1,0.1,0.5,1600),0.9); madd(32.5,glock(79),0.8); madd(32.7,glock(79),0.7)
# finale: big chord
madd(34.6,timp(38),1.0); madd(34.6,brass([50,57,62,66,69,74],2.7),1.0)
for i,m in enumerate([74,78,81,86,90]): madd(34.65+i*0.09,glock(m),0.8)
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

import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=32.6; N=int(sr*DUR); R=np.random.default_rng(7)
vo,vsr=sf.read('audio/vo.wav')
if vo.ndim>1: vo=vo.mean(1)
vo=np.interp(np.arange(int(len(vo)*sr/vsr))/sr, np.arange(len(vo))/vsr, vo)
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
def wind(d,lvl=1.0,hi=0.02):
    n=int(d*sr); x=lp(R.standard_normal(n),hi); m=1+0.5*lp(R.standard_normal(n),0.0004)*40
    return x*m*fade(n,0.3,0.3)*lvl*3
def hiss(d,lvl=1.0):
    n=int(d*sr); x=hp(lp(R.standard_normal(n),0.4),0.05); e=np.linspace(0.3,1,n)
    return x*e*fade(n,0.05,0.1)*lvl*0.4
def thud(): n=int(0.35*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(70-40*t)*t)*env(n,0.003,0.09)+lp(R.standard_normal(n),0.05)*env(n,0.002,0.05))*0.9
def murmur(d,lvl=1.0):
    n=int(d*sr); out=np.zeros(n); t=np.arange(n)/sr
    for v in range(5):
        f0=R.uniform(110,190); g=np.clip(np.sin(2*np.pi*R.uniform(2,4)*t+R.uniform(0,6)),0,1)
        out+=lp(np.sign(np.sin(2*np.pi*f0*t))*0.3+lp(R.standard_normal(n),0.2),0.08)*g
    return out*fade(n,0.1,0.3)*lvl*0.25
def card_flip(): n=int(0.08*sr); return hp(R.standard_normal(n),0.3)*env(n,0.001,0.015)*0.5
add(0,wind(32.6,0.06)); add(0,crowd(4.3,0.04))
add(3.25,whoosh(0.35,0.3),0.6); add(3.3,hiss(1.05,1.0),1.0)
add(4.3,whoosh(0.6,0.4),0.9); add(4.35,wind(2.0,0.35,0.06),1.0)
add(5.0,whoosh(0.4,0.45),0.7)
add(6.35,wind(2.1,0.12,0.04)); add(8.45,murmur(1.3,1.0))
for i in range(5): add(9.8+i*0.12,card_flip(),1.0); add(9.82+i*0.12,pop(R.uniform(600,900)),0.6)
add(11.35,wind(1.4,0.3,0.06)); add(12.68,thud(),1.0); add(12.7,crowd(1.6,0.3,True))
add(13.5,wind(1.85,0.35,0.06)); add(15.35,wind(2.1,0.12,0.03))
add(17.5,crowd(1.8,0.05)); add(19.3,crowd(3.5,0.28,True))
add(22.8,crowd(4.0,0.12,True)); add(26.85,wind(2.5,0.3,0.06))
add(29.4,crowd(3.2,0.05))
for t0 in [2.1,4.35,6.35,8.45,11.35,13.5,15.35,17.5,19.3,22.8,26.85,29.4]: add(t0-0.15,whoosh(0.3,0.35),0.5)
for t0 in [0.3,1.05,2.95,5.25,6.45,7.0,7.55,10.35,11.45,11.75,12.7,14.0,15.45,16.25,17.65,18.45,21.0,23.4,25.0,26.95,27.8,29.55]: add(t0,pop(R.uniform(700,1100)))
add(19.9,ding(1320),0.9); add(30.6,ding(1760),0.7); add(16.25,ding(990),0.5)
mix=fx*0.5; L=min(len(vo),N); mix[:L]+=vo[:L]
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
print('ok',len(mix)/sr)

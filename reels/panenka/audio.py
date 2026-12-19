import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=37.4; N=int(sr*DUR); R=np.random.default_rng(7)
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
CUTS=[4.95,7.35,10.35,12.05,14.85,17.4,19.7,20.95,22.95,24.45,27.2,29.5,31.7,33.4]
for t0 in CUTS: add(t0-0.15,whoosh(0.3,0.35),0.5)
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
add(21.55,kick(),1.0); add(21.62,whoosh(0.6,0.3),0.6); add(21.9,cheer(1.0,0.3)); add(21.95,pop(600),0.6)
add(23.05,pop(900),0.5); add(23.15,stampfx(),0.7); add(23.35,pop(1000),0.5)
add(25.38,softkick(),1.0); add(25.45,whoosh(1.3,0.12),0.35); add(26.75,net(),1.2); add(26.78,cheer(2.8,0.42)); add(26.8,stampfx(),0.6)
add(27.25,pop(1000),0.6); add(27.6,pop(800),0.6); add(28.0,cheer(1.4,0.28))
add(29.55,card_flip(),1.0); add(30.2,softkick(),1.0); add(30.85,bar_ping(),1.0); add(31.15,cheer(0.6,0.3))
add(31.75,card_flip(),1.0); add(32.3,softkick(),1.0); add(33.2,net(),1.0); add(33.22,cheer(0.5,0.3))
add(33.55,pop(800),0.6); add(34.85,stampfx(),0.7); add(34.95,ding(1760),0.8); add(35.5,pop(1000),0.5); add(36.9,ding(1320),0.5)
mix=fx*0.5; L=min(len(vo),N); mix[:L]+=vo[:L]
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
print('ok',len(mix)/sr)

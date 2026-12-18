import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=42.7; N=int(sr*DUR); R=np.random.default_rng(7)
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
# 1990: boring
add(3.55,kick(),1.0); add(4.55,catch(),1.0)
for k in range(10): add(5.2+k*0.17,tick(),1.0)
add(6.95,pop(700),0.8)
for i in range(4): add(7.0+i*0.12,pop(600+i*120),0.5)
add(7.65,stampfx(),0.8)
for i in range(8): add(10.0+i*0.06,card_flip(),0.8)
add(12.0,card_flip(),1.0); add(12.7,stampfx(),1.0)
add(14.2,stampfx(),1.0); add(14.6,whoosh(0.5,0.4),0.6); add(15.1,whoosh(0.35,0.4),0.7); add(15.45,ding(1100),0.6)
add(15.8,ring(0.75),1.0)
add(17.15,pop(900),0.6)
add(21.15,stampfx(),0.8); add(21.4,stampfx(),0.8)
add(24.15,kick(),1.0); add(24.85,catch(),1.0)
for k in range(9): add(25.3+k*0.15,tick(),1.0)
add(26.8,cheer(1.1,0.25))
add(28.5,kick(),1.0); add(28.78,catch(),1.2); add(28.8,cheer(1.2,0.35))
add(29.25,stampfx(),0.8)
add(32.45,kick(),0.9); add(32.75,net(),1.0); add(32.78,cheer(0.7,0.35)); add(33.1,kick(),0.9); add(33.4,net(),1.0); add(33.42,cheer(0.6,0.4))
add(34.35,kick(),1.0); add(35.15,whistle(0.6),0.9); add(36.95,kick(),1.0)
add(37.97,cheer(4.7,0.35)); add(38.25,stampfx(),0.8)
add(41.95,ding(1760),0.7)
for t0 in [3.2,6.95,9.65,13.9,15.75,20.92,22.42,26.77,27.92,30.02,32.47,34.02,37.97]: add(t0-0.15,whoosh(0.3,0.35),0.5)
for t0 in [0.35,0.6,3.75,4.9,5.95,9.7,9.9,10.4,13.95,16.7,18.8,20.0,22.5,24.1,24.9,25.8,26.8,28.0,30.07,30.6,31.15,34.1,36.0,37.1,38.1,39.8]: add(t0,pop(R.uniform(700,1100)))
mix=fx*0.5; L=min(len(vo),N); mix[:L]+=vo[:L]
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
print('ok',len(mix)/sr)

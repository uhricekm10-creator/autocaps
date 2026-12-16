import numpy as np, soundfile as sf
from scipy.signal import lfilter
sr=48000; DUR=28.6; N=int(sr*DUR); R=np.random.default_rng(7)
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
T=dict(s2=2.7,s3=7.0,s4=11.6,s5=14.2,s6=18.1,s6b=20.7,s7=21.9,s7b=23.4,s8=25.2)
add(0,crowd(1.0,0.06)); add(0.95,splash(1.0,1.0),0.9)
add(1.0,underwater(1.75,0.9)); add(1.1,bubble_burst(1.2,16),0.8)
add(2.7,crowd(4.3,0.08)); add(4.75,beep(0.35),1.0)
for i in range(7): add(4.85+i*0.04+R.uniform(0,0.05),splash(0.6,0.45),0.5)
for k in range(8): add(5.4+k*0.18+R.uniform(0,0.05),stroke_sl(),0.7)
add(7.0,underwater(7.3,1.0))
for t0 in [7.1,8.3,9.5,10.6,12.0,13.0]: add(t0,bubble_burst(0.7,8),0.6)
add(8.87,whoosh(0.4,0.35),0.6); add(9.81,whoosh(0.4,0.35),0.6); add(10.53,whoosh(0.5,0.4),0.7)
add(14.2,crowd(2.4,0.05)); 
for k in range(12): add(14.3+k*0.19,stroke_sl(),0.8)
add(16.55,underwater(1.6,0.9)); add(16.7,bubble_burst(1.0,10),0.6)
add(18.1,crowd(2.6,0.07)); add(20.7,crowd(1.4,0.33,True)); add(20.75,splash(0.5,0.4),0.5)
add(21.9,crowd(1.5,0.05)); add(22.05,whistle(0.7),0.9)
add(23.4,crowd(1.9,0.05)); add(23.4,underwater(1.3,0.5)); add(24.7,splash(0.7,0.6),0.7)
add(25.2,crowd(3.4,0.05))
for t0 in T.values(): add(t0-0.15,whoosh(0.3,0.35),0.5)
for t0 in [2.8,4.15,5.9,8.87,9.81,10.53,11.8,13.15,14.3,15.0,16.65,17.1,18.4,20.8,22.1,23.5,26.3]: add(t0,pop(R.uniform(700,1100)))
add(18.2,ding(1320),0.9); add(26.85,ding(1760),0.6)
mix=fx*0.5; L=min(len(vo),N); mix[:L]+=vo[:L]
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)
print('ok',len(mix)/sr)

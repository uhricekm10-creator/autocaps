import numpy as np, soundfile as sf
sr=48000; DUR=31.0; N=int(sr*DUR); R=np.random.default_rng(1)
vo,vsr=sf.read('audio/vo.wav')
from math import gcd
# resample vo 24k->48k
vo=np.interp(np.arange(int(len(vo)*sr/vsr))/sr, np.arange(len(vo))/vsr, vo)
fx=np.zeros(N)
def lp(x,a):  # one-pole lowpass
    y=np.zeros_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def add(t,x,g=1.0):
    i=int(t*sr); n=min(len(x),N-i)
    if n>0: fx[i:i+n]+=x[:n]*g
def env(n,a,d): t=np.arange(n)/sr; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def step(): n=int(0.09*sr); return lp(R.standard_normal(n),0.15)*env(n,0.002,0.02)*0.9
def whoosh(d=0.35,hi=0.25):
    n=int(d*sr); x=R.standard_normal(n); a=np.linspace(0.03,hi,n); y=np.zeros(n); s=0
    for i in range(n): s+=a[i]*(x[i]-s); y[i]=s
    return y*np.sin(np.pi*np.arange(n)/n)**2*0.7
def thud(): n=int(0.35*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*(70-40*t)*t)*env(n,0.003,0.09)+lp(R.standard_normal(n),0.05)*env(n,0.002,0.05))*0.9
def pop(f=900): n=int(0.12*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*f*t*(1+2*t))*env(n,0.002,0.03)*0.35
def ding(f=1320): n=int(1.2*sr); t=np.arange(n)/sr; return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.01*t)+0.25*np.sin(2*np.pi*f*3.02*t))*env(n,0.002,0.35)*0.22
def tick(): n=int(0.03*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*2200*t)*env(n,0.001,0.006)*0.25
def crowd(d,level=1.0,cheer=False):
    n=int(d*sr); x=lp(R.standard_normal(n),0.08 if not cheer else 0.2)
    m=1+0.3*lp(R.standard_normal(n),0.0005)*30
    e=np.minimum(1,np.arange(n)/(0.3*sr))*np.minimum(1,(n-np.arange(n))/(0.4*sr))
    return x*m*e*level
def laugh(d):
    n=int(d*sr); out=np.zeros(n)
    for v in range(7):
        f0=R.uniform(160,320); rate=R.uniform(6,8.5); ph=R.uniform(0,1)
        t=np.arange(n)/sr; g=np.clip(np.sin(2*np.pi*rate*t+ph*6),0,1)**2
        voice=lp(R.standard_normal(n),0.25)*0.6+np.sign(np.sin(2*np.pi*f0*t*(1-0.08*((t*rate)%1))))*0.2
        out+=lp(voice,0.3)*g*R.uniform(0.5,1)
    e=np.minimum(1,np.arange(n)/(0.1*sr))*np.minimum(1,(n-np.arange(n))/(0.3*sr))
    return out*e*0.18
# ambience
add(0,crowd(3.15,0.05)); add(3.15,crowd(7.25,0.06)); add(10.4,laugh(1.5),1.0); add(10.4,crowd(1.4,0.05))
add(18.85,crowd(2.1,0.05)); add(20.85,crowd(2.4,0.25,True)); add(23.15,crowd(4.3,0.05))
for t in np.arange(0.05,1.95,0.21): add(t,step(),0.8)
for t in np.arange(5.45,6.2,0.17): add(t,step(),0.6)
for t in np.arange(7.3,7.95,0.17): add(t,step(),0.6)
for t in [2.82,6.18,7.93,19.93]: add(t,whoosh(0.45,0.3),0.9)
add(7.95,whoosh(1.9,0.12),0.6)
for t in [3.15,5.42,7.28,10.4,11.78,17.12,18.85,19.82,23.15,27.45]: add(t-0.12,whoosh(0.3,0.35),0.55)
for t in [7.05,9.9,20.85]: add(t,thud(),1.0)
for t in [2.2,3.2,4.35,5.5,6.45,8.55,11.85,12.2,13.3,14.6,16.2,17.3,17.9,19.05,20.05,22.0,23.2,24.4,28.2]: add(t,pop(R.uniform(700,1100)))
add(21.45,ding(1320),1.0); add(29.85,ding(1760),0.8); add(16.2,ding(990),0.6)
for i in range(28): add(24.55+i*(1.15/28),tick())
def shutter():
    n=int(0.08*sr); x=R.standard_normal(n)*env(n,0.001,0.01); y=np.zeros(n); y[int(0.035*sr):]+=R.standard_normal(n-int(0.035*sr))*env(n-int(0.035*sr),0.001,0.008); return (x+y)*0.5
for t in [8.9,20.4]: add(t,shutter())
add(21.0,whoosh(0.3,0.4),0.5)
mix=fx*0.5; mix[:len(vo)]+=vo[:N]*1.0
mix/=max(1e-6,np.abs(mix).max())/0.9
sf.write('audio/mix.wav',np.stack([mix,mix],1),sr)

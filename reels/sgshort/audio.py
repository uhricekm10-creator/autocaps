import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
sr=48000; C=json.load(open('cuts.json')); DUR=C['dur']; N=int(sr*DUR); R=np.random.default_rng(5)
def lp(x,f): return sosfilt(butter(4,f,fs=sr,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,btype='high',fs=sr,output='sos'),x)
def env(n,a,d): t=np.arange(n)/sr; return np.minimum(1,t/a)*np.exp(-t/d)
def put(b,t,x,g=1):
    i=int(t*sr); n=min(len(x),N-i); 
    if n>0: b[i:i+n]+=x[:n]*g
m=np.zeros(N); fx=np.zeros(N); bpm=124; b=60/bpm
def hz(k): return 440*2**((k-69)/12)
prog=[45,41,48,43]
for i in range(int(DUR/b)+1):
    t0=i*b; bar=(i//4)%4; root=prog[bar]
    n=int(0.3*sr); tt=np.arange(n)/sr; put(m,t0,np.sin(2*np.pi*(120-70*tt)*tt)*env(n,0.002,0.09)*0.7)  # kick
    if i%2==1: put(m,t0,hp(R.standard_normal(int(0.18*sr)),1500)*env(int(0.18*sr),0.001,0.05)*0.25)  # clap
    for h in (0.5,): put(m,t0+b*h,hp(R.standard_normal(int(0.05*sr)),7000)*env(int(0.05*sr),0.001,0.012)*0.18)
    n=int(b*0.9*sr); tt=np.arange(n)/sr; f=hz(root-12); put(m,t0,lp(np.sign(np.sin(2*np.pi*f*tt))*0.5,500)*env(n,0.005,0.25)*0.35)  # bass
    for k,off in enumerate([0,3,7]):
        f=hz(root+12+off); n=int(b*0.5*sr); tt=np.arange(n)/sr; put(m,t0+b*0.5*(i%2),np.sin(2*np.pi*f*tt)*env(n,0.003,0.12)*0.06)
def whoosh():
    n=int(0.45*sr); t=np.arange(n)/sr; return lp(R.standard_normal(n),3000)*np.sin(np.pi*t/t[-1])**3*0.35
def hit():
    n=int(0.6*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(60-25*t)*t)*env(n,0.003,0.2)*0.8
for c in C['cuts'][1:]: put(fx,c-0.3,whoosh())
put(fx,0,hit()); put(fx,C['cuts'][11],hit())
mix=m*0.8+fx; mix[:int(0.02*sr)]*=np.linspace(0,1,int(0.02*sr)); mix[-int(0.6*sr):]*=np.linspace(1,0,int(0.6*sr))
mix/=np.abs(mix).max()/0.9; sf.write('audio/mix.wav',np.stack([mix,mix],1),sr); print('ok')

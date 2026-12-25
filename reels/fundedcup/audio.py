import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
sr=48000; DUR=32.0; N=int(sr*DUR); R=np.random.default_rng(3)
L=json.load(open('audio/lines.json'))
vo,vsr=sf.read('audio/vo.wav'); vo=resample_poly(vo,2,1)
def lp(x,f): return sosfilt(butter(4,f,fs=sr,output='sos'),x)
def env(n,a,d): t=np.arange(n)/sr; return np.minimum(1,t/a)*np.exp(-t/d)
def put(b,t,x,g=1):
    i=int(t*sr); n=min(len(x),N-i); b[i:i+n]+=x[:n]*g
def whoosh():
    n=int(0.4*sr); t=np.arange(n)/sr; return lp(R.standard_normal(n),2500)*np.sin(np.pi*t/t[-1])**3*0.12
def stamp():
    n=int(0.4*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*(90-50*t)*t)*env(n,0.003,0.08)*0.8+np.sin(2*np.pi*900*t*(1+2*t))*env(n,0.002,0.03)*0.25
def tick():
    n=int(0.06*sr); t=np.arange(n)/sr; return np.sin(2*np.pi*1500*t)*env(n,0.001,0.012)*0.18
fx=np.zeros(N); mus=np.zeros(N)
cuts=[L[k]['t0'] for k in ['ars','bri','liv','mci','mun','cta','end']]
for c in cuts: put(fx,max(0,c-0.25),whoosh())
for k in ['ars','bri','liv','mci','mun']:
    rt=L[k]['t1']-0.42; put(fx,rt,stamp())
    for j in range(3): put(fx,L[k]['t0']+0.6+j*0.7,tick())
# soft music: 100 bpm, minor pad + light kick/hat
bpm=100; b=60/bpm; t=np.arange(N)/sr
ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]
for i in range(int(DUR/(4*b))+1):
    for m in ch[i%4]:
        f=440*2**((m-69)/12); s=int(i*4*b*sr); n=min(int(4*b*sr),N-s)
        if n<=0: continue
        tt=np.arange(n)/sr; mus[s:s+n]+=(np.sin(2*np.pi*f*tt)+0.3*np.sin(4*np.pi*f*tt))*np.minimum(1,tt/0.4)*np.minimum(1,(n/sr-tt)/0.4)*0.05
for i in range(int(DUR/b)):
    n=int(0.25*sr); tt=np.arange(n)/sr; put(mus,i*b,np.sin(2*np.pi*(110-60*tt)*tt)*env(n,0.003,0.07)*0.35)
    put(mus,i*b+b/2,lp(R.standard_normal(int(0.05*sr)),9000)*env(int(0.05*sr),0.001,0.01)*0.06)
mus=lp(mus,6000)
v=np.zeros(N); v[:min(N,len(vo))]=vo[:N]
duck=np.convolve((np.abs(v)>0.02).astype(float),np.ones(int(0.2*sr))/(0.2*sr),'same'); mus*=1-0.45*np.minimum(1,duck*3)
mix=v*1.0+fx+mus*0.55
fade=np.ones(N); fade[-int(0.8*sr):]=np.linspace(1,0,int(0.8*sr)); mix*=fade
mix/=max(1,np.abs(mix).max()/0.95); sf.write('audio/mix.wav',np.stack([mix,mix],1),sr); print('ok')

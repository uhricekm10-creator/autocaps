import subprocess, os
F='/home/user/autocaps/reels/fundedcup/web/Anton.ttf'
rows=[l.rstrip('\n').split('|') for l in open('cuts.txt') if l.strip()]
segs=[]
for i,(v,ss,d,l1,l2) in enumerate(rows,1):
    n=f'seg/{i:02d}'; open(n+'_1.txt','w').write(l1); open(n+'_2.txt','w').write(l2)
    A="if(lt(t,0.15),t/0.15,1)"
    zoom=f"scale=-2:900,crop=1080:900,eq=contrast=1.05:saturation=1.12,unsharp=5:5:0.6"
    fc=(f"[0]fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:2,eq=brightness=-0.18[bg];[b]{zoom}[fg];[bg][fg]overlay=0:560"
        f",drawtext=fontfile={F}:textfile={n}_1.txt:fontsize=104:fontcolor=white:borderw=8:bordercolor=black:x=(w-tw)/2:y=250:alpha='{A}'"
        +(f",drawtext=fontfile={F}:textfile={n}_2.txt:fontsize=104:fontcolor=0xFFD23F:borderw=8:bordercolor=black:x=(w-tw)/2:y=375:alpha='{A}'" if l2 else ''))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',ss,'-t',d,'-i',f'v{v}.mp4','-filter_complex',fc,'-an','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p',n+'.mp4'],check=True,stdin=subprocess.DEVNULL)
    segs.append((n+'.mp4',float(d)))
open('list.txt','w').write(''.join(f"file '{s}'\n" for s,_ in segs))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','list.txt','-c','copy','joined.mp4'],check=True)
import json; t=0; cuts=[]
for _,d in segs: cuts.append(t); t+=d
json.dump({'cuts':cuts,'dur':t},open('cuts.json','w')); print(t)

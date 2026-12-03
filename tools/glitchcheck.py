# usage: python3 glitchcheck.py <video.mp4>  -> prints (frame, diff prev, diff next, diff prev-next) for isolated glitch frames
import subprocess, numpy as np, sys
raw=subprocess.check_output(["ffmpeg","-loglevel","error","-i",sys.argv[1],"-vf","scale=108:192,format=gray","-f","rawvideo","-"])
fr=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(float)
# tiled frame: row 0..38 strongly correlates with row 38..76 shifted? simpler: spike vs neighbours
d=[np.abs(fr[i]-fr[i-1]).mean() for i in range(1,len(fr))]
out=[]
for i in range(1,len(fr)-1):
    a=np.abs(fr[i]-fr[i-1]).mean(); b=np.abs(fr[i]-fr[i+1]).mean(); c=np.abs(fr[i-1]-fr[i+1]).mean()
    if a>6 and b>6 and c<a*0.5: out.append((i,round(a,1),round(b,1),round(c,1)))
print(sys.argv[1], len(fr), out)

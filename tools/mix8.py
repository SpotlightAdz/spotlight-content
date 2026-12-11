#!/usr/bin/env python3
"""Soundtrack v8 (11 Dec 2026): voice + REAL recorded CC0 SFX (sfx/cc0-library), optional music, rules from
skills/DIRECTION.md section 6 (sound skills: add-sound craft, real-sfx, thisisfaizi, kmilo).
- per-type peak targets (hit -4, whoosh -9, riser -12, click/pop -14, ambience -24 dBFS)
- placement by measured point: 'arrival' (first 60 ms within 6 dB of peak) for hits/whooshes/pops, 'end' for risers
- repeats varied +-1..3 semitones and +-1.5 dB; SFX ducked ~9 dB under the voice; music (if any) 18-20 dB under the
  voice and ducked a further 8 dB while it speaks (attack 30 ms, release 400 ms)
- master: -14 LUFS, true peak <= -1 dBTP (4x oversampled check)
usage: mix8.py <id> <events.json> [--music file.wav] [--vo path]   -> remotion/public/vo/<id>_mix.wav
events: [{"t": seconds, "sfx": "whoosh-short", "type": "whoosh", "db": 0}]
"""
import sys, json, os, subprocess, random
import numpy as np
from scipy import signal
import pyloudnorm as pyln
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
LIB = f"{H}/sfx/cc0-library/sfx"
PEAK = {"hit": -4, "whoosh": -9, "riser": -12, "click": -14, "pop": -14, "ui": -14, "ambience": -24}
rid, evf = sys.argv[1], sys.argv[2]
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
def load(p, mono=True):
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", p, "-f", "f32le", "-ac", "1" if mono else "2", "-ar", str(SR), "-"])
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    return x if mono else x.reshape(-1, 2)
vo = load(arg("--vo") or f"{H}/vo6/{rid}_f.wav")
J = json.load(open(f"{H}/remotion/src/reels/{rid}.json")); total = J["total"]
N = int((total + 0.5) * SR); out = np.zeros(N); sfx = np.zeros(N)
lead = 0.0
out[:len(vo)] += vo[:N]
# voice envelope (for ducking)
env = np.abs(signal.lfilter(*signal.butter(2, 8 / (SR / 2)), np.abs(np.pad(vo, (0, max(0, N - len(vo))))[:N])))
speech = (env > env.max() * 0.06).astype(float)
def smooth(g, a, r):
    y = np.empty_like(g); v = g[0]; ka = np.exp(-1 / (a * SR)); kr = np.exp(-1 / (r * SR))
    for i, x in enumerate(g):
        k = ka if x > v else kr; v = k * v + (1 - k) * x; y[i] = v
    return y
duck = smooth(speech[::48], 0.03, 0.4).repeat(48)[:N]; duck = np.pad(duck, (0, N - len(duck)))
used = {}
rng = random.Random(7)
for e in json.load(open(evf)):
    x = load(f"{LIB}/{e['sfx']}.wav")
    n = used.get(e["sfx"], 0); used[e["sfx"]] = n + 1
    if n:  # vary repeats
        semi = rng.choice([-3, -2, -1, 1, 2, 3]) * 0.5
        x = signal.resample(x, int(len(x) / (2 ** (semi / 12))))
    pk = np.max(np.abs(x)) + 1e-9
    x = x / pk * 10 ** ((PEAK.get(e.get("type", "ui"), -14) + e.get("db", 0) + (rng.uniform(-1.5, 1.5) if n else 0)) / 20)
    a = np.abs(x)
    if e.get("type") == "riser":
        off = int(np.argmax(a))           # riser: its peak lands on t
    else:
        thr = a.max() * 10 ** (-6 / 20)   # arrival: first sample within 6 dB of peak
        off = int(np.argmax(a >= thr))
    s0 = int(e["t"] * SR) - off
    if s0 < 0: x = x[-s0:]; s0 = 0
    seg = x[: max(0, N - s0)]
    sfx[s0:s0 + len(seg)] += seg
sfx *= 1 - 0.65 * duck   # ~ -9 dB under speech
mix = out + sfx
mus = arg("--music")
if mus:
    m = load(mus)[:N]; m = np.pad(m, (0, N - len(m)))
    lv = pyln.Meter(SR); vl = lv.integrated_loudness(vo); ml = lv.integrated_loudness(m + 1e-9)
    m *= 10 ** ((vl - 19 - ml) / 20) * (1 - 0.6 * duck)
    mix += m
import pedalboard as pb
meter = pyln.Meter(SR)
st2 = lambda m: np.stack([m, m], 1)   # measure as the stereo file we ship (dual-mono reads +3 LU vs mono)
for _ in range(4):  # limiter + loudness until -14 LUFS with true peak <= -1 dBTP
    mix = mix * 10 ** ((-14.0 - meter.integrated_loudness(st2(mix))) / 20)
    tp = np.max(np.abs(signal.resample_poly(mix, 4, 1)))
    if tp <= 10 ** (-1.1 / 20): break
    mix = pb.Pedalboard([pb.Limiter(threshold_db=-3.0, release_ms=80)])(mix.astype(np.float32)[None, :], SR)[0].astype(np.float64)
st = np.stack([mix, mix], 1).astype(np.float32)
o = f"{H}/remotion/public/vo/{rid}_mix.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", o], input=st.tobytes(), check=True)
print("ok", rid, "LUFS (stereo)", round(meter.integrated_loudness(st2(mix)), 2), "tp dBFS", round(20 * np.log10(np.max(np.abs(signal.resample_poly(mix, 4, 1)))), 2), "events", sum(used.values()))

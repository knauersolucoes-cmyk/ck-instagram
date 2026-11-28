# Trilha própria (sintetizada, sem direitos de terceiros) para os Reels da CK.
# Uso: python3 trilha.py segundos saida.wav
import sys, numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, lfilter
dur, out = float(sys.argv[1]), sys.argv[2]
SR, BPM = 44100, 104
beat = 60 / BPM; n = int(SR * dur); t = np.arange(n) / SR
mix = np.zeros(n)
def nota(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, fc): b, a = butter(2, fc / (SR / 2)); return lfilter(b, a, x)
def env(L, a=0.01, r=0.3):
    e = np.ones(L); A = min(int(a * SR), L); R = min(int(r * SR), L)
    e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e
prog = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]]  # Cmaj7 Am7 Fmaj7 G
compasso = 4 * beat
for k in range(int(dur / compasso) + 1):
    ini = int(k * compasso * SR); L = min(int(compasso * SR), n - ini)
    if L <= 0: break
    tt = np.arange(L) / SR; ac = prog[k % 4]
    pad = sum(np.sin(2*np.pi*nota(m)*tt) + 0.3*np.sin(2*np.pi*nota(m)*2.003*tt) for m in ac) / 4
    mix[ini:ini+L] += 0.18 * pad * env(L, 0.4, 0.6)
    for b in range(4):  # baixo
        s = ini + int(b * beat * SR); Lb = min(int(beat * SR * 0.9), n - s)
        if Lb > 0: tb = np.arange(Lb)/SR; mix[s:s+Lb] += 0.22*np.sin(2*np.pi*nota(ac[0]-24)*tb)*env(Lb, 0.005, 0.25)
    for e in range(8):  # arpejo
        s = ini + int(e * beat / 2 * SR); Le = min(int(beat / 2 * SR), n - s)
        if Le > 0: te = np.arange(Le)/SR; m = ac[[0,1,2,3,2,1,2,3][e]] + 12; mix[s:s+Le] += 0.07*np.sin(2*np.pi*nota(m)*te)*np.exp(-te*7)
for b in range(int(dur / beat)):  # bumbo e chimbal leves
    s = int(b * beat * SR); L = min(int(0.25 * SR), n - s)
    if L <= 0: break
    tk = np.arange(L)/SR; mix[s:s+L] += 0.35*np.sin(2*np.pi*(55+70*np.exp(-tk*30))*tk)*np.exp(-tk*14)
    h = s + int(beat/2*SR); Lh = min(int(0.05*SR), n - h)
    if Lh > 0: mix[h:h+Lh] += 0.04*np.random.default_rng(b).standard_normal(Lh)*np.exp(-np.arange(Lh)/SR*80)
mix = lp(mix, 9000)
f = int(1.5 * SR); mix[:int(0.3*SR)] *= np.linspace(0, 1, int(0.3*SR)); mix[-f:] *= np.linspace(1, 0, f)
mix = mix / np.max(np.abs(mix)) * 0.8
st = np.stack([mix, np.roll(mix, 220)], 1)
w.write(out, SR, (st * 32767).astype(np.int16))

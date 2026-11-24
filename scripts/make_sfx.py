"""Synthesize every sound effect and music bed used by the six shorts.

All sounds are generated from scratch (no third-party samples), so there are
no licensing questions. Output: public/sfx/*.wav and public/music/*.wav
Run: python3 scripts/make_sfx.py
"""
import os
import wave

import numpy as np

SR = 44100
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=0.1, shape=1.0):
    """Attack / exponential-ish release envelope over n samples."""
    x = np.ones(n)
    na = max(1, int(a * SR))
    na = min(na, n)
    x[:na] = np.linspace(0, 1, na)
    rel = np.linspace(1, 0, n - na) ** shape if n > na else np.array([])
    x[na:] = rel
    return x


def sweep(f0, f1, d, wave_fn=np.sin, curve="exp"):
    tt = t(d)
    if curve == "exp":
        f = f0 * (f1 / f0) ** (tt / d)
    else:
        f = f0 + (f1 - f0) * (tt / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return wave_fn(ph)


def saw(ph):
    return 2 * ((ph / (2 * np.pi)) % 1) - 1


def square(ph):
    return np.sign(np.sin(ph))


def tri(ph):
    return 2 * np.abs(saw(ph)) - 1


def noise(d):
    return rng.uniform(-1, 1, int(SR * d))


def lowpass(x, cutoff):
    """One-pole low-pass. cutoff can be scalar or per-sample array."""
    c = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = 1 - np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a[i] * (x[i] - acc)
        y[i] = acc
    return y


def highpass(x, cutoff):
    return x - lowpass(x, cutoff)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def pad(x, d):
    out = np.zeros(int(SR * d))
    out[: min(len(x), len(out))] = x[: len(out)]
    return out


def mix(*parts):
    n = max(len(p) for p in parts)
    out = np.zeros(n)
    for p in parts:
        out[: len(p)] += p
    return out


def at(x, offset, total):
    out = np.zeros(int(SR * total))
    s = int(offset * SR)
    if s >= len(out):
        return out
    e = min(len(out), s + len(x))
    out[s:e] += x[: e - s]
    return out


def save(name, x, folder="sfx", peak=0.9):
    path = os.path.join(ROOT, folder)
    os.makedirs(path, exist_ok=True)
    x = norm(x, peak)
    data = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(os.path.join(path, name + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


# ---------------------------------------------------------------- spy sfx
def tick():
    n = noise(0.03) * env(int(0.03 * SR), 0.0005, 0.03, 3)
    return highpass(n, 3000) + 0.3 * np.sin(2 * np.pi * 2500 * t(0.03)) * env(int(0.03 * SR), 0.0005, 0.03, 4)


def heartbeat():
    def thump(d=0.18, f=55):
        return sweep(f * 1.6, f, d) * env(int(d * SR), 0.003, d, 2.5)

    return mix(at(thump(), 0, 0.7), at(thump(0.16, 50) * 0.7, 0.22, 0.7))


def bass_hit():
    d = 1.6
    body = sweep(90, 32, d) * env(int(d * SR), 0.002, d, 2.2)
    click = lowpass(noise(0.05), 2500) * env(int(0.05 * SR), 0.0005, 0.05, 2)
    return mix(body, click * 0.5)


def whoosh(d=0.7, up=True):
    n = noise(d)
    tt = t(d)
    c = 400 + 4000 * (np.sin(np.pi * tt / d) ** 2)
    return lowpass(n, c) * np.sin(np.pi * tt / d) ** 1.5


def beep(f=1800, d=0.12):
    return np.sin(2 * np.pi * f * t(d)) * env(int(d * SR), 0.002, d, 0.3)


def alarm():
    d = 0.9
    tt = t(d)
    f = 900 + 300 * square(2 * np.pi * 6 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return square(ph) * 0.4 * env(int(d * SR), 0.005, d, 0.4)


def scan():
    d = 1.0
    base = sweep(600, 2400, d, tri, "lin") * 0.5
    blips = sum(at(beep(2600, 0.05), o, d) for o in (0.15, 0.4, 0.65, 0.9 - 0.05))
    return mix(base * env(int(d * SR), 0.01, d, 0.5), blips)


def snip():
    a = highpass(noise(0.05), 4000) * env(int(0.05 * SR), 0.0005, 0.05, 3)
    b = np.sin(2 * np.pi * 3200 * t(0.05)) * env(int(0.05 * SR), 0.0005, 0.05, 5)
    return mix(a, b * 0.5, at(a * 0.6, 0.06, 0.15))


def record_scratch():
    d = 0.6
    tt = t(d)
    f = 300 + 900 * np.abs(np.sin(2 * np.pi * 3.5 * tt))
    c = lowpass(noise(d), f * 2)
    tone = saw(2 * np.pi * np.cumsum(f) / SR) * 0.25
    return (c + tone) * env(int(d * SR), 0.005, d, 1.2)


def zap():
    d = 0.4
    return sweep(2400, 120, d, saw) * env(int(d * SR), 0.002, d, 1.5) * 0.6


def grapple_zip():
    d = 0.9
    s = sweep(300, 1600, d, saw, "lin")
    s *= 0.5 + 0.5 * square(2 * np.pi * 40 * t(d))
    clunk = at(bass_hit()[: int(0.25 * SR)], d - 0.05, d + 0.3)
    return mix(lowpass(s, 3000) * env(int(d * SR), 0.01, d, 0.3) * 0.5, clunk)


def smoke_puff():
    d = 1.4
    n = lowpass(noise(d), np.linspace(3000, 300, int(d * SR)))
    return n * env(int(d * SR), 0.02, d, 1.6)


def click():
    a = highpass(noise(0.012), 2000) * env(int(0.012 * SR), 0.0003, 0.012, 2)
    return mix(a, at(a * 0.7, 0.045, 0.08))


def door_bell():
    d = 1.4
    tt = t(d)
    tone = lambda f: np.sin(2 * np.pi * f * tt) * np.exp(-tt * 3)
    return mix(tone(1320) + 0.5 * tone(2640) + 0.3 * tone(1980))


def sting():
    d = 2.2
    tt = t(d)
    notes = [55, 65.4, 77.8, 110, 155.6]  # A minor-ish with tension
    s = sum(saw(2 * np.pi * f * tt * (1 + 0.003 * k)) for k, f in enumerate(notes))
    s = lowpass(s, np.linspace(4000, 600, len(tt)))
    return mix(s * env(len(tt), 0.01, d, 1.2), bass_hit())


def glitch():
    d = 0.5
    out = np.zeros(int(d * SR))
    for k in range(8):
        seg = square(2 * np.pi * rng.uniform(200, 3000) * t(0.04)) * 0.5
        out = mix(out, at(seg, k * 0.06, d))
    return out * env(len(out), 0.001, d, 0.8)


def explosion():
    d = 2.5
    n = lowpass(noise(d), np.linspace(5000, 150, int(d * SR)))
    return mix(n * env(int(d * SR), 0.002, d, 1.8), bass_hit() * 0.8)


def rain(d=6.0):
    n = highpass(lowpass(noise(d), 6000), 800)
    drops = sum(at(highpass(noise(0.01), 3000) * 0.4, o, d) for o in rng.uniform(0, d - 0.02, 120))
    fade = np.minimum(1, np.minimum(t(d) / 0.5, (d - t(d)) / 0.8))
    return (n * 0.25 + drops) * fade


# --------------------------------------------------------------- kids sfx
def boing():
    d = 0.6
    tt = t(d)
    f = 220 * (1 + 0.6 * np.exp(-tt * 6) * np.sin(2 * np.pi * 14 * tt)) * (1 + tt * 1.5)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.003, d, 1.3)


def slide(f0, f1, d=0.9):
    tt = t(d)
    vib = 1 + 0.015 * np.sin(2 * np.pi * 7 * tt)
    s = sweep(f0, f1, d, lambda p: np.sin(p) + 0.2 * np.sin(2 * p))
    s2 = np.interp(np.cumsum(vib) / vib.sum() * len(s), np.arange(len(s)), s)
    return s2 * env(len(tt), 0.03, d, 0.5)


def pop():
    d = 0.12
    return mix(sweep(1200, 300, d) * env(int(d * SR), 0.001, d, 3),
               highpass(noise(0.03), 2000) * env(int(0.03 * SR), 0.0005, 0.03, 2) * 0.6)


def bonk():
    d = 0.35
    tt = t(d)
    s = np.sin(2 * np.pi * 520 * tt) + 0.6 * np.sin(2 * np.pi * 1310 * tt) + 0.3 * np.sin(2 * np.pi * 2070 * tt)
    return s * np.exp(-tt * 18)


def splat():
    d = 0.4
    n = lowpass(noise(d), np.linspace(2500, 200, int(d * SR)))
    return mix(n * env(int(d * SR), 0.001, d, 2), sweep(200, 60, 0.2) * env(int(0.2 * SR), 0.001, 0.2, 2) * 0.7)


def crash():
    d = 1.4
    parts = [bonk() * 0.7]
    for k in range(10):
        parts.append(at(bonk() * rng.uniform(0.2, 0.6), rng.uniform(0, 0.6), d))
    n = highpass(noise(d), 1500) * env(int(d * SR), 0.001, d, 2.5) * 0.5
    return mix(*parts, n)


def twang():
    d = 1.0
    tt = t(d)
    f = 110 * (1 + 0.04 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 2))
    s = saw(2 * np.pi * np.cumsum(f) / SR)
    return lowpass(s, np.linspace(5000, 400, len(tt))) * np.exp(-tt * 3)


def burp(d=0.6, f=85, rough=0.6):
    tt = t(d)
    fq = f * (1 + 0.15 * np.sin(2 * np.pi * 3 * tt)) * (1 - 0.25 * tt / d)
    fq = fq * (1 + rough * 0.3 * rng.uniform(-1, 1, len(tt)))
    s = saw(2 * np.pi * np.cumsum(fq) / SR)
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 18 * tt + rng.uniform(0, 1, len(tt)) * 0.5))
    s = lowpass(s * am, 900 + 500 * np.sin(np.pi * tt / d))
    return s * env(len(tt), 0.03, d, 0.7)


def fizz(d=1.5):
    n = highpass(noise(d), 5000)
    crackle = sum(at(highpass(noise(0.004), 4000), o, d) for o in rng.uniform(0, d - 0.01, 200))
    return (n * 0.3 + crackle) * env(int(d * SR), 0.05, d, 0.8)


def glug():
    d = 1.2
    out = np.zeros(int(d * SR))
    for k in range(4):
        g = sweep(180, 420, 0.16) * env(int(0.16 * SR), 0.01, 0.16, 1.5)
        out = mix(out, at(g, k * 0.28, d))
    return out


def sad_trombone():
    d = 2.4
    notes = [(293.7, 0.45), (277.2, 0.45), (261.6, 0.45), (246.9, 1.05)]
    out = []
    for i, (f, nd) in enumerate(notes):
        tt = t(nd)
        vib = 1 + (0.03 * np.sin(2 * np.pi * 6 * tt) if i == 3 else 0)
        s = saw(2 * np.pi * np.cumsum(f * vib) / SR)
        out.append(lowpass(s, 1400) * env(len(tt), 0.03, nd, 0.6))
    return np.concatenate(out)


def yippee():
    d = 1.1
    notes = [523, 659, 784, 1047, 1319]
    out = np.zeros(int(d * SR))
    for k, f in enumerate(notes):
        tt = t(0.35)
        s = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 8)
        out = mix(out, at(s, k * 0.09, d))
    return out


def drumroll(d=1.6):
    out = np.zeros(int(d * SR))
    k = 0
    o = 0.0
    while o < d - 0.03:
        hit = lowpass(noise(0.03), 3000) * env(int(0.03 * SR), 0.0005, 0.03, 2) * (0.4 + 0.6 * o / d)
        out = mix(out, at(hit, o, d))
        o += 0.035
        k += 1
    return mix(out, at(bonk() * 0.8, d - 0.05, d + 0.4))


def ding():
    d = 1.5
    tt = t(d)
    return (np.sin(2 * np.pi * 1568 * tt) + 0.4 * np.sin(2 * np.pi * 3136 * tt)) * np.exp(-tt * 4)


def wobble():
    d = 1.2
    tt = t(d)
    f = 300 + 80 * np.sin(2 * np.pi * 7 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.02, d, 0.6) * 0.7


def cartoon_boom():
    return mix(explosion(), at(slide(900, 200, 0.8) * 0.4, 0.0, 2.5))


def twinkle():
    d = 1.2
    out = np.zeros(int(d * SR))
    for k, f in enumerate([2093, 2637, 3136, 2637, 3520]):
        tt = t(0.3)
        out = mix(out, at(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 10), k * 0.14, d))
    return out


def honk():
    d = 0.4
    s = square(2 * np.pi * 330 * t(d)) + square(2 * np.pi * 415 * t(d))
    return lowpass(s, 1500) * env(int(d * SR), 0.01, d, 0.3)


# -------------------------------------------------------------- music beds
def spy_bed(d=40.0, bpm=118):
    beat = 60 / bpm
    total = np.zeros(int(d * SR))
    # bass ostinato (A minor, surf-spy figure)
    figure = [55, 55, 65.41, 55, 73.42, 55, 69.3, 65.41]
    step = beat / 2
    k = 0
    o = 0.0
    while o < d:
        f = figure[k % len(figure)]
        nd = step * 0.9
        tt = t(nd)
        s = saw(2 * np.pi * f * tt) + 0.5 * square(2 * np.pi * f * 2 * tt)
        s = lowpass(s, 700) * env(len(tt), 0.005, nd, 1.4)
        total = mix(total, at(s * 0.55, o, d))[: len(total)]
        o += step
        k += 1
    # hi-hat ticks on 8ths, accents on beat
    o = 0.0
    k = 0
    hat = highpass(noise(0.04), 6000) * env(int(0.04 * SR), 0.0005, 0.04, 3)
    while o < d:
        total = mix(total, at(hat * (0.35 if k % 2 == 0 else 0.18), o, d))[: len(total)]
        o += step
        k += 1
    # kick on 1 and 3
    kick = sweep(120, 40, 0.25) * env(int(0.25 * SR), 0.002, 0.25, 2)
    o = 0.0
    while o < d:
        total = mix(total, at(kick * 0.7, o, d))[: len(total)]
        o += beat * 2
    # dark pad
    tt = t(d)
    pad_ = sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.2 * tt)) for f in (110, 130.8, 164.8))
    pad_ *= 0.08 * (0.6 + 0.4 * np.sin(2 * np.pi * tt / 8))
    total += pad_
    fade = np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 1.5))
    return total * fade


def kids_bed(d=40.0, bpm=132):
    beat = 60 / bpm
    total = np.zeros(int(d * SR))
    chords = [(261.6, 329.6, 392.0), (349.2, 440.0, 523.3), (392.0, 493.9, 587.3), (261.6, 329.6, 392.0)]
    bass = [130.8, 174.6, 196.0, 130.8]
    tt_all = t(d)
    o = 0.0
    bar = 0
    while o < d:
        ch = chords[bar % 4]
        # bouncy oom-pah bass
        for b in range(4):
            bo = o + b * beat
            f = bass[bar % 4] * (1 if b % 2 == 0 else 1.5)
            nd = beat * 0.5
            tt = t(nd)
            s = tri(2 * np.pi * f * tt) * env(len(tt), 0.003, nd, 1.5)
            total = mix(total, at(s * 0.5, bo, d))[: len(total)]
        # marimba arpeggio 8ths
        for e in range(8):
            eo = o + e * beat / 2
            f = ch[[0, 1, 2, 1, 0, 2, 1, 2][e]] * 2
            nd = 0.25
            tt = t(nd)
            s = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 4 * tt)) * np.exp(-tt * 18)
            total = mix(total, at(s * 0.32, eo, d))[: len(total)]
        # clap on 2 and 4
        for b in (1, 3):
            clap = highpass(noise(0.08), 1200) * env(int(0.08 * SR), 0.001, 0.08, 3)
            total = mix(total, at(clap * 0.25, o + b * beat, d))[: len(total)]
        o += 4 * beat
        bar += 1
    fade = np.minimum(1, np.minimum(tt_all / 0.2, (d - tt_all) / 1.5))
    return total * fade


SFX = {
    # spy
    "tick": tick, "heartbeat": heartbeat, "bass-hit": bass_hit, "whoosh": whoosh,
    "beep": beep, "alarm": alarm, "scan": scan, "snip": snip,
    "record-scratch": record_scratch, "zap": zap, "grapple": grapple_zip,
    "smoke": smoke_puff, "click": click, "door-bell": door_bell, "sting": sting,
    "glitch": glitch, "explosion": explosion, "rain": rain,
    # kids
    "boing": boing, "slide-up": lambda: slide(300, 1200), "slide-down": lambda: slide(1200, 250),
    "pop": pop, "bonk": bonk, "splat": splat, "crash": crash, "twang": twang,
    "burp-small": lambda: burp(0.35, 140, 0.4), "burp-big": lambda: burp(0.9, 95, 0.6),
    "burp-mega": lambda: burp(2.2, 70, 0.8), "fizz": fizz, "glug": glug,
    "sad-trombone": sad_trombone, "yippee": yippee, "drumroll": drumroll, "ding": ding,
    "wobble": wobble, "cartoon-boom": cartoon_boom, "twinkle": twinkle, "honk": honk,
}

if __name__ == "__main__":
    for name, fn in SFX.items():
        save(name, fn())
        print("sfx", name)
    save("spy-bed", spy_bed(), "music", 0.7)
    print("music spy-bed")
    save("kids-bed", kids_bed(), "music", 0.7)
    print("music kids-bed")

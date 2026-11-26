"""Generate voiceover WAVs with Piper TTS and record their durations.

Reads  src/data/scripts.json
Writes public/vo/<movie>-<line>.wav and src/data/durations.json
Run:   python3 scripts/make_voice.py [voices_dir]
"""
import json
import os
import subprocess
import sys
import tempfile
import wave

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.join(HERE, "..")
# usage: make_voice.py [voices_dir] [--only key1,key2]
_args = [a for a in sys.argv[1:]]
ONLY = None
if "--only" in _args:
    i = _args.index("--only"); ONLY = set(_args[i + 1].split(",")); del _args[i:i + 2]
VOICES = _args[0] if _args else "/tmp/claude-0/voices"

# voice style -> (model, length_scale, ffmpeg filter)
STYLES = {
    # deep, slightly slowed trailer voice
    "spy": ("en-us-ryan-high/en-us-ryan-high.onnx", 1.0,
            "asetrate=22050*0.93,aresample=44100,atempo=1.0753,"
            "bass=g=4,acompressor=threshold=-18dB:ratio=3,loudnorm=I=-16"),
    # bright, bouncy cartoon narrator (pitched up, a touch faster)
    # German narrator (Thorsten, 16 kHz model)
    "spy-de": ("de-thorsten-low/de-thorsten-low.onnx", 0.95,
               "asetrate=16000*0.95,aresample=44100,atempo=1.0526,"
               "bass=g=4,acompressor=threshold=-18dB:ratio=3,loudnorm=I=-16"),
    # Spanish narrator (carlfm, 16 kHz model)
    "spy-es": ("es-carlfm-x-low/es-carlfm-x-low.onnx", 0.95,
               "asetrate=16000*0.95,aresample=44100,atempo=1.0526,"
               "bass=g=4,acompressor=threshold=-18dB:ratio=3,loudnorm=I=-16"),
    "kids": ("en-us-lessac-medium/en-us-lessac-medium.onnx", 0.92,
             "asetrate=22050*1.16,aresample=44100,atempo=0.9310,"
             "acompressor=threshold=-18dB:ratio=3,loudnorm=I=-16"),
}


def duration(path):
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()


def main():
    scripts = json.load(open(os.path.join(PROJ, "src/data/scripts.json")))
    out_dir = os.path.join(PROJ, "public/vo")
    os.makedirs(out_dir, exist_ok=True)
    dpath = os.path.join(PROJ, "src/data/durations.json")
    durations = json.load(open(dpath)) if (ONLY and os.path.exists(dpath)) else {}
    for movie, spec in scripts.items():
        if ONLY and movie not in ONLY:
            continue
        model, ls, filt = STYLES[spec["voice"]]
        durations[movie] = {}
        for line in spec["lines"]:
            dst = os.path.join(out_dir, f"{movie}-{line['id']}.wav")
            with tempfile.NamedTemporaryFile(suffix=".wav") as raw:
                subprocess.run(
                    [sys.executable, "-m", "piper", "-m", os.path.join(VOICES, model),
                     "--length-scale", str(ls), "--sentence-silence", "0.15", "-f", raw.name],
                    input=line["text"].encode(), check=True, capture_output=True)
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", raw.name, "-af", filt,
                     "-ar", "44100", "-ac", "1", dst], check=True)
            durations[movie][line["id"]] = round(duration(dst), 3)
            print(f"{movie}-{line['id']}: {durations[movie][line['id']]}s")
    json.dump(durations, open(dpath, "w"), indent=2)


if __name__ == "__main__":
    main()

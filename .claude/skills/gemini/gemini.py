#!/usr/bin/env python3
"""Gemini skill – uradni Gemini API (generativelanguage.googleapis.com), samo standardna knjižnica.

Ukazi:
  youtube URL [--out breakdown.md] [--confirm]   breakdown videa (hook, tempo, scenarij, zakaj deluje)
  image "opis" [--n 1|4] [--aspect 4:5] [--pro] [--out slika.png] [--confirm]
  voice scenarij.txt [--out voiceover.wav] [--voice Kore] [--confirm]
  models                                          seznam modelov (brezplačno)

Brez --confirm ukaz samo izpiše oceno cene in se ustavi (nič plačljivega se ne zgodi).
Ključ: GEMINI_API_KEY iz .env (ali okolja). Ključ se nikoli ne izpiše.
Če ključa ni, se pošlje lažna vrednost; omrežni posrednik seje jo zamenja z ključem,
shranjenim v nastavitvah okolja (če je shranjen).
"""
import argparse, base64, json, os, re, struct, sys, urllib.error, urllib.request
from pathlib import Path

API = "https://generativelanguage.googleapis.com/v1beta"
HERE = Path(__file__).resolve().parent
PRICES = json.loads((HERE / "prices.json").read_text())
MODELS = {
    "youtube": os.environ.get("GEMINI_MODEL_TEXT", "gemini-3.5-flash-lite"),
    "image": os.environ.get("GEMINI_MODEL_IMAGE", "gemini-2.5-flash-image"),
    "voice": os.environ.get("GEMINI_MODEL_TTS", "gemini-2.5-flash-preview-tts"),
}


def load_key():
    for d in [Path.cwd(), *Path.cwd().parents]:
        f = d / ".env"
        if f.is_file():
            for line in f.read_text().splitlines():
                m = re.match(r"\s*(?:export\s+)?GEMINI_API_KEY\s*=\s*['\"]?([^'\"\s#]+)", line)
                if m:
                    return m.group(1), True
            break
    if os.environ.get("GEMINI_API_KEY"):
        return os.environ["GEMINI_API_KEY"], True
    return "proxy-injected", False


KEY, HAVE_KEY = load_key()


def scrub(s):
    s = str(s)
    return s.replace(KEY, "***") if HAVE_KEY and KEY else s


def call(path, body=None, method=None):
    req = urllib.request.Request(
        f"{API}/{path}",
        data=None if body is None else json.dumps(body).encode(),
        method=method or ("POST" if body is not None else "GET"),
        headers={"x-goog-api-key": KEY, "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        msg = e.read().decode(errors="replace")[:800]
        sys.exit(f"NAPAKA API {e.code}: {scrub(msg)}")
    except urllib.error.URLError as e:
        sys.exit(f"NAPAKA omrežja: {scrub(e.reason)}")


def usd(x):
    return f"≈ {x:.4f} USD" if x < 0.1 else f"≈ {x:.2f} USD"


def stop_for_confirm(text):
    print("OCENA CENE [ocena]:", text)
    print(PRICES.get("free_tier_note", ""))
    print("Nič ni bilo plačano. Za izvedbo ponovi ukaz z --confirm.")
    sys.exit(0)


def text_of(resp):
    parts = resp.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    return "".join(p.get("text", "") for p in parts)


# ---------- YOUTUBE ----------
YT_PROMPT = """You are a short-form video strategist for a football (soccer) coaching brand.
Analyse this video and write a breakdown in Markdown with exactly these sections:

# Breakdown: <video title or short description>
## 1. Hook (0–3 s)
What is seen and heard in the first 3 seconds, the exact opening words (quote), on-screen text, and why it stops the scroll.
## 2. Tempo
A timestamped table (mm:ss | what happens | cut/change type). Note the average shot length and where the energy rises or drops.
## 3. Script
Full transcript with timestamps (voice-over and on-screen text marked separately).
## 4. Why it works
5–8 bullet points (hook, structure, visuals, emotion, call to action, shareability).
## 5. How to adapt it (without copying)
3 concrete ideas for an original video for youth/amateur football coaches using the same principles.

Be factual: only describe what is actually in the video. If something cannot be determined, write "unknown"."""


def yt_contents(url):
    return [{"parts": [{"file_data": {"file_uri": url, "mime_type": "video/*"}}, {"text": YT_PROMPT}]}]


def cmd_youtube(a):
    if not re.match(r"https://(www\.|m\.)?(youtube\.com|youtu\.be)/", a.url):
        sys.exit("Podaj javno YouTube povezavo (https://www.youtube.com/... ali https://youtu.be/...).")
    model = MODELS["youtube"]
    if not a.confirm:
        ct = call(f"models/{model}:countTokens", {"contents": yt_contents(a.url)})
        tin = ct.get("totalTokens", 0)
        tout = 3000
        cost = tin / 1e6 * PRICES["text_in_per_m"] + tout / 1e6 * PRICES["text_out_per_m"]
        stop_for_confirm(f"model {model}, vhod {tin} žetonov (video), izhod do ~{tout} žetonov → {usd(cost)}")
    r = call(f"models/{model}:generateContent", {"contents": yt_contents(a.url), "generationConfig": {"temperature": 0.3}})
    md = text_of(r).strip()
    if not md:
        sys.exit("Model ni vrnil besedila: " + scrub(json.dumps(r)[:500]))
    u = r.get("usageMetadata", {})
    md += f"\n\n---\nVir: {a.url} · model {model} · žetoni vhod {u.get('promptTokenCount','?')}, izhod {u.get('candidatesTokenCount','?')}\n"
    out = Path(a.out); out.parent.mkdir(parents=True, exist_ok=True); out.write_text(md)
    print("Shranjeno:", out)


# ---------- IMAGE ----------
def cmd_image(a):
    n = a.n
    if n not in (1, 4):
        sys.exit("--n je 1 (privzeto) ali 4.")
    model = os.environ.get("GEMINI_MODEL_IMAGE_PRO", "gemini-3-pro-image") if a.pro else MODELS["image"]
    price = PRICES.get("image_pro_per_image", 0.134) if a.pro else PRICES["image_per_image"]
    if not a.confirm:
        stop_for_confirm(f"model {model}{' (2K)' if a.pro else ''}, {n} slika/e × {price} USD → {usd(n * price)}")
    out = Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    saved = []
    for i in range(n):
        r = call(f"models/{model}:generateContent", {
            "contents": [{"parts": [{"text": a.prompt}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], **({"imageConfig": {k: v for k, v in (("aspectRatio", a.aspect), ("imageSize", "2K" if a.pro else "")) if v}} if (a.aspect or a.pro) else {})},
        })
        for p in r.get("candidates", [{}])[0].get("content", {}).get("parts", []):
            d = p.get("inlineData") or p.get("inline_data")
            if d:
                f = out if n == 1 else out.with_name(f"{out.stem}-{i + 1}{out.suffix}")
                f.write_bytes(base64.b64decode(d["data"])); saved.append(str(f)); break
    print("Shranjeno:" if saved else "Ni slike v odgovoru.", ", ".join(saved))


# ---------- VOICE ----------
def wav(pcm, rate=24000):
    return b"RIFF" + struct.pack("<I", 36 + len(pcm)) + b"WAVEfmt " + struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16) + b"data" + struct.pack("<I", len(pcm)) + pcm


def cmd_voice(a):
    script = Path(a.script).read_text().strip()
    if not script:
        sys.exit("Scenarij je prazen.")
    model = MODELS["voice"]
    if not a.confirm:
        words = len(script.split()); secs = words / 2.5
        tin = len(script) / 4; tout = secs * PRICES["tts_tokens_per_s"]
        cost = tin / 1e6 * PRICES["tts_in_per_m"] + tout / 1e6 * PRICES["tts_out_per_m"]
        stop_for_confirm(f"model {model}, {words} besed ≈ {secs:.0f} s govora → {usd(cost)}")
    r = call(f"models/{model}:generateContent", {
        "contents": [{"parts": [{"text": script}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": a.voice}}}},
    })
    parts = r.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    d = next((p.get("inlineData") or p.get("inline_data") for p in parts if p.get("inlineData") or p.get("inline_data")), None)
    if not d:
        sys.exit("Ni zvoka v odgovoru.")
    rate = int(re.search(r"rate=(\d+)", d.get("mimeType", "") or "rate=24000").group(1)) if "rate=" in d.get("mimeType", "") else 24000
    out = Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(wav(base64.b64decode(d["data"]), rate))
    print("Shranjeno:", out)


def cmd_models(a):
    r = call("models?pageSize=200")
    for m in r.get("models", []):
        print(m["name"].removeprefix("models/"), "·", ",".join(m.get("supportedGenerationMethods", [])))


def main():
    p = argparse.ArgumentParser(description="Gemini skill")
    s = p.add_subparsers(dest="cmd", required=True)
    y = s.add_parser("youtube"); y.add_argument("url"); y.add_argument("--out", default="gemini-out/breakdown.md"); y.add_argument("--confirm", action="store_true"); y.set_defaults(f=cmd_youtube)
    i = s.add_parser("image"); i.add_argument("prompt"); i.add_argument("--n", type=int, default=1); i.add_argument("--out", default="gemini-out/slika.png"); i.add_argument("--aspect", default="", help="npr. 1:1, 4:5, 9:16, 16:9"); i.add_argument("--pro", action="store_true", help="Nano Banana Pro, 2K"); i.add_argument("--confirm", action="store_true"); i.set_defaults(f=cmd_image)
    v = s.add_parser("voice"); v.add_argument("script"); v.add_argument("--out", default="gemini-out/voiceover.wav"); v.add_argument("--voice", default="Kore"); v.add_argument("--confirm", action="store_true"); v.set_defaults(f=cmd_voice)
    m = s.add_parser("models"); m.set_defaults(f=cmd_models)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()

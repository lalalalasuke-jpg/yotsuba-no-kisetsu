# itch.io・PLiCy にアップロードする zip を作る → build/clover-seasons-web.zip
# 使い方: uv run --no-project -q python tools/package_store.py
import os, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "build", "clover-seasons-web.zip")
os.makedirs(os.path.dirname(OUT), exist_ok=True)
files = ["index.html", "data.js"] + ["img/" + f for f in sorted(os.listdir(os.path.join(ROOT, "img"))) if f != "ogp.jpg"] + ["snd/" + f for f in sorted(os.listdir(os.path.join(ROOT, "snd"))) if f.endswith(".mp3")]
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(os.path.join(ROOT, f), f)
print(len(files), "files", round(os.path.getsize(OUT) / 1e6, 1), "MB", OUT)

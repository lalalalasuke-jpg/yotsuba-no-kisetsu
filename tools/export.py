# カードの正本 cards.json と kuma-4koma/cards の絵から、シミュレータ用の data.js と img/ を作る
# 使い方: uv run --no-project --with pillow --with numpy python tools/export.py
import json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
K4 = os.path.join(os.path.dirname(ROOT), "kuma-4koma")
sys.path.insert(0, os.path.join(K4, "cards"))
sys.path.insert(0, os.path.join(K4, "sns"))
os.chdir(os.path.join(K4, "cards"))  # make_card は相対パスでフォントや画像を読む

import make_card                      # 絵 → カード画像
import carddata                       # カードの正本 yotsuba-sim/cards.json
from starters import STARTERS
import en                             # 英語版の用語集（GLOSSARY）と、カードに出てくる用語を調べる terms()

cards = {}
for c in carddata.CARDS:
    d = {"name": c["name"], "season": c["season"], "kind": c["kind"], "acorn": c["acorn"], "power": c["power"],
         "text": c["text"], "img": c["id"], "set": c["set"],
         "en": c["en_name"], "en_text": c["en_text"], "gl": en.terms(c["name"])}
    if c["effect"]:
        d["effect"] = c["effect"]
    cards[c["name"]] = d

# 画像（完成カードだけ）: 幅 420 の jpg に。英語版は <id>_en.jpg
def save(id_):
    for folder, tail in (("out", ""), ("out_en", "_en")):
        im = Image.open(os.path.join(K4, "cards", folder, id_ + ".png")).convert("RGB")
        im = im.resize((420, round(im.height * 420 / im.width)), Image.LANCZOS)
        im.save(os.path.join(ROOT, "img", id_ + tail + ".jpg"), quality=86)


os.makedirs(os.path.join(ROOT, "img"), exist_ok=True)
for d in cards.values():
    if d["img"]:
        save(d["img"])
save("ura")

# 絵のあるカードだけ入れる（候補のまま描いていないカードはパックにまぜない・12/22）
cards = {n: d for n, d in cards.items() if d["img"]}

out = "// tools/export.py で自動生成（手で直さない）\nconst CARDS = " + json.dumps(list(cards.values()), ensure_ascii=False, indent=0) + ";\n"
out += "const GLOSSARY = " + json.dumps(dict(sorted(en.GLOSSARY.items())), ensure_ascii=False, indent=0) + ";\n"
out += "const STARTERS = " + json.dumps(STARTERS, ensure_ascii=False) + ";\n"
open(os.path.join(ROOT, "data.js"), "w", encoding="utf-8").write(out)
print(len(cards), "枚", sum(1 for d in cards.values() if d["img"]), "枚に絵")

# data.js?v=… を中身にあわせて変える（公開ページで、ブラウザが古いカードデータを使いつづけないように）
import hashlib, re
IDX = os.path.join(ROOT, "index.html")
h = open(IDX, encoding="utf-8", newline="").read()
h2 = re.sub(r"data\.js\?v=\w+", "data.js?v=" + hashlib.md5(out.encode()).hexdigest()[:8], h)
if h2 != h:
    open(IDX, "w", encoding="utf-8", newline="").write(h2)

# X で見せるときのカードごとのページ（変わったカードだけ絵を作る）
import subprocess
subprocess.run([sys.executable, os.path.join(ROOT, "tools", "make_share.py")], check=True)

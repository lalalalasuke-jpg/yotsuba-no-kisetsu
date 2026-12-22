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

cards = {}
for c in carddata.CARDS:
    d = {"name": c["name"], "season": c["season"], "kind": c["kind"], "acorn": c["acorn"], "power": c["power"],
         "text": c["text"], "img": c["id"], "set": c["set"]}
    if c["effect"]:
        d["effect"] = c["effect"]
    cards[c["name"]] = d

# 画像（完成カードだけ）: 幅 420 の jpg に
os.makedirs(os.path.join(ROOT, "img"), exist_ok=True)
for d in cards.values():
    if d["img"]:
        src = os.path.join(K4, "cards", "out", d["img"] + ".png")
        im = Image.open(src).convert("RGB")
        im = im.resize((420, round(im.height * 420 / im.width)), Image.LANCZOS)
        im.save(os.path.join(ROOT, "img", d["img"] + ".jpg"), quality=86)
ura = Image.open(os.path.join(K4, "cards", "out", "ura.png")).convert("RGB")
ura.resize((420, round(ura.height * 420 / ura.width)), Image.LANCZOS).save(os.path.join(ROOT, "img", "ura.jpg"), quality=86)

# 絵のあるカードだけ入れる（候補のまま描いていないカードはパックにまぜない・12/22）
cards = {n: d for n, d in cards.items() if d["img"]}

out = "// tools/export.py で自動生成（手で直さない）\nconst CARDS = " + json.dumps(list(cards.values()), ensure_ascii=False, indent=0) + ";\n"
out += "const STARTERS = " + json.dumps(STARTERS, ensure_ascii=False) + ";\n"
open(os.path.join(ROOT, "data.js"), "w", encoding="utf-8").write(out)
print(len(cards), "枚", sum(1 for d in cards.values() if d["img"]), "枚に絵")

# kuma-4koma/cards と sns のカードデータから、シミュレータ用の data.js と img/ を作る
# 使い方: uv run --no-project --with pillow --with numpy python tools/export.py
import json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
K4 = os.path.join(os.path.dirname(ROOT), "kuma-4koma")
sys.path.insert(0, os.path.join(K4, "cards"))
sys.path.insert(0, os.path.join(K4, "sns"))
os.chdir(os.path.join(K4, "cards"))  # make_card は相対パスでフォントや画像を読む

import make_card                      # 完成カード（id・テキスト）
from netacho_cards_kouho import K     # 候補（季節・種類・どんぐり・ハート・説明文）
from sim_solo import EFFECT, DONE as SIM_DONE
from starters import STARTERS

cards = {}
for n, s, k, a, p, art, t in K:
    cards[n] = {"name": n, "season": s, "kind": k, "acorn": a, "power": p, "text": t, "img": None}
for n, s, k, p in SIM_DONE:
    cards.setdefault(n, {"name": n, "season": s, "kind": k, "acorn": "1", "power": p, "text": "", "img": None})
for c in make_card.CARDS:
    d = cards.setdefault(c["name"], {"name": c["name"]})
    acorn = c["acorn"]
    d.update({"season": c["season"], "kind": c["kind"], "power": c["power"], "text": c["text"],
              "acorn": "金" if acorn == "gold" else str(acorn), "img": c["id"]})
for n, d in cards.items():
    if d["acorn"] in ("gold", "金"):
        d["acorn"] = "金"
    e = EFFECT.get(n)
    if e:
        d["effect"] = list(e)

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

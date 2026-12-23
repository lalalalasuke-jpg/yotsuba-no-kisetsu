# X などにリンクを貼ったとき、そのカードの絵が出るページを作る → c/<id>.html・c/<id>_en.html と c/img/（1200x630）
# 使い方: uv run --no-project -q --with pillow --with numpy python tools/make_share.py （export.py のあとに。変わったカードだけ作る。全部は --all）
import html, json, os, re, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARDS_DIR = os.path.join(os.path.dirname(ROOT), "kuma-4koma", "cards")
URL = "https://lalalalasuke-jpg.github.io/yotsuba-no-kisetsu/"
JA, EN = "C:/Windows/Fonts/UDDigiKyokashoN-B.ttc", "C:/Windows/Fonts/Candarab.ttf"
INK, SUB = (92, 62, 48), (150, 112, 84)
ALL = "--all" in sys.argv

src = open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
CARDS = json.loads(re.search(r"const CARDS = (\[.*?\n\]);", src, re.S).group(1))
os.makedirs(os.path.join(ROOT, "c", "img"), exist_ok=True)

BG = Image.open(os.path.join(CARDS_DIR, "title", "title_ja.png")).convert("RGB").resize((1200, 900), Image.LANCZOS).crop((0, 220, 1200, 850)).filter(ImageFilter.GaussianBlur(16))
BG = Image.blend(BG, Image.new("RGB", BG.size, (255, 250, 240)), 0.35)
ICON = Image.open(os.path.join(ROOT, "img", "icon.png")).convert("RGB").resize((104, 104), Image.LANCZOS)


def fit(d, text, path, size, width):
    while d.textlength(text, font=ImageFont.truetype(path, size)) > width:
        size -= 2
    return ImageFont.truetype(path, size)


def picture(c, lang, out):
    card = Image.open(os.path.join(CARDS_DIR, "out" if lang == "ja" else "out_en", c["img"] + ".png")).convert("RGB")
    h = 566; w = round(card.width * h / card.height)
    card = card.resize((w, h), Image.LANCZOS)
    m = Image.new("L", (w * 4, h * 4), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w * 4 - 1, h * 4 - 1), 72, fill=255); m = m.resize((w, h), Image.LANCZOS)
    im = BG.copy(); x, y = 96, 32
    sh = Image.new("L", im.size, 0); ImageDraw.Draw(sh).rounded_rectangle((x + 4, y + 8, x + w + 4, y + h + 8), 18, fill=110)
    im.paste((90, 70, 54), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)))
    im.paste(card, (x, y), m)
    # 右がわ: 題名とカードの名前（紙の色の板の上）
    px0, px1 = x + w + 56, 1140; cx = (px0 + px1) // 2
    pl = Image.new("L", im.size, 0); ImageDraw.Draw(pl).rounded_rectangle((px0, 120, px1, 510), 34, fill=225)
    im.paste((255, 251, 242), (0, 0), pl)
    d = ImageDraw.Draw(im); wid = px1 - px0 - 50
    ic = Image.new("L", (416, 416), 0); ImageDraw.Draw(ic).ellipse((0, 0, 415, 415), fill=255)
    im.paste(ICON, (cx - 52, 142), ic.resize((104, 104), Image.LANCZOS))
    name = c["name"] if lang == "ja" else c["en"]; f = JA if lang == "ja" else EN
    d.text((cx, 310), name, font=fit(d, name, f, 58, wid), fill=INK, anchor="mm")
    d.line((cx - 130, 372, cx + 130, 372), fill=(214, 190, 160), width=3)
    t = "よつばの季節" if lang == "ja" else "Clover Seasons"
    d.text((cx, 414), t, font=fit(d, t, f, 42, wid), fill=INK, anchor="mm")
    t = "無料のひとり用カードゲーム" if lang == "ja" else "A free solo card game"
    d.text((cx, 466), t, font=fit(d, t, f, 27, wid), fill=SUB, anchor="mm")
    t = "@lalakurosoft ／ AIイラスト" if lang == "ja" else "@lalakurosoft / AI-generated art"
    im2 = Image.new("L", im.size, 0); ImageDraw.Draw(im2).rounded_rectangle((px0 + 40, 546, px1 - 40, 590), 22, fill=200)
    im.paste((255, 251, 242), (0, 0), im2)
    ImageDraw.Draw(im).text((cx, 568), t, font=fit(d, t, f, 24, wid - 70), fill=SUB, anchor="mm")
    im.save(out, quality=84, optimize=True)


def page(c, lang):
    ja = lang == "ja"; tail = "" if ja else "_en"; e = html.escape
    name, text = (c["name"], c["text"]) if ja else (c["en"], c["en_text"])
    game = "よつばの季節" if ja else "Clover Seasons"
    desc = "四季のなかまをお庭によぶ、ほのぼのひとり用カードゲーム。ブラウザで無料で遊べます" if ja else "A cozy solo card game about friends of the four seasons. Play free in your browser"
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(name)} | {game}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(name)} | {game}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{URL}c/{c['img']}{tail}.html">
<meta property="og:image" content="{URL}c/img/{c['img']}{tail}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/icon.png">
<style>
body{{margin:0;padding:20px 14px;background:#f6efe2;color:#5a4636;text-align:center;font-family:"UD デジタル 教科書体 N-R","Hiragino Maru Gothic ProN","Yu Gothic UI",sans-serif}}
img{{width:min(300px,74vw);border-radius:14px;box-shadow:0 3px 12px #0003}}
h1{{font-size:21px;margin:14px 0 4px}}
p{{white-space:pre-line;line-height:1.7;margin:6px 0 16px;font-size:14px}}
a{{display:inline-block;background:#4f8a4e;color:#fff;font-weight:bold;text-decoration:none;border-radius:999px;padding:13px 30px;font-size:17px}}
</style>
</head>
<body>
<img src="../img/{c['img']}{tail}.jpg" alt="{e(name)}">
<h1>{e(name)}</h1>
<p>{e(text or "")}</p>
<a href="../?lang={lang}">{"「よつばの季節」であそぶ" if ja else "Play Clover Seasons"}</a>
<p style="margin-top:14px">{desc}</p>
</body>
</html>
"""


n = 0
for c in CARDS:
    for lang, tail, folder in (("ja", "", "out"), ("en", "_en", "out_en")):
        jpg = os.path.join(ROOT, "c", "img", c["img"] + tail + ".jpg")
        if ALL or not os.path.exists(jpg) or os.path.getmtime(jpg) < os.path.getmtime(os.path.join(CARDS_DIR, folder, c["img"] + ".png")):
            picture(c, lang, jpg); n += 1
        open(os.path.join(ROOT, "c", c["img"] + tail + ".html"), "w", encoding="utf-8", newline="\n").write(page(c, lang))
print("シェア用ページ", len(CARDS) * 2, "/ 作った絵", n)

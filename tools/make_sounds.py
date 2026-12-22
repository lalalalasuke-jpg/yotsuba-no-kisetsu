# よつばの季節の音（BGM・効果音）をコードで作る。素材は使っていない＝全部オリジナル。→ snd/*.mp3
# 使い方: PYTHONIOENCODING=utf-8 uv run --no-project -q --with numpy --with lameenc python tools/make_sounds.py
#
# BGM は「よつばのテーマ」ひとつ（下の THEME）を、季節ごとに楽器・速さ・リズム・調をかえてアレンジする。
#   title  … オルゴール（ゆったり）        haru … オルゴール＋琴（かろやか）
#   natsu  … 木琴＋拍子木・風鈴（はずむ）   aki  … 琴＋鈴虫（短調・ゆっくり）   fuyu … ベル＋そりの鈴（3拍子・しずか）
# ループ: mp3 は頭に短い無音が入るので、曲の前後に「曲の終わり」「曲の頭」を少し足して書き出し、
#         ゲーム側で [PRE, PRE+長さ] だけをくり返す（くり返す波なので、少しずれてもつなぎ目が出ない）。長さは snd/bgm.json
import json
from pathlib import Path
import lameenc
import numpy as np

RATE = 44100
PRE, POST = 0.25, 0.5
OUT = Path(__file__).resolve().parent.parent / "snd"
OUT.mkdir(exist_ok=True)
rng = np.random.default_rng(42)
IDX = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}


def freq(name, tr=0):
    base, rest, sh = name[0], name[1:], 0
    while rest[0] in "#b":
        sh += 1 if rest[0] == "#" else -1
        rest = rest[1:]
    return 440.0 * 2 ** ((IDX[base] + sh + (int(rest) - 4) * 12 + tr) / 12)


def T(sec):
    return np.arange(int(RATE * sec)) / RATE


def ends(s, a=0.002, b=0.05):
    na, nb = max(1, int(RATE * a)), int(RATE * b)
    s[:na] *= np.linspace(0, 1, na)
    s[-nb:] *= np.linspace(1, 0, nb)
    return s


# ---------------------------------------------------------------- 楽器
def mbox(f, dur=1.8, bright=1.0):
    """オルゴール"""
    t = T(dur)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.4)
    s += .28 * bright * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 5)
    if f * 5.93 < 15000:
        s += .12 * bright * np.sin(2 * np.pi * f * 5.93 * t) * np.exp(-t * 16)
    s += .08 * np.sin(2 * np.pi * f * 1.003 * t + 1) * np.exp(-t * 1.6)
    return ends(s)


def bell(f, dur=2.4):
    t = T(dur)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 1.7), (2.0, .35, 2.6), (2.76, .22, 3.6), (5.4, .10, 7)] if f * r < 16000)
    return ends(s, .003)


def marimba(f, dur=.7):
    """木琴"""
    t = T(dur)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 7.5) + .30 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22) + .08 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 50)
    return ends(s, .0015)


_kc = {}


def koto(f, dur=2.0, bright=.5):
    """琴（弦をはじく音のまね: Karplus-Strong）"""
    k = (round(f, 1), dur, bright)
    if k not in _kc:
        mix = .5 + .45 * bright
        n, per = int(RATE * dur), RATE / f - (1 - mix)   # 丸めるぶんの遅れを引いて、音程をあわせる
        p = int(per)
        g = np.exp(-2.6 / f)
        ex = rng.uniform(-1, 1, p + 2)
        for _ in range(3):
            ex = (ex + np.roll(ex, 1)) / 2
        ex -= ex.mean()
        y = np.zeros(n + p + 2)
        y[:p + 2] = ex
        fr = per - p
        for i in range(p + 2, n + p + 2):   # 1周まえの音を少し丸めてくり返す（小数の周期は前後をまぜる）
            a = y[i - p] * (1 - fr) + y[i - p - 1] * fr
            b = y[i - p - 1] * (1 - fr) + y[i - p - 2] * fr
            y[i] = g * (mix * a + (1 - mix) * b)
        s = y[p + 2:]
        _kc[k] = ends(s / np.abs(s).max(), .001, .15)
    return _kc[k]


def bass(f, dur):
    t = T(dur)
    return ends((np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / .02) * np.exp(-t * 1.5))


def pad(f, dur):
    """うしろでうっすら鳴る、やわらかい音"""
    t = T(dur)
    s = sum(np.sin(2 * np.pi * f * d * t + p) for d, p in [(1, 0), (1.004, 1), (.996, 2)]) + .3 * np.sin(4 * np.pi * f * t)
    return ends(s * np.sin(np.pi * np.minimum(1, t / dur)) ** .6, .05, .1)


def noise(dur, dec, lo=0, hi=20000):
    n = int(RATE * dur)
    F = np.fft.rfft(rng.normal(0, 1, n))
    fr = np.fft.rfftfreq(n, 1 / RATE)
    F[(fr < lo) | (fr > hi)] = 0
    s = np.fft.irfft(F, n)
    return ends(s / np.abs(s).max() * np.exp(-T(dur)[:n] * dec), .001, .01)


def wood(f=1000, dur=.08):
    t = T(dur)
    return ends(np.sin(2 * np.pi * f * t) * np.exp(-t * 60) + .3 * np.sin(2 * np.pi * f * 2.6 * t) * np.exp(-t * 95), .0008, .01)


def chime(f=2400, dur=1.6):
    """風鈴・鈴"""
    t = T(dur)
    return ends(sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 3), (1.51, .5, 4), (2.32, .3, 6), (3.1, .15, 9)]), .001)


def suzumushi(dur=1.5):
    """鈴虫の「リーン」"""
    t = T(dur)
    return ends(np.sin(2 * np.pi * 4100 * t) * (.5 + .5 * np.sin(2 * np.pi * 26 * t)) * np.sin(np.pi * t / dur) ** 1.2, .02, .1)


# ---------------------------------------------------------------- まぜる
class Mix:
    """左右2チャンネル。はみ出した響きは頭に重ねる（ループ用）"""

    def __init__(self, sec, wrap=True):
        self.n, self.wrap = int(round(RATE * sec)), wrap
        self.b = np.zeros((2, self.n))

    def add(self, s, at, vol=1.0, pan=0.0):
        o = int(round(at * RATE))
        idx = np.arange(o, o + len(s))
        if self.wrap:
            idx %= self.n
        else:
            idx = idx[idx < self.n]; s = s[:len(idx)]
        for c, g in ((0, np.cos((pan + 1) * np.pi / 4)), (1, np.sin((pan + 1) * np.pi / 4))):
            np.add.at(self.b[c], idx, s * vol * g)

    def reverb(self, amt, sec=1.6):
        n = int(RATE * sec)
        env = np.exp(-np.arange(n) / RATE * 4.5)
        m = self.n if self.wrap else self.n + n
        out = []
        for c in range(2):
            ir = rng.normal(0, 1, n) * env
            ir = np.convolve(ir, np.ones(12) / 12, "same")      # 高い音をおさえて、やわらかい部屋に
            ir /= np.sqrt((ir ** 2).sum())
            if m < n:
                ir = ir[:m]
            w = np.fft.irfft(np.fft.rfft(self.b[c], m) * np.fft.rfft(ir, m), m)[:self.n]   # ループ曲は輪のまま響かせる
            out.append(self.b[c] + w * amt)
        self.b = np.array(out)


def mp3(path, st, rate_k):
    e = lameenc.Encoder()
    e.set_bit_rate(rate_k); e.set_in_sample_rate(RATE); e.set_channels(st.shape[0]); e.set_quality(2)
    e.silence()
    pcm = (np.clip(st.T, -1, 1) * 32767).astype("<i2").tobytes()
    path.write_bytes(bytes(e.encode(pcm) + e.flush()))
    print(path.name, f"{st.shape[1] / RATE:.2f}s", path.stat().st_size // 1024, "KB")


LEN = {}


def save_bgm(name, m, rms=.085):
    b = m.b - m.b.mean(axis=1, keepdims=True)
    b *= rms / np.sqrt((b ** 2).mean())        # どの曲も、聞こえる大きさをそろえる
    b = np.tanh(b * 1.1) / 1.1
    print(name, "peak", round(np.abs(b).max(), 2))
    pre, post = int(PRE * RATE), int(POST * RATE)
    LEN[name] = m.n / RATE
    mp3(OUT / f"bgm_{name}.mp3", np.concatenate([b[:, -pre:], b, b[:, :post]], axis=1), 96)


# ---------------------------------------------------------------- よつばのテーマ（ハ長調・ヨナ抜き音階 ド レ ミ ソ ラ）
THEME = [
    [("G4", 1), ("C5", 1), ("D5", 1), ("E5", 1)], [("G5", 1.5), ("E5", .5), ("D5", 2)],
    [("E5", 1), ("D5", 1), ("C5", 1), ("A4", 1)], [("D5", 3), ("r", 1)],
    [("G4", 1), ("C5", 1), ("D5", 1), ("E5", 1)], [("G5", 1.5), ("A5", .5), ("G5", 2)],
    [("A5", 1), ("G5", 1), ("E5", 1), ("D5", 1)], [("C5", 3), ("r", 1)],
    [("A5", 1.5), ("G5", .5), ("A5", 1), ("C6", 1)], [("G5", 1.5), ("E5", .5), ("G5", 2)],
    [("A5", 1), ("G5", 1), ("E5", 1), ("C5", 1)], [("D5", 3), ("r", 1)],
    [("A5", 1.5), ("G5", .5), ("A5", 1), ("C6", 1)], [("D6", 1.5), ("C6", .5), ("G5", 2)],
    [("A5", 1), ("G5", 1), ("D5", 1), ("E5", 1)], [("C5", 3), ("r", 1)],
]
CH = {"C": ["C3", "G3", "C4", "E4"], "G": ["G2", "G3", "B3", "D4"], "Am": ["A2", "E3", "A3", "C4"], "F": ["F2", "F3", "A3", "C4"],
      "Em": ["E2", "G3", "B3", "E4"], "Dm": ["D3", "F3", "A3", "D4"]}
MAJ = ["C", "G", "Am", "G", "C", "Em", "F", "C", "F", "C", "Am", "G", "F", "G", "Dm", "C"]
MIN = ["Am", "Am", "Dm", "C", "Am", "Em", "C", "Am", "C", "Am", "Am", "F", "C", "Am", "C", "Am"]
DOWN = {"C": ("A", -1), "D": ("C", 0), "E": ("D", 0), "G": ("E", 0), "A": ("G", 0)}   # ヨナ抜き音階で1つ下へ → 短調のテーマになる


def bars(kind):
    """リズムの着がえ: 4拍の小節を、夏は「タッカタッカタン」、冬は3拍子に"""
    M = {"summer": {(1, 1, 1, 1): (.75, .75, .5, 2), (1.5, .5, 2): (.75, .75, 2.5), (1.5, .5, 1, 1): (.75, .75, .5, 2)},
         "waltz": {(1, 1, 1, 1): (1, 1, .5, .5), (1.5, .5, 2): (1, .5, 1.5), (1.5, .5, 1, 1): (1, .5, .5, 1), (3, 1): (2, 1)}}.get(kind, {})
    out = []
    for b in THEME:
        d = tuple(x[1] for x in b)
        out.append([(n, k) for (n, _), k in zip(b, M.get(d, d))])
    return out


def play(m, bs, beat, per, inst, vol, tr=0, pan=0.0, rep=0, names=None):
    for i, b in enumerate(bs):
        at = (rep * len(bs) + i) * per * beat
        for n, d in b:
            if n != "r":
                if names:
                    c, o = names[n[0]]; n = c + str(int(n[1:]) + o)
                m.add(inst(freq(n, tr)), at, vol * (1 + .06 * rng.uniform(-1, 1)), pan)
            at += d * beat


def chords(m, cs, beat, per, pat, inst, vol, tr=0, pan=0.0):
    """pat: [(拍, 和音の何番目), ...] を毎小節"""
    for i, c in enumerate(cs):
        for at, k in pat:
            m.add(inst(freq(CH[c][k], tr)), (i * per + at) * beat, vol, pan)


def low(m, cs, beat, per, ats, vol, tr=0):
    for i, c in enumerate(cs):
        for a in ats:
            m.add(bass(freq(CH[c][0], tr), per * beat / len(ats) * 1.1), (i * per + a) * beat, vol)


def bgm():
    # タイトル: オルゴールだけで、ゆったり
    beat, per = 60 / 84, 4
    m = Mix(16 * per * beat)
    play(m, bars(""), beat, per, lambda f: mbox(f, 2.4, .8), 1, pan=.1)
    chords(m, MAJ, beat, per, [(0, 1), (.5, 2), (1, 3), (1.5, 2), (2, 1), (2.5, 2), (3, 3), (3.5, 2)], lambda f: mbox(f, 1.8, .4), .26, pan=-.25)
    low(m, MAJ, beat, per, (0,), .35)
    m.reverb(.5); save_bgm("title", m)

    # はる: オルゴールのメロディに、琴のポロポロ。かろやかに
    beat, tr = 60 / 102, 2
    m = Mix(16 * per * beat)
    play(m, bars(""), beat, per, lambda f: mbox(f, 1.8, 1), 1, tr, .1)
    chords(m, MAJ, beat, per, [(0, 1), (.5, 2), (1, 3), (2, 1), (2.5, 2), (3, 3)], lambda f: koto(f, 1.4, .3), .30, tr, -.3)
    low(m, MAJ, beat, per, (0, 2), .32, tr)
    for i, (n, a) in enumerate([("E6", 3), ("G6", 3.5), ("D6", 3), ("E6", 3.5)]):        # 花びらみたいな、あいのて
        m.add(mbox(freq(n, tr), 1.2, .5), ([3, 3, 11, 11][i] * per + a) * beat, .3, .5)
    m.reverb(.4); save_bgm("haru", m)

    # なつ: 木琴と拍子木で、はずむ。ときどき風鈴
    beat, tr = 60 / 112, 5
    m = Mix(16 * per * beat)
    bs = bars("summer")
    play(m, bs, beat, per, marimba, 1, tr, .1)
    play(m, bs, beat, per, lambda f: mbox(f, .9, .5), .22, tr + 12 - 12, .3)
    chords(m, MAJ, beat, per, [(.5, 2), (.5, 3), (1.5, 2), (1.5, 3), (2.5, 2), (2.5, 3), (3.5, 2), (3.5, 3)], lambda f: marimba(f, .4), .24, tr, -.3)
    low(m, MAJ, beat, per, (0, 1.5, 2), .34, tr)
    for i in range(16):
        for a in (0, .75, 1.5, 2.5, 3):
            m.add(wood(1250), (i * per + a) * beat, .07, .45)
        for a in np.arange(0, 4, .5):
            m.add(noise(.05, 90, 5000, 12000), (i * per + a) * beat, .035 if a % 1 else .02, -.5)
    for b in (3, 7, 11, 15):
        m.add(chime(2350), (b * per + 1.5) * beat, .13, .6)
        m.add(chime(2640), (b * per + 2.25) * beat, .08, .6)
    m.reverb(.28); save_bgm("natsu", m)

    # あき: テーマを短調にして、琴でゆっくり。鈴虫の声
    beat, tr = 60 / 76, 0
    m = Mix(16 * per * beat)
    play(m, bars(""), beat, per, lambda f: koto(f, 2.4, .55), 1, tr, .1, names=DOWN)
    chords(m, MIN, beat, per, [(.5, 1), (1, 2), (1.5, 3), (2.5, 2), (3, 3)], lambda f: koto(f, 2.0, .2), .26, tr, -.3)
    low(m, MIN, beat, per, (0,), .32, tr)
    for i, c in enumerate(MIN):
        m.add(pad(freq(CH[c][2], tr), per * beat * 1.15), i * per * beat, .035)
    for b, p in ((3, .7), (7, -.7), (11, .7), (15, -.7)):
        for k in range(2):
            m.add(suzumushi(1.3), (b * per + 1 + k * 1.75) * beat, .035, p)
    m.reverb(.45); save_bgm("aki", m)

    # ふゆ: 3拍子。ベルがしずかに鳴って、そりの鈴
    beat, per, tr = 60 / 92, 3, -2
    m = Mix(16 * per * beat)
    play(m, bars("waltz"), beat, per, lambda f: bell(f, 2.6), 1, tr, .1)
    chords(m, MAJ, beat, per, [(0, 1), (1, 2), (2, 3)], lambda f: mbox(f, 2.0, .5), .32, tr, -.3)
    low(m, MAJ, beat, per, (0,), .30, tr)
    for i, c in enumerate(MAJ):
        m.add(pad(freq(CH[c][3], tr), per * beat * 1.2), i * per * beat, .03)
        for a, v in ((0, .05), (1, .025), (2, .025)):
            m.add(noise(.12, 35, 6500, 13000), (i * per + a) * beat, v, .5)
    m.reverb(.6, 2.0); save_bgm("fuyu", m)
    (OUT / "bgm.json").write_text(json.dumps({"pre": PRE, "len": {k: round(v, 6) for k, v in LEN.items()}}))


# ---------------------------------------------------------------- 効果音
def se(name, parts, sec, peak=.6, rev=.2):
    """parts: [(音, 何秒目, 大きさ)]"""
    m = Mix(sec, wrap=False)
    for s, at, v in parts:
        m.add(s, at, v)
    if rev:
        m.reverb(rev, .8)
    s = m.b.mean(axis=0)
    s = ends(s / np.abs(s).max() * peak, .001, min(.15, sec / 3))
    mp3(OUT / f"{name}.mp3", s[None], 64)


def mb(names, step, vol=1.0, at=0.0, dur=1.0, inst=mbox):
    return [(inst(freq(n), dur), at + i * step, vol) for i, n in enumerate(names)]


def sfx():
    se("click", [(wood(1150), 0, 1)], .12, .30, 0)                                   # ボタン
    se("tap", [(wood(1700, .05), 0, 1)], .09, .16, 0)                                 # カードをさわる
    se("draw", [(noise(.13, 26, 1500, 9000), 0, 1)], .18, .22, 0)                     # 1枚引く
    t = T(.3)
    pon = ends(np.sin(2 * np.pi * (440 * t + 9 * (1 - np.exp(-t * 28)))) * np.exp(-t * 13))
    se("mate", [(pon, 0, 1)] + mb(["G5", "C6"], .07, .5, .05), 1.0, .5)               # なかまがお庭に
    se("tool", mb(["E6", "A6"], .06, .8, 0, .9), 1.0, .4)                             # どうぐ・できごと
    se("heart", mb(["C6", "E6", "G6"], .06, .8, 0, .9), 1.1, .45)                     # ハートがふえた
    se("wish", mb(["G5", "C6", "E6", "G6"], .08, .8, 0, 1.3) + [(chime(2093, 1.3), .3, .25)], 1.7, .5)   # おねがいがかなった
    se("leaf", mb(["C5", "E5", "G5", "C6", "E6"], .11, .9, 0, 1.8) + [(bell(freq("G6"), 1.8), .6, .6), (bell(freq("C6"), 1.8), .6, .5)], 2.6, .55)   # よつばの葉
    se("season", mb(["E5", "D5", "C5"], .16, .8, 0, 1.4), 1.8, .4)                    # 季節のおわり（葉はなし）
    se("miss", mb(["E4", "C4"], .12, 1, 0, .5), .7, .35, .1)                          # つかえないよ
    rip = noise(.42, 5, 1200, 9000)
    rip *= .55 + .45 * np.sign(np.sin(2 * np.pi * 47 * T(.42)[:len(rip)]))
    se("rip", [(rip, 0, 1), (noise(.2, 18, 300, 3000), .36, .5)], .65, .4, .1)        # パックをあける
    se("flip", [(noise(.07, 45, 1800, 8000), 0, .7), (wood(1500, .05), .05, .5)], .16, .28, 0)   # カードをめくる
    se("kira", mb(["E6", "G6", "B6", "E7"], .06, .7, 0, 1.2) + [(chime(3136, 1.2), .2, .25)], 1.5, .5)   # キラ
    se("gold", mb(["C5", "G5", "C6", "E6", "G6", "C7"], .075, .8, 0, 1.8) + [(bell(freq("C6"), 2.2), .5, .7), (chime(2637, 1.8), .55, .3), (chime(3520, 1.6), .75, .2)], 2.9, .6)   # ようせい
    se("clear", mb(["G4", "C5", "D5", "E5"], .15, .9, 0, 2) + mb(["G5", "E5", "G5"], .15, .9, .6, 2)
       + [(mbox(freq(n), 2.6), 1.15, .8) for n in ("C5", "E5", "G5", "C6")] + [(bell(freq("C6"), 2.6), 1.15, .6), (chime(2093, 2), 1.3, .3)], 4.0, .6)   # クリア（テーマの頭）
    se("end", mb(["G5", "E5", "D5", "C5"], .2, .8, 0, 2), 2.8, .45)                   # 1年のおわり


if __name__ == "__main__":
    bgm()
    sfx()
    print("合計", sum(p.stat().st_size for p in OUT.iterdir()) // 1024, "KB")

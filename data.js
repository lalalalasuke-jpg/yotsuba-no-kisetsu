// tools/export.py で自動生成（手で直さない）
const CARDS = [
{
"name": "さくらうさぎ",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "春いちばんに目をさます、のんびりやのうさぎ。\nくしゃみをすると、花びらがふわりと舞う。",
"img": "haru_sakurausagi",
"set": 1
},
{
"name": "ひまわりかえる",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ひまわりの帽子がお気に入りのかえる。\nお日さまを見ながら、一日じゅう歌っている。",
"img": "natsu_himawarikaeru",
"set": 1
},
{
"name": "どんぐりりす",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "どんぐりを集めるのが大好きなりす。\nかくした場所は、だいたい忘れてしまう。",
"img": "aki_donguririsu",
"set": 1
},
{
"name": "ゆきふくろう",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 4,
"text": "赤いマフラーがじまんのふくろう。\n雪の夜は、目をあけたまま半分ねている。",
"img": "fuyu_yukifukurou",
"set": 1
},
{
"name": "ゆきのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "初雪の夜にだけ、すがたを見せるようせい。\n手のひらの光で、森の道をてらしてくれる。",
"img": "yousei_yukinoyousei",
"set": 1
},
{
"name": "つくしもぐら",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "春になると、土からひょっこり顔を出すもぐら。\n頭のつくしがのびると、ちょっとじまん。",
"img": "haru_tsukushimogura",
"set": 1
},
{
"name": "ちょうちょひよこ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ちょうちょを追いかけるのが大好きなひよこ。\n菜の花畑で、いつも迷子になっている。",
"img": "haru_chouchouhiyoko",
"set": 1
},
{
"name": "たんぽぽひつじ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "毛がたんぽぽの綿毛でできたひつじ。\n風がふくと、少しずつ飛んでいく。",
"img": "haru_tanpopohitsuji",
"set": 1
},
{
"name": "いちごはりねずみ",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "背中にいちごが実るはりねずみ。\nいつも、あまいにおいがする。",
"img": "haru_ichigoharinezumi",
"set": 1
},
{
"name": "つばめゆうびん",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "春の便りをはこぶつばめ。\n手紙の中身は、ぜったいに読まない。",
"img": "haru_tsubameyuubin",
"set": 1
},
{
"name": "かきごおりペンギン",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "頭にかき氷をのせたペンギン。\n暑い日ほど、元気いっぱい。",
"img": "natsu_kakigooripenguin",
"set": 1
},
{
"name": "ほたるねずみ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "しっぽの先がぽうっと光るねずみ。\n夏の夜道を案内してくれる。",
"img": "natsu_hotarunezumi",
"set": 1
},
{
"name": "すいかかめ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 3,
"text": "甲羅がすいか柄のかめ。\nゆっくりでも、夏祭りには必ず来る。",
"img": "natsu_suikakame",
"set": 1
},
{
"name": "あさがおかたつむり",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "殻からあさがおが咲くかたつむり。\n朝だけは、とても早起き。",
"img": "natsu_asagaokatatsumuri",
"set": 1
},
{
"name": "くりいがねずみ",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "くりのイガを帽子にしたねずみ。\nなでると、ちょっとチクチク。",
"img": "aki_kuriiganezumi",
"set": 1
},
{
"name": "きのこたぬき",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 4,
"text": "きのこにばけたつもりのたぬき。\nしっぽがいつも出ている。",
"img": "aki_kinokotanuki",
"set": 1
},
{
"name": "つきみうさぎ",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "お月見だんごが大好きなうさぎ。\nさくらうさぎの、いとこ。",
"img": "aki_tsukimiusagi",
"set": 1
},
{
"name": "もみじきつね",
"season": "あき",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "しっぽの先がもみじ色にそまるきつね。\n秋が深まるほど、色がこくなる。",
"img": "aki_momijikitsune",
"set": 1
},
{
"name": "こたつねこ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "こたつから出てこないねこ。\nふゆのなかまで、いちばんのんびり。",
"img": "fuyu_kotatsuneko",
"set": 1
},
{
"name": "ゆきだるまあざらし",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "雪だるまと見分けがつかないあざらし。\n春が近づくと、ちょっとあせる。",
"img": "fuyu_yukidarumaazarashi",
"set": 1
},
{
"name": "てぶくろハムスター",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "なくした手ぶくろをさがすハムスター。\nもう片方は、たいてい寝床にある。",
"img": "fuyu_tebukurohamusutaa",
"set": 1
},
{
"name": "みかんひよこ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "みかんの皮を着たひよこ。\nちょうちょひよこの、冬のすがた。",
"img": "fuyu_mikanhiyoko",
"set": 1
},
{
"name": "ほしぞらくじら",
"season": "なつ",
"kind": "なかま",
"acorn": "3",
"power": 2,
"text": "夜空を泳ぐ、小さなくじら。\nしっぽで星をはじいて遊ぶ。",
"img": "natsu_hoshizorakujira",
"set": 1
},
{
"name": "しゃぼんだまらっこ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "しゃぼん玉をふくらませるらっこ。\nいちばん大きいのは、自分より大きい。",
"img": "natsu_shabondamarakko",
"set": 1
},
{
"name": "ラムネあひる",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ラムネのビー玉を集めるあひるの子。\nお日さまにすかして、うっとり。",
"img": "natsu_ramuneahiru",
"set": 1
},
{
"name": "ふうりんすずめ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "風鈴の音に合わせて鳴くすずめ。\n風がないと、ちょっとさびしそう。",
"img": "natsu_fuurinsuzume",
"set": 1
},
{
"name": "はなかんむりアルパカ",
"season": "はる",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "花かんむりを編むのが得意なアルパカ。\n会ったひとには、ひとつずつくれる。",
"img": "haru_hanakanmuriarupaka",
"set": 1
},
{
"name": "なのはなちょうちょ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "菜の花畑でいちばん小さなちょうちょ。\n花とまちがえられて、よくつつかれる。",
"img": "haru_nanohanachouchou",
"set": 1
},
{
"name": "ぶどうがりコアラ",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ぶどう棚にぶらさがるコアラ。\nひとつぶずつ、ていねいに味見する。",
"img": "aki_budougarikoara",
"set": 1
},
{
"name": "まつぼっくりやまね",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "まつぼっくりをまくらにするやまね。\nどこでも、すぐにねむってしまう。",
"img": "aki_matsubokkuriyamane",
"set": 1
},
{
"name": "おちばみのむし",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "落ち葉のコートを着たみのむし。\n毎日ちがう色に、着がえている。",
"img": "aki_ochibaminomushi",
"set": 1
},
{
"name": "オーロラトナカイ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "角にオーロラがかかるトナカイ。\n雪の夜だけ、しずかに光る。",
"img": "fuyu_oorooratonakai",
"set": 1
},
{
"name": "もちつきかわうそ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "おもちつきが上手なかわうそ。\nいつも、ぺったん担当。",
"img": "fuyu_mochitsukikawauso",
"set": 1
},
{
"name": "ひいらぎことり",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ひいらぎの実をくわえたことり。\nひとつだけ、だいじに持っている。",
"img": "fuyu_hiiragikotori",
"set": 1
},
{
"name": "さくらのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "つぼみを一つずつ起こしてまわる。\nその年の春は、この子から始まる。",
"img": "yousei_sakura",
"set": 1
},
{
"name": "ほしまつりのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "七夕の夜、ねがいごとを星にとどける。\n短冊の字が読めるのは、この子だけ。",
"img": "yousei_hoshimatsuri",
"set": 1
},
{
"name": "おちばのようせい",
"season": "あき",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "落ち葉でドレスを編むようせい。\nようせいの中で、いちばんおしゃれ。",
"img": "yousei_ochiba",
"set": 1
},
{
"name": "ピクニックバスケット",
"season": "はる",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "お弁当がつまったバスケット。\nなかま2人のハート＋1。",
"img": "dougu_picnic",
"set": 1,
"effect": [
"plus",
2,
1
]
},
{
"name": "じょうろ",
"season": "はる",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "芽にお水をあげる、小さなじょうろ。\nはるのなかまを1枚さがせる。",
"img": "dougu_jouro",
"set": 1,
"effect": [
"search_nakama",
"はる"
]
},
{
"name": "おはぎのようせい",
"season": "あき",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "おはぎを抱えてはなさないようせい。\nあんこが好きなひとの前にだけ、現れる。",
"img": "yousei_ohagi",
"set": 1
},
{
"name": "ぼたもちのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "ぼたんの庭にあらわれる、春のようせい。\nおはぎのようせいに、なぜかそっくり。",
"img": "yousei_botamochi",
"set": 1
},
{
"name": "ほかほかやきいも",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "落ち葉の山から出てきた、ほかほかのおいも。\nなかま1人のハート＋1。",
"img": "dougu_yakiimo",
"set": 1,
"effect": [
"plus",
1,
1
]
},
{
"name": "お花見",
"season": "はる",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "さくらの下で、みんなでお弁当。\nはるのなかま全員のハート＋1。",
"img": "dekigoto_ohanami",
"set": 1,
"effect": [
"season_all",
"はる"
]
},
{
"name": "日がさ",
"season": "なつ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "夏の日ざしからなかまを守る日がさ。\n1枚引く。なつなら2枚引く。",
"img": "dougu_higasa",
"set": 1,
"effect": [
"draw_sun"
]
},
{
"name": "うちわ",
"season": "なつ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "金魚の絵のうちわ。\nなつのなかま全員のハート＋1。",
"img": "dougu_uchiwa",
"set": 1,
"effect": [
"season_all",
"なつ"
]
},
{
"name": "虫かご",
"season": "なつ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "ほたるが1ぴき入った虫かご。\nできごとカードを1枚さがせる。",
"img": "dougu_mushikago",
"set": 1,
"effect": [
"search_kind",
"できごと"
]
},
{
"name": "ひざかけ",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "ふかふかのひざかけ。\nなかま1人のハート＋1。",
"img": "dougu_hizakake",
"set": 1,
"effect": [
"plus",
1,
1
]
},
{
"name": "もみじのしおり",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "読みかけの本にはさんだ、しおり。\n捨て札から1枚、手札にもどす。",
"img": "dougu_momijishiori",
"set": 1,
"effect": [
"recall"
]
},
{
"name": "手あみのマフラー",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "手あみのあったかいマフラー。\nふゆのなかま1人のハート＋2。",
"img": "dougu_mafuraa",
"set": 1,
"effect": [
"season_one",
"ふゆ",
2
]
},
{
"name": "湯たんぽ",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "おふとんの中の湯たんぽ。\nなかま1人のハート＋1。ふゆなら＋2。",
"img": "dougu_yutanpo",
"set": 1,
"effect": [
"plus_winter"
]
},
{
"name": "ホットココア",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "2",
"power": 0,
"text": "マシュマロ入りのホットココア。\nなかま全員のハート＋1。",
"img": "dougu_kokoa",
"set": 1,
"effect": [
"all"
]
},
{
"name": "春一番",
"season": "はる",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "とつぜんふく、春いちばんの風。\nおねがいを1枚入れかえて、1枚引く。",
"img": "dekigoto_haruichiban",
"set": 1,
"effect": [
"wish_swap"
]
},
{
"name": "夏祭り",
"season": "なつ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "ちょうちんがゆれる、夏の夜。\nなつのなかま全員のハート＋1。",
"img": "dekigoto_natsumatsuri",
"set": 1,
"effect": [
"season_all",
"なつ"
]
},
{
"name": "夕立",
"season": "なつ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "急な雨のあとに、にじがかかる。\nカードを1枚引く。",
"img": "dekigoto_yuudachi",
"set": 1,
"effect": [
"draw",
1
]
},
{
"name": "花火大会",
"season": "なつ",
"kind": "できごと",
"acorn": "2",
"power": 0,
"text": "夜空に、大きな花がひらく。\nなかま全員のハート＋1。",
"img": "dekigoto_hanabi",
"set": 1,
"effect": [
"all"
]
},
{
"name": "お月見",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "まんまるの月を、みんなで見上げる夜。\nあきのなかま全員のハート＋1。",
"img": "dekigoto_otsukimi",
"set": 1,
"effect": [
"season_all",
"あき"
]
},
{
"name": "落ち葉のたき火",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "落ち葉をあつめて、たき火をかこむ。\n「やきいも」を1枚さがせる。",
"img": "dekigoto_takibi",
"set": 1,
"effect": [
"search_name",
"ほかほかやきいも"
]
},
{
"name": "収穫祭",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "みのりの秋を、みんなでおいわい。\nなかまをもう1人、庭に出せる。",
"img": "dekigoto_shuukakusai",
"set": 1,
"effect": [
"extra_play"
]
},
{
"name": "初雪",
"season": "ふゆ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "今年はじめての雪がふる朝。\nふゆのなかま全員のハート＋1。",
"img": "dekigoto_hatsuyuki",
"set": 1,
"effect": [
"season_all",
"ふゆ"
]
},
{
"name": "雪合戦",
"season": "ふゆ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "まっしろな公園で、雪合戦。\nみんな1枚ずつ引く。",
"img": "dekigoto_yukigassen",
"set": 1,
"effect": [
"draw",
1
]
},
{
"name": "星のきれいな夜",
"season": "ふゆ",
"kind": "できごと",
"acorn": "2",
"power": 0,
"text": "空いっぱいの星を、ねころんで見る。\nようせいを1枚さがせる。",
"img": "dekigoto_hoshinoyoru",
"set": 1,
"effect": [
"search_kind",
"ようせい"
]
},
{
"name": "まっちゃたぬき",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "お茶をたてるのが得意なたぬき。\n泡がきれいだと、しっぽがゆれる。",
"img": "haru_matchatanuki",
"set": 2
},
{
"name": "わらびもちのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "ぷるぷるのわらびもちに乗ってあらわれる。\nきなこをかけると、ちょっとくしゃみ。",
"img": "yousei_warabimochi",
"set": 2
},
{
"name": "さくらもち",
"season": "はる",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "葉っぱでくるんだ、春のおもち。\nはるのなかま1人のハート＋2。",
"img": "dougu_sakuramochi",
"set": 2,
"effect": [
"season_one",
"はる",
2
]
},
{
"name": "春の野点",
"season": "はる",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "桜の下で、外でひらくお茶会。\nどうぐを1枚さがせる。",
"img": "dekigoto_nodate",
"set": 2,
"effect": [
"search_kind",
"どうぐ"
]
},
{
"name": "しだれざくらきつね",
"season": "はる",
"kind": "なかま",
"acorn": "3",
"power": 4,
"text": "しだれ桜の下にすむ、白いきつね。\nお茶会には、いつも少しおくれてくる。",
"img": "haru_shidarezakurakitsune",
"set": 2
},
{
"name": "はなみだんごいもむし",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "からだが三色だんごの、いもむし。\nお花見の席では、ちょっと目立ちすぎる。",
"img": "haru_hanamidangoimomushi",
"set": 2
},
{
"name": "ひなあられインコ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ひなあられ色の羽をもつインコ。\nひな祭りの日は、ずっとおしゃべり。",
"img": "haru_hinaarareinko",
"set": 2
},
{
"name": "いちごだいふくチンチラ",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "白くてまんまる、大福みたいなチンチラ。\nいちごをのせると、ごきげん。",
"img": "haru_ichigodaifukuchinchira",
"set": 2
},
{
"name": "かしわもちかめ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "かしわの葉にくるまってねむるかめ。\nおもちとまちがえられて、ちょっとこまる。",
"img": "haru_kashiwamochikame",
"set": 2
},
{
"name": "ちゃつみねずみ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "新茶の葉をつむ、小さなねずみ。\nいちばん上の芽だけを、そっとつむ。",
"img": "haru_chatsuminezumi",
"set": 2
},
{
"name": "うぐいすもちめじろ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "うぐいすもちが大好きなめじろ。\nうぐいすと、よくまちがえられる。",
"img": "haru_uguisumochimejiro",
"set": 2
},
{
"name": "みずだしかわせみ",
"season": "なつ",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "すずしい川べりにすむ、青いかわせみ。\n冷たい水出しのお茶を、いれてくれる。",
"img": "natsu_mizudashikawasemi",
"set": 2
},
{
"name": "あんみつたこ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "あんみつが大好きなたこ。\n八本の足で、いっぺんに八さじ。",
"img": "natsu_anmitsutako",
"set": 2
},
{
"name": "ほおずきこうもり",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ほおずきのちょうちんを下げたこうもり。\n夏の夜のお茶会を、ぽっと照らす。",
"img": "natsu_hoozukikoumori",
"set": 2
},
{
"name": "ながしそうめんパンダ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "青竹のといの前で、そうめんを待つパンダ。\nつかむのは、まだ練習中。",
"img": "natsu_nagashisoumenpanda",
"set": 2
},
{
"name": "くずざくらさわがに",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "くずざくらのように、すきとおったさわがに。\n川べりの、すずしい石の上がすき。",
"img": "natsu_kuzuzakurasawagani",
"set": 2
},
{
"name": "むぎちゃあざらし",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "麦茶のグラスをかかえたあざらし。\n氷がカランと鳴ると、目をさます。",
"img": "natsu_mugichaazarashi",
"set": 2
},
{
"name": "ところてんくらげ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ところてんみたいに、つるんとしたくらげ。\n酢じょうゆは、ちょっと苦手。",
"img": "natsu_tokorotenkurage",
"set": 2
},
{
"name": "みずようかんきんぎょ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "水ようかんの中を泳ぐ、ふしぎな金魚。\nひんやりしているのが、じまん。",
"img": "natsu_mizuyoukankingyo",
"set": 2
},
{
"name": "きんもくせいおおかみ",
"season": "あき",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "きんもくせいの香りをまとった、おおかみ。\n月の夜だけ、しずかにお茶会にあらわれる。",
"img": "aki_kinmokuseiookami",
"set": 2
},
{
"name": "くりおこわうりぼう",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "栗おこわのにおいに、さそわれてきたうりぼう。\nおかわりは、3回まで。",
"img": "aki_kuriokowauribou",
"set": 2
},
{
"name": "ねいろすずむし",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "お茶会で、すずしい音をかなでるすずむし。\nアンコールには、なかなかこたえない。",
"img": "aki_neirosuzumushi",
"set": 2
},
{
"name": "ほしがきこざる",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ほしがきを干すのが上手なこざる。\nできあがるまで、じっとがまん。",
"img": "aki_hoshigakikozaru",
"set": 2
},
{
"name": "もみじまんじゅうこじか",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "もみじ色のせなかをした子じか。\nもみじまんじゅうを、おすそわけしてくれる。",
"img": "aki_momijimanjuukojika",
"set": 2
},
{
"name": "ほうじちゃみみずく",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ほうじ茶の香りがすきなみみずく。\n夜のお茶会では、いつも聞き役。",
"img": "aki_houjichamimizuku",
"set": 2
},
{
"name": "いもようかんこぶた",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "いもようかんが大好きなこぶた。\nおなかの音で、おやつの時間がわかる。",
"img": "aki_imoyoukankobuta",
"set": 2
},
{
"name": "くりまんじゅうアナグマ",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "くりまんじゅうみたいな色のアナグマ。\n冬ごもりの前に、ひとつだけ食べる。",
"img": "aki_kurimanjuuanaguma",
"set": 2
},
{
"name": "まいづる",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 4,
"text": "お正月の空をまう、白いつる。\n羽をひろげると、空がぱっと明るくなる。",
"img": "fuyu_maizuru",
"set": 2
},
{
"name": "いろりカピバラ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "いろりのそばが、いちばんすきなカピバラ。\nお湯がわくまで、ずっとうとうと。",
"img": "fuyu_irorikapibara",
"set": 2
},
{
"name": "げんまいちゃむささび",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "玄米茶のお米をあつめる、むささび。\n木から木へ、ふわっと配達。",
"img": "fuyu_genmaichamusasabi",
"set": 2
},
{
"name": "かがみもちしばいぬ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "かがみもちのてっぺんに乗りたがる子犬。\nお正月の、いちばんのにぎやかし。",
"img": "fuyu_kagamimochishibainu",
"set": 2
},
{
"name": "やきもちハリセンボン",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "おもちと、いっしょにふくらむハリセンボン。\nふくらみすぎに、ちゅうい。",
"img": "fuyu_yakimochiharisenbon",
"set": 2
},
{
"name": "あまざけおこじょ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "あまざけで、ほっこりあたたまるおこじょ。\nほっぺが、ほんのり赤くなる。",
"img": "fuyu_amazakeokojo",
"set": 2
},
{
"name": "ゆずゆシマエナガ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ゆずが大好きな、まっ白なシマエナガ。\nゆず湯の日は、ずっとぷかぷか。",
"img": "fuyu_yuzuyushimaenaga",
"set": 2
},
{
"name": "おしるこラッコ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "おしるこのおわんを、おなかにのせたラッコ。\nおもちがのびると、とてもうれしそう。",
"img": "fuyu_oshirukorakko",
"set": 2
},
{
"name": "まっちゃのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "新茶の季節に、茶畑にあらわれる。\nこの子がいると、お茶がまろやかになる。",
"img": "yousei_matcha",
"set": 2
},
{
"name": "すいれんのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "池のすいれんの上で、お茶をたてるようせい。\nカエルたちが、いちばんのお客さん。",
"img": "yousei_suiren",
"set": 2
},
{
"name": "くりきんとんのようせい",
"season": "あき",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "栗きんとんを、ひとつずつていねいにしぼる。\n秋のお茶会は、この子がいないと始まらない。",
"img": "yousei_kurikinton",
"set": 2
},
{
"name": "つばきのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "冬のお茶室に、一輪だけさく。\nこの子が来ると、雪もしずかになる。",
"img": "yousei_tsubaki",
"set": 2
},
{
"name": "はなびらもちのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "新しい年の、はじめのお茶会にあらわれる。\n中のごぼうが、じつはちょっと苦手。",
"img": "yousei_hanabiramochi",
"set": 2
},
{
"name": "ちゃせん",
"season": "はる",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "お抹茶をたてる竹のどうぐ。\nなかま1人のハート＋1。",
"img": "dougu_chasen",
"set": 2,
"effect": [
"plus",
1,
1
]
},
{
"name": "ちゃつみかご",
"season": "はる",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "新茶をつむ竹かご。\nはるのなかまを1枚さがせる。",
"img": "dougu_chatsumikago",
"set": 2,
"effect": [
"search_nakama",
"はる"
]
},
{
"name": "すだれ",
"season": "なつ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "夏の日ざしをさえぎる、すだれ。\nなつのなかま1人のハート＋2。",
"img": "dougu_sudare",
"set": 2,
"effect": [
"season_one",
"なつ",
2
]
},
{
"name": "水出しのお茶",
"season": "なつ",
"kind": "どうぐ",
"acorn": "2",
"power": 0,
"text": "冷たくひやした、水出しのお茶。\nなかま全員のハート＋1。",
"img": "dougu_mizudashicha",
"set": 2,
"effect": [
"all"
]
},
{
"name": "かやりぶた",
"season": "なつ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "けむりがもくもく、ぶたの蚊やり。\nカードを1枚引く。",
"img": "dougu_kayaributa",
"set": 2,
"effect": [
"draw",
1
]
},
{
"name": "ほうじ茶の急須",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "香ばしい、ほうじ茶の急須。\nなかま2人のハート＋1。",
"img": "dougu_houjichanokyusu",
"set": 2,
"effect": [
"plus",
2,
1
]
},
{
"name": "ぬりのおぼん",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "お茶とおかしをはこぶ、ぬりのおぼん。\n捨て札から1枚、手札にもどす。",
"img": "dougu_nurinoobon",
"set": 2,
"effect": [
"recall"
]
},
{
"name": "くりひろいかご",
"season": "あき",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "イガもへっちゃらの、くりひろいかご。\nあきのなかま1人のハート＋2。",
"img": "dougu_kurihiroikago",
"set": 2,
"effect": [
"season_one",
"あき",
2
]
},
{
"name": "鉄びん",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "しゅんしゅんとお湯がわく鉄びん。\nなかま1人のハート＋1。ふゆなら＋2。",
"img": "dougu_tetsubin",
"set": 2,
"effect": [
"plus_winter"
]
},
{
"name": "こたつ",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "みんなで入る、ぬくぬくこたつ。\nふゆのなかま全員のハート＋1。",
"img": "dougu_kotatsu",
"set": 2,
"effect": [
"season_all",
"ふゆ"
]
},
{
"name": "おぞうに",
"season": "ふゆ",
"kind": "どうぐ",
"acorn": "1",
"power": 0,
"text": "おもちが入った、お正月のおぞうに。\nカードを1枚引く。",
"img": "dougu_ozouni",
"set": 2,
"effect": [
"draw",
1
]
},
{
"name": "ひな祭り",
"season": "はる",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "桃の花と、ひなあられでお祝い。\nなかまをもう1人、庭に出せる。",
"img": "dekigoto_hinamatsuri",
"set": 2,
"effect": [
"extra_play"
]
},
{
"name": "茶つみ",
"season": "はる",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "八十八夜の、新茶つみ。\nはるのなかま全員のハート＋1。",
"img": "dekigoto_chatsumi",
"set": 2,
"effect": [
"season_all",
"はる"
]
},
{
"name": "流しそうめん",
"season": "なつ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "竹のといを、そうめんが流れてくる。\nカードを1枚引く。",
"img": "dekigoto_nagashisoumen",
"set": 2,
"effect": [
"draw",
1
]
},
{
"name": "ほたるがり",
"season": "なつ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "夜の川で、ほたるをながめる。\nなかまを1枚さがせる。",
"img": "dekigoto_hotarugari",
"set": 2,
"effect": [
"search_kind",
"なかま"
]
},
{
"name": "打ち水",
"season": "なつ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "みんなで水をまいて、ひと涼み。\nなつのなかま全員のハート＋1。",
"img": "dekigoto_uchimizu",
"set": 2,
"effect": [
"season_all",
"なつ"
]
},
{
"name": "紅葉狩り",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "赤や黄色の山を、みんなで歩く。\nあきのなかま全員のハート＋1。",
"img": "dekigoto_momijigari",
"set": 2,
"effect": [
"season_all",
"あき"
]
},
{
"name": "炉びらき",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "お茶の新しい年をはじめる、炉びらき。\nなかま2人のハート＋1。",
"img": "dekigoto_robiraki",
"set": 2,
"effect": [
"plus",
2,
1
]
},
{
"name": "きのこがり",
"season": "あき",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "森で、きのこをさがす。\nカードを1枚引く。",
"img": "dekigoto_kinokogari",
"set": 2,
"effect": [
"draw",
1
]
},
{
"name": "初釜",
"season": "ふゆ",
"kind": "できごと",
"acorn": "2",
"power": 0,
"text": "新しい年の、はじめてのお茶会。\nなかま全員のハート＋1。",
"img": "dekigoto_hatsugama",
"set": 2,
"effect": [
"all"
]
},
{
"name": "冬至のゆず湯",
"season": "ふゆ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "ゆずをうかべた、ぽかぽかのお風呂。\nふゆのなかま全員のハート＋1。",
"img": "dekigoto_yuzuyu",
"set": 2,
"effect": [
"season_all",
"ふゆ"
]
},
{
"name": "もちつき大会",
"season": "ふゆ",
"kind": "できごと",
"acorn": "1",
"power": 0,
"text": "みんなで、ぺったんぺったん。\n「おしるこラッコ」を1枚さがせる。",
"img": "dekigoto_mochitsuki",
"set": 2,
"effect": [
"search_name",
"おしるこラッコ"
]
}
];
const STARTERS = {"はる・なつ": ["さくらうさぎ", "つくしもぐら", "ちょうちょひよこ", "たんぽぽひつじ", "いちごはりねずみ", "つばめゆうびん", "ひまわりかえる", "かきごおりペンギン", "ほたるねずみ", "すいかかめ", "あさがおかたつむり", "つきみうさぎ", "ゆきだるまあざらし", "さくらのようせい", "お花見", "ピクニックバスケット", "じょうろ", "うちわ", "夏祭り", "日がさ"], "あき・ふゆ": ["どんぐりりす", "くりいがねずみ", "きのこたぬき", "つきみうさぎ", "もみじきつね", "ゆきふくろう", "こたつねこ", "ゆきだるまあざらし", "てぶくろハムスター", "みかんひよこ", "つくしもぐら", "ひまわりかえる", "おちばのようせい", "ほかほかやきいも", "お月見", "ひざかけ", "収穫祭", "もみじのしおり", "初雪", "ホットココア"], "和のお茶会": ["まっちゃたぬき", "うぐいすもちめじろ", "かしわもちかめ", "ところてんくらげ", "むぎちゃあざらし", "あんみつたこ", "ほうじちゃみみずく", "ねいろすずむし", "くりおこわうりぼう", "おしるこラッコ", "げんまいちゃむささび", "ゆずゆシマエナガ", "まっちゃのようせい", "ちゃせん", "すだれ", "鉄びん", "さくらもち", "春の野点", "かやりぶた", "もちつき大会"]};

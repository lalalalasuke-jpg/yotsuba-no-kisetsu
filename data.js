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
"set": 1,
"en": "Sakura Bunny",
"en_text": "A sleepy bunny, first to wake in spring.\nWhen it sneezes, petals float away.",
"gl": [
"sakura"
]
},
{
"name": "ひまわりかえる",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ひまわりの帽子がお気に入りのかえる。\nお日さまを見ながら、一日じゅう歌っている。",
"img": "natsu_himawarikaeru",
"set": 1,
"en": "Sunflower Frog",
"en_text": "A frog who loves its sunflower hat.\nIt sings to the sun all day long.",
"gl": []
},
{
"name": "どんぐりりす",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "どんぐりを集めるのが大好きなりす。\nかくした場所は、だいたい忘れてしまう。",
"img": "aki_donguririsu",
"set": 1,
"en": "Acorn Squirrel",
"en_text": "A squirrel who loves collecting acorns.\nIt usually forgets where it hid them.",
"gl": []
},
{
"name": "ゆきふくろう",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 4,
"text": "赤いマフラーがじまんのふくろう。\n雪の夜は、目をあけたまま半分ねている。",
"img": "fuyu_yukifukurou",
"set": 1,
"en": "Snowy Owl",
"en_text": "An owl proud of its red scarf.\nOn snowy nights, it half-sleeps, eyes open.",
"gl": []
},
{
"name": "ゆきのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "初雪の夜にだけ、すがたを見せるようせい。\n手のひらの光で、森の道をてらしてくれる。",
"img": "yousei_yukinoyousei",
"set": 1,
"en": "Snow Fairy",
"en_text": "She appears only on the night of first snow.\nHer glowing hand lights the forest path.",
"gl": []
},
{
"name": "つくしもぐら",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "春になると、土からひょっこり顔を出すもぐら。\n頭のつくしがのびると、ちょっとじまん。",
"img": "haru_tsukushimogura",
"set": 1,
"en": "Tsukushi Mole",
"en_text": "A mole who pops out of the ground in spring.\nIt's proud when its tsukushi grows tall.",
"gl": [
"tsukushi"
]
},
{
"name": "ちょうちょひよこ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ちょうちょを追いかけるのが大好きなひよこ。\n菜の花畑で、いつも迷子になっている。",
"img": "haru_chouchouhiyoko",
"set": 1,
"en": "Butterfly Chick",
"en_text": "A chick who loves chasing butterflies.\nIt's always lost in the nanohana fields.",
"gl": [
"nanohana"
]
},
{
"name": "たんぽぽひつじ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "毛がたんぽぽの綿毛でできたひつじ。\n風がふくと、少しずつ飛んでいく。",
"img": "haru_tanpopohitsuji",
"set": 1,
"en": "Dandelion Sheep",
"en_text": "A sheep with wool of dandelion fluff.\nWhen the wind blows, bits of it fly away.",
"gl": []
},
{
"name": "いちごはりねずみ",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "背中にいちごが実るはりねずみ。\nいつも、あまいにおいがする。",
"img": "haru_ichigoharinezumi",
"set": 1,
"en": "Strawberry Hedgehog",
"en_text": "A hedgehog with strawberries on its back.\nIt always smells sweet.",
"gl": []
},
{
"name": "つばめゆうびん",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "春の便りをはこぶつばめ。\n手紙の中身は、ぜったいに読まない。",
"img": "haru_tsubameyuubin",
"set": 1,
"en": "Swallow Post",
"en_text": "A swallow who delivers spring letters.\nIt never, ever reads them.",
"gl": []
},
{
"name": "かきごおりペンギン",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "頭にかき氷をのせたペンギン。\n暑い日ほど、元気いっぱい。",
"img": "natsu_kakigooripenguin",
"set": 1,
"en": "Kakigori Penguin",
"en_text": "A penguin with kakigori on its head.\nThe hotter the day, the livelier it gets.",
"gl": [
"kakigori"
]
},
{
"name": "ほたるねずみ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "しっぽの先がぽうっと光るねずみ。\n夏の夜道を案内してくれる。",
"img": "natsu_hotarunezumi",
"set": 1,
"en": "Firefly Mouse",
"en_text": "A mouse with a softly glowing tail.\nIt guides you down summer night paths.",
"gl": []
},
{
"name": "すいかかめ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 3,
"text": "甲羅がすいか柄のかめ。\nゆっくりでも、夏祭りには必ず来る。",
"img": "natsu_suikakame",
"set": 1,
"en": "Watermelon Turtle",
"en_text": "A turtle with a watermelon-striped shell.\nSlow, but it never misses a festival.",
"gl": []
},
{
"name": "あさがおかたつむり",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "殻からあさがおが咲くかたつむり。\n朝だけは、とても早起き。",
"img": "natsu_asagaokatatsumuri",
"set": 1,
"en": "Morning Glory Snail",
"en_text": "A snail whose shell grows morning glories.\nIt's slow at everything but waking up.",
"gl": []
},
{
"name": "くりいがねずみ",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "くりのイガを帽子にしたねずみ。\nなでると、ちょっとチクチク。",
"img": "aki_kuriiganezumi",
"set": 1,
"en": "Chestnut Burr Mouse",
"en_text": "A mouse wearing a chestnut burr as a hat.\nPet it, and it's a little prickly.",
"gl": []
},
{
"name": "きのこたぬき",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 4,
"text": "きのこにばけたつもりのたぬき。\nしっぽがいつも出ている。",
"img": "aki_kinokotanuki",
"set": 1,
"en": "Mushroom Tanuki",
"en_text": "A tanuki \"disguised\" as a mushroom.\nIts tail always gives it away.",
"gl": [
"tanuki"
]
},
{
"name": "つきみうさぎ",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "お月見だんごが大好きなうさぎ。\nさくらうさぎの、いとこ。",
"img": "aki_tsukimiusagi",
"set": 1,
"en": "Moon-Viewing Bunny",
"en_text": "A bunny who loves tsukimi dango.\nSakura Bunny's cousin.",
"gl": [
"tsukimi dango",
"sakura"
]
},
{
"name": "もみじきつね",
"season": "あき",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "しっぽの先がもみじ色にそまるきつね。\n秋が深まるほど、色がこくなる。",
"img": "aki_momijikitsune",
"set": 1,
"en": "Momiji Fox",
"en_text": "A fox whose tail tip is maple red.\nThe deeper autumn gets, the redder it turns.",
"gl": [
"momiji"
]
},
{
"name": "こたつねこ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "こたつから出てこないねこ。\nふゆのなかまで、いちばんのんびり。",
"img": "fuyu_kotatsuneko",
"set": 1,
"en": "Kotatsu Cat",
"en_text": "A cat who won't come out of the kotatsu.\nThe laziest of all the Winter friends.",
"gl": [
"kotatsu"
]
},
{
"name": "ゆきだるまあざらし",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "雪だるまと見分けがつかないあざらし。\n春が近づくと、ちょっとあせる。",
"img": "fuyu_yukidarumaazarashi",
"set": 1,
"en": "Snowman Seal",
"en_text": "A seal you can't tell from a snowman.\nIt gets nervous as spring draws near.",
"gl": []
},
{
"name": "てぶくろハムスター",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "なくした手ぶくろをさがすハムスター。\nもう片方は、たいてい寝床にある。",
"img": "fuyu_tebukurohamusutaa",
"set": 1,
"en": "Mitten Hamster",
"en_text": "A hamster looking for a lost mitten.\nThe other one is usually in its bed.",
"gl": []
},
{
"name": "みかんひよこ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "みかんの皮を着たひよこ。\nちょうちょひよこの、冬のすがた。",
"img": "fuyu_mikanhiyoko",
"set": 1,
"en": "Mikan Chick",
"en_text": "A chick dressed in a mikan peel.\nButterfly Chick's winter look.",
"gl": [
"mikan"
]
},
{
"name": "ほしぞらくじら",
"season": "なつ",
"kind": "なかま",
"acorn": "3",
"power": 2,
"text": "夜空を泳ぐ、小さなくじら。\nしっぽで星をはじいて遊ぶ。",
"img": "natsu_hoshizorakujira",
"set": 1,
"en": "Starry Sky Whale",
"en_text": "A little whale swimming the night sky.\nIt flicks stars with its tail for fun.",
"gl": []
},
{
"name": "しゃぼんだまらっこ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "しゃぼん玉をふくらませるらっこ。\nいちばん大きいのは、自分より大きい。",
"img": "natsu_shabondamarakko",
"set": 1,
"en": "Bubble Otter",
"en_text": "A sea otter blowing soap bubbles.\nIts biggest bubble is bigger than the otter.",
"gl": []
},
{
"name": "ラムネあひる",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ラムネのビー玉を集めるあひるの子。\nお日さまにすかして、うっとり。",
"img": "natsu_ramuneahiru",
"set": 1,
"en": "Ramune Duckling",
"en_text": "A duckling who collects ramune marbles.\nIt holds them up to the sun, spellbound.",
"gl": [
"ramune"
]
},
{
"name": "ふうりんすずめ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "風鈴の音に合わせて鳴くすずめ。\n風がないと、ちょっとさびしそう。",
"img": "natsu_fuurinsuzume",
"set": 1,
"en": "Wind Chime Sparrow",
"en_text": "A sparrow who sings along with wind chimes.\nWithout a breeze, it looks a bit lonely.",
"gl": []
},
{
"name": "はなかんむりアルパカ",
"season": "はる",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "花かんむりを編むのが得意なアルパカ。\n会ったひとには、ひとつずつくれる。",
"img": "haru_hanakanmuriarupaka",
"set": 1,
"en": "Flower Crown Alpaca",
"en_text": "An alpaca great at weaving flower crowns.\nIt gives one to everyone it meets.",
"gl": []
},
{
"name": "なのはなちょうちょ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "菜の花畑でいちばん小さなちょうちょ。\n花とまちがえられて、よくつつかれる。",
"img": "haru_nanohanachouchou",
"set": 1,
"en": "Nanohana Butterfly",
"en_text": "The tiniest butterfly in the nanohana field.\nBirds often mistake it for a flower.",
"gl": [
"nanohana"
]
},
{
"name": "ぶどうがりコアラ",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ぶどう棚にぶらさがるコアラ。\nひとつぶずつ、ていねいに味見する。",
"img": "aki_budougarikoara",
"set": 1,
"en": "Grape-Picking Koala",
"en_text": "A koala hanging from the grape trellis.\nIt tastes each grape, one by one.",
"gl": []
},
{
"name": "まつぼっくりやまね",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "まつぼっくりをまくらにするやまね。\nどこでも、すぐにねむってしまう。",
"img": "aki_matsubokkuriyamane",
"set": 1,
"en": "Pinecone Dormouse",
"en_text": "A dormouse with a pinecone pillow.\nIt falls asleep anywhere, instantly.",
"gl": []
},
{
"name": "おちばみのむし",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "落ち葉のコートを着たみのむし。\n毎日ちがう色に、着がえている。",
"img": "aki_ochibaminomushi",
"set": 1,
"en": "Leafy Bagworm",
"en_text": "A bagworm in a coat of fallen leaves.\nIt changes colors every day.",
"gl": []
},
{
"name": "オーロラトナカイ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "角にオーロラがかかるトナカイ。\n雪の夜だけ、しずかに光る。",
"img": "fuyu_oorooratonakai",
"set": 1,
"en": "Aurora Reindeer",
"en_text": "A reindeer with auroras on its antlers.\nIt glows softly, only on snowy nights.",
"gl": []
},
{
"name": "もちつきかわうそ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "おもちつきが上手なかわうそ。\nいつも、ぺったん担当。",
"img": "fuyu_mochitsukikawauso",
"set": 1,
"en": "Mochitsuki Otter",
"en_text": "An otter who's great at pounding mochi.\nAlways the one swinging the mallet.",
"gl": [
"mochitsuki",
"mochi"
]
},
{
"name": "ひいらぎことり",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ひいらぎの実をくわえたことり。\nひとつだけ、だいじに持っている。",
"img": "fuyu_hiiragikotori",
"set": 1,
"en": "Holly Bird",
"en_text": "A little bird holding a holly berry.\nIt treasures just that one.",
"gl": []
},
{
"name": "さくらのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "つぼみを一つずつ起こしてまわる。\nその年の春は、この子から始まる。",
"img": "yousei_sakura",
"set": 1,
"en": "Sakura Fairy",
"en_text": "She wakes the buds up, one by one.\nEach spring begins with her.",
"gl": [
"sakura"
]
},
{
"name": "ほしまつりのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "七夕の夜、ねがいごとを星にとどける。\n短冊の字が読めるのは、この子だけ。",
"img": "yousei_hoshimatsuri",
"set": 1,
"en": "Star Festival Fairy",
"en_text": "She carries Tanabata wishes to the stars.\nOnly she can read every tanzaku.",
"gl": [
"tanabata",
"tanzaku"
]
},
{
"name": "おちばのようせい",
"season": "あき",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "落ち葉でドレスを編むようせい。\nようせいの中で、いちばんおしゃれ。",
"img": "yousei_ochiba",
"set": 1,
"en": "Fallen Leaf Fairy",
"en_text": "A fairy who weaves dresses of fallen leaves.\nThe most stylish of all the fairies.",
"gl": []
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
"en": "Picnic Basket",
"en_text": "A basket packed with bento.\n+1 heart to 2 friends.",
"gl": [
"bento"
],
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
"en": "Watering Can",
"en_text": "A little can for watering sprouts.\nSearch for 1 Spring friend.",
"gl": [],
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
"set": 1,
"en": "Ohagi Fairy",
"en_text": "A fairy who won't let go of her ohagi.\nShe appears only to those who love anko.",
"gl": [
"ohagi",
"anko"
]
},
{
"name": "ぼたもちのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "ぼたんの庭にあらわれる、春のようせい。\nおはぎのようせいに、なぜかそっくり。",
"img": "yousei_botamochi",
"set": 1,
"en": "Botamochi Fairy",
"en_text": "A spring fairy of the peony garden.\nSomehow, she looks just like Ohagi Fairy.",
"gl": [
"botamochi",
"ohagi"
]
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
"en": "Warm Yaki-imo",
"en_text": "A hot sweet potato from the leaf pile.\n+1 heart to 1 friend.",
"gl": [
"yaki-imo"
],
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
"en": "Hanami",
"en_text": "A picnic together under the cherry trees.\n+1 heart to all Spring friends.",
"gl": [
"hanami"
],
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
"en": "Parasol",
"en_text": "A parasol that shades friends from the sun.\nDraw 1. In Summer, draw 2.",
"gl": [],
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
"en": "Uchiwa",
"en_text": "A round fan painted with a goldfish.\n+1 heart to all Summer friends.",
"gl": [
"uchiwa"
],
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
"en": "Bug Cage",
"en_text": "A bug cage with one firefly inside.\nSearch for 1 Event.",
"gl": [],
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
"en": "Lap Blanket",
"en_text": "A soft, fluffy lap blanket.\n+1 heart to 1 friend.",
"gl": [],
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
"en": "Momiji Bookmark",
"en_text": "A maple leaf tucked in a half-read book.\nReturn 1 card from discard to hand.",
"gl": [
"momiji"
],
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
"en": "Hand-Knit Scarf",
"en_text": "A warm, hand-knit scarf.\n+2 hearts to 1 Winter friend.",
"gl": [],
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
"en": "Hot Water Bottle",
"en_text": "A hot water bottle tucked in the futon.\n+1 heart to 1 friend. +2 in Winter.",
"gl": [],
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
"en": "Hot Cocoa",
"en_text": "Hot cocoa with marshmallows.\n+1 heart to all friends.",
"gl": [],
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
"en": "First Spring Wind",
"en_text": "A sudden gust, the first wind of spring.\nSwap 1 Wish, then draw 1.",
"gl": [],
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
"en": "Summer Festival",
"en_text": "Lanterns sway on a summer night.\n+1 heart to all Summer friends.",
"gl": [],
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
"en": "Evening Shower",
"en_text": "After a sudden rain, a rainbow appears.\nDraw 1 card.",
"gl": [],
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
"en": "Fireworks Show",
"en_text": "Big flowers bloom in the night sky.\n+1 heart to all friends.",
"gl": [],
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
"en": "Tsukimi",
"en_text": "A night of gazing at the full moon together.\n+1 heart to all Autumn friends.",
"gl": [
"tsukimi"
],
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
"en": "Leaf Bonfire",
"en_text": "Gathering fallen leaves for a bonfire.\nSearch for 1 \"Warm Yaki-imo.\"",
"gl": [
"yaki-imo"
],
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
"en": "Harvest Festival",
"en_text": "Celebrating autumn's harvest together.\nPlay 1 more friend to the garden.",
"gl": [],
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
"en": "First Snow",
"en_text": "A morning with the year's first snowfall.\n+1 heart to all Winter friends.",
"gl": [],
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
"en": "Snowball Fight",
"en_text": "A snowball fight in a snow-white park.\nEveryone draws 1 card.",
"gl": [],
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
"en": "Starry Night",
"en_text": "Lying back to watch a sky full of stars.\nSearch for 1 Fairy.",
"gl": [],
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
"set": 2,
"en": "Matcha Tanuki",
"en_text": "A tanuki who's great at whisking tea.\nWhen the foam is perfect, its tail wags.",
"gl": [
"matcha",
"tanuki"
]
},
{
"name": "わらびもちのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "ぷるぷるのわらびもちに乗ってあらわれる。\nきなこをかけると、ちょっとくしゃみ。",
"img": "yousei_warabimochi",
"set": 2,
"en": "Warabi-mochi Fairy",
"en_text": "She arrives riding a wobbly warabi-mochi.\nKinako makes her sneeze a little.",
"gl": [
"warabi-mochi",
"kinako"
]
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
"en": "Sakura-mochi",
"en_text": "Spring mochi wrapped in a cherry leaf.\n+2 hearts to 1 Spring friend.",
"gl": [
"sakura-mochi",
"mochi"
],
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
"en": "Spring Nodate",
"en_text": "A tea party outdoors, under the cherry trees.\nSearch for 1 Tool.",
"gl": [
"nodate"
],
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
"set": 2,
"en": "Weeping Cherry Fox",
"en_text": "A white fox living under a weeping cherry.\nIt's always a little late to tea.",
"gl": []
},
{
"name": "はなみだんごいもむし",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "からだが三色だんごの、いもむし。\nお花見の席では、ちょっと目立ちすぎる。",
"img": "haru_hanamidangoimomushi",
"set": 2,
"en": "Hanami Dango Caterpillar",
"en_text": "A caterpillar shaped like hanami dango.\nIt stands out a bit too much at hanami.",
"gl": [
"hanami dango",
"hanami",
"dango"
]
},
{
"name": "ひなあられインコ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ひなあられ色の羽をもつインコ。\nひな祭りの日は、ずっとおしゃべり。",
"img": "haru_hinaarareinko",
"set": 2,
"en": "Hina-arare Parakeet",
"en_text": "A parakeet with hina-arare colored wings.\nOn Hinamatsuri, it chatters all day.",
"gl": [
"hina-arare",
"hinamatsuri"
]
},
{
"name": "いちごだいふくチンチラ",
"season": "はる",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "白くてまんまる、大福みたいなチンチラ。\nいちごをのせると、ごきげん。",
"img": "haru_ichigodaifukuchinchira",
"set": 2,
"en": "Ichigo Daifuku Chinchilla",
"en_text": "A chinchilla, white and round like daifuku.\nTop it with a strawberry to make it happy.",
"gl": [
"ichigo daifuku",
"daifuku"
]
},
{
"name": "かしわもちかめ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "かしわの葉にくるまってねむるかめ。\nおもちとまちがえられて、ちょっとこまる。",
"img": "haru_kashiwamochikame",
"set": 2,
"en": "Kashiwa-mochi Turtle",
"en_text": "A turtle napping wrapped in an oak leaf.\nPeople keep mistaking it for mochi.",
"gl": [
"kashiwa-mochi",
"mochi"
]
},
{
"name": "ちゃつみねずみ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "新茶の葉をつむ、小さなねずみ。\nいちばん上の芽だけを、そっとつむ。",
"img": "haru_chatsuminezumi",
"set": 2,
"en": "Tea-Picking Mouse",
"en_text": "A tiny mouse picking new tea leaves.\nIt gently plucks only the top buds.",
"gl": []
},
{
"name": "うぐいすもちめじろ",
"season": "はる",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "うぐいすもちが大好きなめじろ。\nうぐいすと、よくまちがえられる。",
"img": "haru_uguisumochimejiro",
"set": 2,
"en": "Uguisu-mochi White-eye",
"en_text": "A white-eye who loves uguisu-mochi.\nOften mistaken for a bush warbler.",
"gl": [
"uguisu-mochi"
]
},
{
"name": "みずだしかわせみ",
"season": "なつ",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "すずしい川べりにすむ、青いかわせみ。\n冷たい水出しのお茶を、いれてくれる。",
"img": "natsu_mizudashikawasemi",
"set": 2,
"en": "Cold-Brew Kingfisher",
"en_text": "A blue kingfisher by the cool riverside.\nIt makes you cold-brewed tea.",
"gl": []
},
{
"name": "あんみつたこ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "あんみつが大好きなたこ。\n八本の足で、いっぺんに八さじ。",
"img": "natsu_anmitsutako",
"set": 2,
"en": "Anmitsu Octopus",
"en_text": "An octopus who loves anmitsu.\nEight arms, eight spoonfuls at once.",
"gl": [
"anmitsu"
]
},
{
"name": "ほおずきこうもり",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ほおずきのちょうちんを下げたこうもり。\n夏の夜のお茶会を、ぽっと照らす。",
"img": "natsu_hoozukikoumori",
"set": 2,
"en": "Hozuki Bat",
"en_text": "A bat carrying a hozuki lantern.\nIt lights up summer night tea parties.",
"gl": [
"hozuki"
]
},
{
"name": "ながしそうめんパンダ",
"season": "なつ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "青竹のといの前で、そうめんを待つパンダ。\nつかむのは、まだ練習中。",
"img": "natsu_nagashisoumenpanda",
"set": 2,
"en": "Nagashi Somen Panda",
"en_text": "A panda waiting by the bamboo somen chute.\nStill practicing how to catch the noodles.",
"gl": [
"nagashi somen",
"somen"
]
},
{
"name": "くずざくらさわがに",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "くずざくらのように、すきとおったさわがに。\n川べりの、すずしい石の上がすき。",
"img": "natsu_kuzuzakurasawagani",
"set": 2,
"en": "Kuzu-zakura Crab",
"en_text": "A river crab, clear as kuzu-zakura.\nIt loves cool stones by the stream.",
"gl": [
"kuzu-zakura"
]
},
{
"name": "むぎちゃあざらし",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "麦茶のグラスをかかえたあざらし。\n氷がカランと鳴ると、目をさます。",
"img": "natsu_mugichaazarashi",
"set": 2,
"en": "Mugicha Seal",
"en_text": "A seal hugging a glass of mugicha.\nThe clink of ice wakes it up.",
"gl": [
"mugicha"
]
},
{
"name": "ところてんくらげ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "ところてんみたいに、つるんとしたくらげ。\n酢じょうゆは、ちょっと苦手。",
"img": "natsu_tokorotenkurage",
"set": 2,
"en": "Tokoroten Jellyfish",
"en_text": "A jellyfish as slippery as tokoroten.\nNot a fan of vinegar soy sauce.",
"gl": [
"tokoroten"
]
},
{
"name": "みずようかんきんぎょ",
"season": "なつ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "水ようかんの中を泳ぐ、ふしぎな金魚。\nひんやりしているのが、じまん。",
"img": "natsu_mizuyoukankingyo",
"set": 2,
"en": "Mizu-yokan Goldfish",
"en_text": "A curious goldfish swimming in mizu-yokan.\nIt's proud of staying nice and cool.",
"gl": [
"mizu-yokan"
]
},
{
"name": "きんもくせいおおかみ",
"season": "あき",
"kind": "なかま",
"acorn": "3",
"power": 3,
"text": "きんもくせいの香りをまとった、おおかみ。\n月の夜だけ、しずかにお茶会にあらわれる。",
"img": "aki_kinmokuseiookami",
"set": 2,
"en": "Kinmokusei Wolf",
"en_text": "A wolf wrapped in kinmokusei's sweet scent.\nIt joins tea quietly on moonlit nights.",
"gl": [
"kinmokusei"
]
},
{
"name": "くりおこわうりぼう",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "栗おこわのにおいに、さそわれてきたうりぼう。\nおかわりは、3回まで。",
"img": "aki_kuriokowauribou",
"set": 2,
"en": "Kuri Okowa Piglet",
"en_text": "A wild boar piglet lured by kuri okowa.\nSeconds? Up to three times.",
"gl": [
"kuri okowa"
]
},
{
"name": "ねいろすずむし",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "お茶会で、すずしい音をかなでるすずむし。\nアンコールには、なかなかこたえない。",
"img": "aki_neirosuzumushi",
"set": 2,
"en": "Melody Cricket",
"en_text": "A bell cricket playing cool tunes at tea.\nIt rarely answers calls for an encore.",
"gl": []
},
{
"name": "ほしがきこざる",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ほしがきを干すのが上手なこざる。\nできあがるまで、じっとがまん。",
"img": "aki_hoshigakikozaru",
"set": 2,
"en": "Hoshigaki Monkey",
"en_text": "A little monkey great at making hoshigaki.\nIt waits patiently until they're done.",
"gl": [
"hoshigaki"
]
},
{
"name": "もみじまんじゅうこじか",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "もみじ色のせなかをした子じか。\nもみじまんじゅうを、おすそわけしてくれる。",
"img": "aki_momijimanjuukojika",
"set": 2,
"en": "Momiji Manju Fawn",
"en_text": "A fawn with a maple-colored back.\nIt shares its momiji manju with you.",
"gl": [
"momiji manju",
"momiji"
]
},
{
"name": "ほうじちゃみみずく",
"season": "あき",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "ほうじ茶の香りがすきなみみずく。\n夜のお茶会では、いつも聞き役。",
"img": "aki_houjichamimizuku",
"set": 2,
"en": "Hojicha Owl",
"en_text": "An owl who loves the aroma of hojicha.\nAt night tea parties, it's the listener.",
"gl": [
"hojicha"
]
},
{
"name": "いもようかんこぶた",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "いもようかんが大好きなこぶた。\nおなかの音で、おやつの時間がわかる。",
"img": "aki_imoyoukankobuta",
"set": 2,
"en": "Imo-yokan Piglet",
"en_text": "A piglet who loves imo-yokan.\nIts rumbling tummy says it's snack time.",
"gl": [
"imo-yokan"
]
},
{
"name": "くりまんじゅうアナグマ",
"season": "あき",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "くりまんじゅうみたいな色のアナグマ。\n冬ごもりの前に、ひとつだけ食べる。",
"img": "aki_kurimanjuuanaguma",
"set": 2,
"en": "Kuri Manju Badger",
"en_text": "A badger the color of kuri manju.\nIt eats just one before hibernating.",
"gl": [
"kuri manju"
]
},
{
"name": "まいづる",
"season": "ふゆ",
"kind": "なかま",
"acorn": "3",
"power": 4,
"text": "お正月の空をまう、白いつる。\n羽をひろげると、空がぱっと明るくなる。",
"img": "fuyu_maizuru",
"set": 2,
"en": "Dancing Crane",
"en_text": "A white crane dancing in the New Year sky.\nIts open wings make the sky shine.",
"gl": []
},
{
"name": "いろりカピバラ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "いろりのそばが、いちばんすきなカピバラ。\nお湯がわくまで、ずっとうとうと。",
"img": "fuyu_irorikapibara",
"set": 2,
"en": "Irori Capybara",
"en_text": "A capybara who loves sitting by the irori.\nIt dozes until the water boils.",
"gl": [
"irori"
]
},
{
"name": "げんまいちゃむささび",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "玄米茶のお米をあつめる、むささび。\n木から木へ、ふわっと配達。",
"img": "fuyu_genmaichamusasabi",
"set": 2,
"en": "Genmaicha Flying Squirrel",
"en_text": "A flying squirrel gathering genmaicha rice.\nIt glides from tree to tree to deliver it.",
"gl": [
"genmaicha"
]
},
{
"name": "かがみもちしばいぬ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "かがみもちのてっぺんに乗りたがる子犬。\nお正月の、いちばんのにぎやかし。",
"img": "fuyu_kagamimochishibainu",
"set": 2,
"en": "Kagami-mochi Shiba",
"en_text": "A puppy eager to sit atop the kagami-mochi.\nThe life of the New Year party.",
"gl": [
"kagami-mochi",
"shiba"
]
},
{
"name": "やきもちハリセンボン",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 1,
"text": "おもちと、いっしょにふくらむハリセンボン。\nふくらみすぎに、ちゅうい。",
"img": "fuyu_yakimochiharisenbon",
"set": 2,
"en": "Yaki-mochi Pufferfish",
"en_text": "A pufferfish that puffs up with the mochi.\nCareful not to puff too much!",
"gl": [
"yaki-mochi",
"mochi"
]
},
{
"name": "あまざけおこじょ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "あまざけで、ほっこりあたたまるおこじょ。\nほっぺが、ほんのり赤くなる。",
"img": "fuyu_amazakeokojo",
"set": 2,
"en": "Amazake Stoat",
"en_text": "A stoat warmed up by amazake.\nIts cheeks turn a little pink.",
"gl": [
"amazake"
]
},
{
"name": "ゆずゆシマエナガ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "1",
"power": 2,
"text": "ゆずが大好きな、まっ白なシマエナガ。\nゆず湯の日は、ずっとぷかぷか。",
"img": "fuyu_yuzuyushimaenaga",
"set": 2,
"en": "Yuzu-yu Shima-enaga",
"en_text": "A snow-white shima-enaga who loves yuzu.\nOn yuzu-yu days, it floats all day long.",
"gl": [
"yuzu-yu",
"shima-enaga",
"yuzu"
]
},
{
"name": "おしるこラッコ",
"season": "ふゆ",
"kind": "なかま",
"acorn": "2",
"power": 3,
"text": "おしるこのおわんを、おなかにのせたラッコ。\nおもちがのびると、とてもうれしそう。",
"img": "fuyu_oshirukorakko",
"set": 2,
"en": "Oshiruko Otter",
"en_text": "A sea otter with oshiruko on its tummy.\nHappy whenever the mochi stretches.",
"gl": [
"oshiruko",
"mochi"
]
},
{
"name": "まっちゃのようせい",
"season": "はる",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "新茶の季節に、茶畑にあらわれる。\nこの子がいると、お茶がまろやかになる。",
"img": "yousei_matcha",
"set": 2,
"en": "Matcha Fairy",
"en_text": "She appears in the tea fields each spring.\nWith her around, tea tastes mellower.",
"gl": [
"matcha"
]
},
{
"name": "すいれんのようせい",
"season": "なつ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "池のすいれんの上で、お茶をたてるようせい。\nカエルたちが、いちばんのお客さん。",
"img": "yousei_suiren",
"set": 2,
"en": "Water Lily Fairy",
"en_text": "She makes tea atop the pond's water lilies.\nThe frogs are her favorite guests.",
"gl": []
},
{
"name": "くりきんとんのようせい",
"season": "あき",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "栗きんとんを、ひとつずつていねいにしぼる。\n秋のお茶会は、この子がいないと始まらない。",
"img": "yousei_kurikinton",
"set": 2,
"en": "Kuri Kinton Fairy",
"en_text": "She shapes each kuri kinton with care.\nNo autumn tea party starts without her.",
"gl": [
"kuri kinton"
]
},
{
"name": "つばきのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "冬のお茶室に、一輪だけさく。\nこの子が来ると、雪もしずかになる。",
"img": "yousei_tsubaki",
"set": 2,
"en": "Camellia Fairy",
"en_text": "She blooms alone in the winter tearoom.\nWhen she comes, even the snow falls quiet.",
"gl": []
},
{
"name": "はなびらもちのようせい",
"season": "ふゆ",
"kind": "ようせい",
"acorn": "金",
"power": 7,
"text": "新しい年の、はじめのお茶会にあらわれる。\n中のごぼうが、じつはちょっと苦手。",
"img": "yousei_hanabiramochi",
"set": 2,
"en": "Hanabira-mochi Fairy",
"en_text": "She visits the year's first tea party.\nSecretly, she's not fond of the burdock.",
"gl": [
"hanabira-mochi"
]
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
"en": "Chasen",
"en_text": "A bamboo whisk for making matcha.\n+1 heart to 1 friend.",
"gl": [
"chasen",
"matcha"
],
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
"en": "Tea-Picking Basket",
"en_text": "A bamboo basket for picking new tea.\nSearch for 1 Spring friend.",
"gl": [],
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
"en": "Sudare",
"en_text": "A bamboo blind that blocks summer sun.\n+2 hearts to 1 Summer friend.",
"gl": [
"sudare"
],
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
"en": "Cold-Brew Tea",
"en_text": "Tea slowly brewed in cold water.\n+1 heart to all friends.",
"gl": [],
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
"en": "Kayari Pig",
"en_text": "A pig-shaped holder for mosquito coils.\nDraw 1 card.",
"gl": [
"kayari"
],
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
"en": "Hojicha Kyusu",
"en_text": "A kyusu full of toasty hojicha.\n+1 heart to 2 friends.",
"gl": [
"hojicha",
"kyusu"
],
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
"en": "Lacquer Tray",
"en_text": "A lacquer tray for tea and sweets.\nReturn 1 card from discard to hand.",
"gl": [],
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
"en": "Chestnut Basket",
"en_text": "A basket that laughs off spiky burrs.\n+2 hearts to 1 Autumn friend.",
"gl": [],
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
"en": "Tetsubin",
"en_text": "An iron kettle, softly hissing as it boils.\n+1 heart to 1 friend. +2 in Winter.",
"gl": [
"tetsubin"
],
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
"en": "Kotatsu",
"en_text": "A cozy kotatsu for everyone to share.\n+1 heart to all Winter friends.",
"gl": [
"kotatsu"
],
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
"en": "Ozoni",
"en_text": "New Year's soup with mochi in it.\nDraw 1 card.",
"gl": [
"ozoni",
"mochi"
],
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
"en": "Hinamatsuri",
"en_text": "Peach blossoms, hina-arare, and smiles.\nPlay 1 more friend to the garden.",
"gl": [
"hinamatsuri",
"hina-arare"
],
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
"en": "Tea Picking",
"en_text": "Picking new tea on the 88th night of spring.\n+1 heart to all Spring friends.",
"gl": [],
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
"en": "Nagashi Somen",
"en_text": "Somen noodles flow down a bamboo chute.\nDraw 1 card.",
"gl": [
"nagashi somen",
"somen"
],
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
"en": "Firefly Watching",
"en_text": "Watching fireflies by the night river.\nSearch for 1 friend.",
"gl": [],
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
"en": "Uchimizu",
"en_text": "Sprinkling water together to cool off.\n+1 heart to all Summer friends.",
"gl": [
"uchimizu"
],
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
"en": "Momijigari",
"en_text": "Walking through red and yellow mountains.\n+1 heart to all Autumn friends.",
"gl": [
"momijigari"
],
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
"en": "Robiraki",
"en_text": "Opening the hearth for the tea new year.\n+1 heart to 2 friends.",
"gl": [
"robiraki"
],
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
"en": "Mushroom Hunting",
"en_text": "Searching for mushrooms in the forest.\nDraw 1 card.",
"gl": [],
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
"en": "Hatsugama",
"en_text": "The very first tea party of the new year.\n+1 heart to all friends.",
"gl": [
"hatsugama"
],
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
"en": "Solstice Yuzu-yu",
"en_text": "A warm bath with yuzu floating in it.\n+1 heart to all Winter friends.",
"gl": [
"yuzu-yu",
"yuzu"
],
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
"en": "Mochitsuki Party",
"en_text": "Pounding mochi together, pettan pettan!\nSearch for 1 \"Oshiruko Otter.\"",
"gl": [
"mochitsuki",
"mochi",
"pettan",
"oshiruko"
],
"effect": [
"search_name",
"おしるこラッコ"
]
}
];
const GLOSSARY = {
"amazake": "A sweet, warm drink made from rice.",
"anko": "Sweet red bean paste.",
"anmitsu": "A dessert of agar jelly, fruit, and sweet bean paste.",
"bento": "A packed lunch in a box.",
"botamochi": "A soft, sticky rice cake covered in sweet bean paste, eaten in spring.",
"chasen": "A bamboo whisk used to make matcha.",
"daifuku": "Soft, round mochi filled with sweet bean paste.",
"dango": "Sweet rice dumplings on a skewer.",
"genmaicha": "Green tea mixed with roasted brown rice.",
"hanabira-mochi": "A soft pink-and-white New Year sweet with burdock inside.",
"hanami": "Picnicking under the cherry blossoms in spring.",
"hanami dango": "Pink, white, and green dango eaten while viewing cherry blossoms.",
"hatsugama": "The first tea ceremony of the new year.",
"hina-arare": "Colorful sweet rice crackers for Hinamatsuri.",
"hinamatsuri": "The Doll Festival on March 3, a day to wish for girls' health and happiness.",
"hojicha": "Roasted green tea with a warm, toasty aroma.",
"hoshigaki": "Persimmons hung up and dried until sweet.",
"hozuki": "Chinese lantern plant, with orange, lantern-shaped pods.",
"ichigo daifuku": "Daifuku with a whole strawberry inside (ichigo = strawberry).",
"imo-yokan": "A soft cake made from sweet potatoes.",
"irori": "A sunken fireplace in old Japanese homes.",
"kagami-mochi": "Two round mochi stacked up as a New Year decoration.",
"kakigori": "Shaved ice topped with sweet syrup.",
"kashiwa-mochi": "Mochi wrapped in an oak leaf, eaten on Children's Day (May 5).",
"kayari": "A pot for burning mosquito coils; pig-shaped ones are classic.",
"kinako": "Roasted soybean flour, nutty and sweet.",
"kinmokusei": "Fragrant orange osmanthus that blooms in autumn.",
"kotatsu": "A low table with a heater and a blanket. Hard to leave!",
"kuri kinton": "A sweet made of mashed chestnuts (kuri = chestnut).",
"kuri manju": "A baked bun filled with chestnut and bean paste.",
"kuri okowa": "Sticky rice steamed with chestnuts.",
"kuzu-zakura": "A clear, jiggly summer sweet of bean paste wrapped in kudzu starch jelly.",
"kyusu": "A Japanese teapot with a side handle.",
"matcha": "Powdered green tea, whisked into a foamy drink.",
"mikan": "A Japanese mandarin orange, a winter favorite.",
"mizu-yokan": "A soft, cool bean jelly enjoyed in summer.",
"mochi": "Chewy, stretchy rice cake.",
"mochitsuki": "Pounding rice into mochi with a big wooden mallet.",
"momiji": "Japanese maple, famous for its red autumn leaves.",
"momiji manju": "A small cake shaped like a maple leaf, with a sweet filling.",
"momijigari": "Going out to enjoy the autumn leaves.",
"mugicha": "Roasted barley tea, served cold in summer.",
"nagashi somen": "Somen flowing down a bamboo chute. Catch them with chopsticks!",
"nanohana": "Bright yellow rapeseed flowers that bloom in spring.",
"nodate": "A tea ceremony held outdoors.",
"ohagi": "A soft, sticky rice cake covered in sweet bean paste, eaten in autumn.",
"oshiruko": "Warm, sweet red bean soup, often served with mochi.",
"ozoni": "New Year's soup with mochi. Every region has its own recipe.",
"pettan": "The sound of the mallet pounding mochi.",
"ramune": "A soda in a glass bottle sealed with a marble.",
"robiraki": "Opening the tearoom's hearth in autumn, the \"new year\" of tea.",
"sakura": "Cherry blossoms.",
"sakura-mochi": "Pink mochi wrapped in a salted cherry leaf.",
"shiba": "Shiba Inu, a small Japanese dog breed.",
"shima-enaga": "A fluffy, snow-white little bird from Hokkaido.",
"somen": "Very thin white noodles, eaten cold in summer.",
"sudare": "A rolled bamboo blind that blocks the sun.",
"tanabata": "The Star Festival on July 7. People write wishes on tanzaku.",
"tanuki": "A Japanese raccoon dog, said in stories to be a playful shape-shifter.",
"tanzaku": "Paper strips for writing Tanabata wishes.",
"tetsubin": "A cast-iron kettle.",
"tokoroten": "Clear, slippery noodles made from seaweed jelly.",
"tsukimi": "Moon viewing on autumn's full-moon night.",
"tsukimi dango": "Round white dango offered to the moon on moon-viewing night.",
"tsukushi": "Young horsetail shoots that pop up in early spring.",
"uchimizu": "Sprinkling water on the ground to cool off in summer.",
"uchiwa": "A round, flat hand fan.",
"uguisu-mochi": "Green mochi named after the uguisu (bush warbler).",
"warabi-mochi": "Jiggly mochi made from bracken starch, dusted with kinako.",
"yaki-imo": "Roasted sweet potato, a warm autumn treat.",
"yaki-mochi": "Grilled mochi that puffs up as it cooks.",
"yuzu": "A fragrant Japanese citrus fruit.",
"yuzu-yu": "A bath with yuzu floating in it, taken on the winter solstice."
};
const STARTERS = {"はる・なつ": ["さくらうさぎ", "つくしもぐら", "ちょうちょひよこ", "たんぽぽひつじ", "いちごはりねずみ", "つばめゆうびん", "ひまわりかえる", "かきごおりペンギン", "ほたるねずみ", "すいかかめ", "あさがおかたつむり", "つきみうさぎ", "ゆきだるまあざらし", "さくらのようせい", "お花見", "ピクニックバスケット", "じょうろ", "うちわ", "夏祭り", "日がさ"], "あき・ふゆ": ["どんぐりりす", "くりいがねずみ", "きのこたぬき", "つきみうさぎ", "もみじきつね", "ゆきふくろう", "こたつねこ", "ゆきだるまあざらし", "てぶくろハムスター", "みかんひよこ", "つくしもぐら", "ひまわりかえる", "おちばのようせい", "ほかほかやきいも", "お月見", "ひざかけ", "収穫祭", "もみじのしおり", "初雪", "ホットココア"], "和のお茶会": ["まっちゃたぬき", "うぐいすもちめじろ", "かしわもちかめ", "ところてんくらげ", "むぎちゃあざらし", "あんみつたこ", "ほうじちゃみみずく", "ねいろすずむし", "くりおこわうりぼう", "おしるこラッコ", "げんまいちゃむささび", "ゆずゆシマエナガ", "まっちゃのようせい", "ちゃせん", "すだれ", "鉄びん", "さくらもち", "春の野点", "かやりぶた", "もちつき大会"]};

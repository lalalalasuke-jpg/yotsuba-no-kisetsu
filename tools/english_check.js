// 英語チェック用の一覧を作る（Gemini に見てもらう）: node tools/english_check.js 出力先.txt
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8').replace(/\r/g, ''), src = html.split('<script>')[1].split('</script>')[0];
const {CARDS, GLOSSARY} = new Function(fs.readFileSync(path.join(R, 'data.js'), 'utf8') + ';return {CARDS,GLOSSARY}')();
// i から始まる引数1つの終わり（, か ) ）をさがす
function argEnd(s, i){ let d = 0; const st = [];
  for(; i < s.length; i++){ const c = s[i], q = st[st.length-1];
    if(q && q !== '{'){ if(c === '\\') i++; else if(c === q) st.pop(); else if(q === '`' && c === '$' && s[i+1] === '{'){ st.push('{'); i++; } continue; }
    if(c === '"' || c === "'" || c === '`') st.push(c);
    else if(c === '}' && q === '{') st.pop(); else if(c === '{') st.push('{');
    else if(!st.length || q === '{'){ if(c === '(' || c === '[') d++; else if(c === ')' || c === ']'){ if(!d && !st.length) return i; d--; } else if(c === ',' && !d && !st.length) return i; } }
  return i; }
const fix = t => { t = t.trim(); if(!/^["'`]/.test(t)) return null; const q = t[0]; if(t[t.length-1] !== q) return null; t = t.slice(1, -1);
  let o = '', k = 0; while(k < t.length){ if(q === '`' && t[k] === '$' && t[k+1] === '{'){ let d = 1, j = k+2; while(d && j < t.length){ if(t[j] === '{') d++; if(t[j] === '}') d--; j++; }
      const e = t.slice(k+2, j-1), m = /^pl\(.*,"([^"]+)"(?:,.*)?\)$/.exec(e); o += m ? `[number] ${m[1]}(s)` : '[...]'; k = j; } else o += t[k++]; }
  return o.replace(/<\/h2>/g, ' / ').replace(/<br>\s*/g, ' / ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\\(["'])/g, '$1').replace(/\s+/g, ' ').trim(); };
const ui = [], seen = new Set();
for(const m of src.matchAll(/(?<![\w.$])L\(/g)){ const a = m.index + 2, b = argEnd(src, a); if(src[b] !== ',') continue; const c = argEnd(src, b+1), j = fix(src.slice(a, b)), e = fix(src.slice(b+1, c));
  if(!j || !e || j === '日本語' || !/[A-Za-z]{2}/.test(e.replace(/\[\.\.\.\]/g,'')) || seen.has(j+e)) continue; seen.add(j+e); ui.push([j, e]); }
const tut = [...src.matchAll(/say:("(?:[^"\\]|\\.)*"),\s*en:("(?:[^"\\]|\\.)*")/g)].map(m => [fix(m[1]), fix(m[2])]);
const wi = [...src.matchAll(/\{n:"([^"]+)",en:"([^"]+)",et:"([^"]+)",.*?t:"([^"]+)"/g)].map(m => [`${m[1]}：${m[4]}`, `${m[2]}: ${m[3]}`]);
const hd = eval('[' + src.match(/WISHES = \[\];\n\[([\s\S]*?)\]\.forEach/)[1] + ']'), S = {'はる':'Spring','なつ':'Summer','あき':'Autumn','ふゆ':'Winter'};
const wh = hd.flatMap(([s,a,b,x,y]) => [[`${a}：庭に${s}のなかまが2人`, `${x}: 2 ${S[s]} friends in the garden`], [`${b}：${s}のなかまのハート合計が6以上`, `${y}: ${S[s]} friends have 6 or more hearts in total`]]);
const sec = (id, t, xs) => `\n## ${t}\n` + xs.map(([j, e], i) => `${id}${i+1}\n  JA: ${j}\n  EN: ${e}`).join('\n') + '\n';
const out = `【お願い】
これは「よつばの季節（英語名 Clover Seasons）」という、ほのぼのした1人用カードゲームの、日本語と英語の一覧です。
英語を母語とする人の目線で、英語（EN）をチェックしてください。遊ぶのは大人も子どもも、英語が母語でない人もいます。

見てほしいこと
1. 文法やつづりのまちがい
2. 不自然な言いかた、意味が伝わりにくいところ
3. 日本語（JA）と意味がちがっているところ（ルールの説明はとくに大事）
4. 同じ言葉の書きかたがそろっていないところ

守ってほしいこと
・やさしくて短い英語、あたたかい雰囲気のままにする
・matcha や kotatsu のような和の言葉は、わざとローマ字で残しています（意味は用語集で説明）。英語に直さないでください
・カードの説明文は絵の中に印刷するので、1行45文字くらいまで、2行のまま
・用語集は、日本文化の説明として正しいかも見てください
・直さなくていいものは書かないでください。好みのちがいだけの提案もいりません

答えかた: 直したほうがいいものだけを、番号つきの表にしてください。
| 番号 | いまの英語 | 直した英語 | 理由（日本語で） | 大事さ（必ず直す／できれば） |
T・U・W・C・G の5つを、最後まで全部見てください。長くなるときは、とちゅうで区切って「つづき」と言ったら続けてください。

================================
よつばの季節 / Clover Seasons 英語チェック用の一覧
※ [...] や [number] は、ゲーム中で数字や名前が入るところ。 / は改行。
` + sec('T', 'チュートリアル（案内役の、うさぎのせりふ）', tut) + sec('U', '画面の文字', ui) + sec('W', 'おねがい（名前：条件）', [...wh, ...wi])
 + sec('C', 'カード（名前：説明文）', CARDS.map(c => [`${c.name}：${c.text.replace(/\n/g, ' / ')}`, `${c.en}: ${c.en_text.replace(/\n/g, ' / ')}`]))
 + '\n## 用語集（英語だけ）\n' + Object.entries(GLOSSARY).map(([k, v], i) => `G${i+1}  ${k}: ${v}`).join('\n') + '\n';
fs.writeFileSync(process.argv[2], '\ufeff' + out); console.log(tut.length, ui.length, wh.length + wi.length, CARDS.length, Object.keys(GLOSSARY).length, out.length);

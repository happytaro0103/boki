// 分野の一覧と、中身のファイルが共通で使う道具。中身のファイル（data/分野の id.js）は、この後に読み込む。
'use strict';
const DATA = { f: {}, intro: [],
  // step: 1 土台・2 よく出る分野・3 応用。中身のファイルがない分野は「準備中」になる
  fields: [
    ['nagare', '簿記の流れ', 1], ['genkin', '現金・預金', 1], ['shohin', '商品売買・棚卸資産', 1], ['kashi', '売上債権・貸倒引当金', 1], ['kotei', '固定資産・減価償却', 1],
    ['shoken', '有価証券', 2], ['zeikin', '税金・税効果会計', 2], ['gaika', '外貨建取引・為替予約', 2], ['taishoku', '賞与・退職給付', 2], ['junshisan', '純資産・新株予約権・社債', 2], ['lease', 'リース', 2],
    ['shueki', '収益認識・割賦・工事契約', 3], ['genson', '減損・資産除去債務・ソフトウェア', 3], ['chobo', '帳簿組織・推定', 3], ['saihen', '組織再編・連結', 3], ['honshiten', '本支店会計', 3], ['cf', 'キャッシュ・フロー計算書', 3], ['seizo', '製造業の簿記', 3]
  ].map(([id, name, step]) => ({ id, name, step })) };
const MK = {
  r: (a, b, s = 1) => a + s * Math.floor(Math.random() * ((b - a) / s + 1)),                 // a から b までの数を、s 刻みで1つ選ぶ
  n: v => (v < 0 ? '△' : '') + Math.abs(v).toLocaleString('ja-JP'), yen: v => MK.n(v) + '円',
  // 仕訳の表。左の行・右の行は [科目, 金額] の列
  jt(d, c){ let h = ''; for(let i = 0; i < Math.max(d.length, c.length, 1); i++) h += '<tr>' + [d, c].map(a => `<td>${a[i] ? `${a[i][0]}<b>${MK.n(a[i][1])}</b>` : ''}</td>`).join('') + '</tr>'; return `<table class="jt"><tr><th scope="col">借方（左）</th><th scope="col">貸方（右）</th></tr>${h}</table>`; }
};

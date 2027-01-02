/* 論点（要点の見出し）ごとの重要度と、問題がどの論点のものか。重要度の付け方は SPEC.md「重要度（A・B・C）」。
   A：過去9回の試験のうち、5回以上で出た論点、B：2〜4回出た論点と、3つ目に 1 を付けた論点（出た回数は少ないが、ほかの論点の前提になる基本）、C：それ以外
   1行が1つの論点で、並びは各分野の points と同じ：['出た回（過去問の id から k を除いたもの）', 'その論点の問題の id', 1]。出た回は、公表された過去問を読んで数えた。市販の教材のランクは使わない */
DATA.rank = { a: 5, b: 2, f: {
  nagare: [
    ['76s', 'ngj1 ngj2 ngj3 ngj4', 1],   // 1 仕訳から2つの表まで
    ['76s', 'ngj5', 1],   // 2 仕訳をするとき、しないとき
    ['76s 76 74 73 72 71 70', 'ngj6 ngj7 ngj8 ngj9 ngj10 ngc1 ngc2'],   // 3 1年の区切りに合わせて直す
    ['76s 76 72', 'ngj11 ngj12 ngc3'],   // 4 翌期首に戻す（再振替仕訳）
    ['76 71 70', 'ngj13 ngj14 ngj15 ngc4'],   // 5 もうけを計算する（損益勘定）
    ['76s 76 75 72 70', 'ngj16 ngj17'],   // 6 残りを翌期へ渡す（閉鎖残高）
  ],
  genkin: [
    ['76s 74 72 71 70', 'gkj2 gkj4 gkj5 gkj6'],   // 1 現金に入るもの、入らないもの
    ['74 72 71 70', 'gkj7 gkj8 gkj9 gkj17 gkc1'],   // 2 帳簿と実際が合わないとき
    ['74 73 72 71 70 69', 'gkj3 gkj10'],   // 3 当座預金と当座借越
    ['74 72 71 70 69', 'gkj11 gkj12 gkj13 gkj14 gkj15 gkj16 gkc2 gkc3'],   // 4 銀行の残高と合わないとき
    ['73', 'gkj18 gkj19 gkc4'],   // 5 小口現金と仮払い
    ['76', 'gkj1'],   // 6 定期預金
  ],
  shohin: [
    ['76s 76 69', 'syj1 syj2 syj4 syj5'],   // 1 三分法
    ['76s 76 75 74 73 72 71 70 69', 'syj9 syj10 syc1 syc4'],   // 2 売れた分の原価（売上原価）
    ['72', 'syj6 syj7', 1],   // 3 仕入の額に入れるもの、引くもの
    ['76s 70 69', 'syj3 syj15 syj16 syj17 syj18'],   // 4 ほかの記帳方法
    ['76s 69', 'syc2 syc5'],   // 5 1個の原価の決め方
    ['76s 76 75 74 73 71 70 69', 'syj8 syj11 syj12 syj13 syj14 syc3'],   // 6 期末の商品を直す
  ],
  kashi: [
    ['71', 'ksj1 ksj2 ksj3 ksj8 ksj20', 1],   // 1 売上債権の種類
    ['76s 76 75 73 70', 'ksj4 ksj5 ksj6 ksj7 ksj9 ksc4'],   // 2 期日の前に使う
    ['76 75 72 71 69', 'ksj10 ksj11 ksj13 ksj14'],   // 3 代金を受け取れなくなった（貸倒れ）
    ['76s 76 75 74 73 72 71 70 69', 'ksj12 ksj15 ksj16 ksc1 ksc5'],   // 4 貸倒引当金とは
    ['76s 74 72 69', 'ksj17 ksj18 ksc2'],   // 5 債権を3つに分けて見積もる
    ['76 72', 'ksj19 ksc3'],   // 6 貸倒懸念債権の2つの方法
  ],
  kotei: [
    ['76 75 71', 'koj1 koj2 koj3 koj21'],   // 1 買ったとき
    ['76s 76 75 74 73 72 71 69', 'koj5 koj6 koj8 koj9 koc1 koc5 koc7'],   // 2 減価償却
    ['76s 76 75 74 73', 'koj7 koc2 koc3'],   // 3 200％定率法
    ['76s 76 75 74 72 71', 'koj10 koj11 koj12 koj13 koj14 koj15 koc4'],   // 4 手放したとき
    ['76', 'koj4'],   // 5 修理と改良
    ['75 73 72 71', 'koj16 koj17 koj18 koj19 koj20 koc6'],   // 6 補助金と火災
  ],
  shoken: [
    ['72 70 69', 'skj3 skj10 skj24'],   // 1 持つ目的で、4つに分ける
    ['76 75', 'skj1 skj4'],   // 2 買ったとき
    ['76s 75 72', 'skj2 skj11 skj12 skj13 skj14 skc1 skc6'],   // 3 売ったとき
    ['76s 76 75 74 72 70 69', 'skj5 skj15 skc2 skc4'],   // 4 償却原価法
    ['76s 76 75 74 72 71 70 69', 'skj6 skj7 skj8 skj16 skj17 skc3 skc5'],   // 5 純資産に入れる差額と、税金の分
    ['76s 76 74 72 71 69', 'skj9 skj25'],   // 6 時価が大きく下がったとき（減損）
    ['70 69', 'skj18 skj19 skj20 skj21 skc7'],   // 7 持つ目的が変わったとき
    ['76 74', 'skj22 skj23'],   // 8 配当金を受け取ったとき
  ],
  zeikin: [
    ['76 74 73 72 71 70 69', 'zkj1 zkj2 zkj3 zkj4'],   // 1 会社が払う税金
    ['76s 74 73 72 71 70 69', 'zkj5 zkj6 zkj7 zkj8 zkj9 zkj10 zkj11 zkc2'],   // 2 消費税
    ['', 'zkj15 zkj16 zkc3', 1],   // 3 税効果会計とは
    ['76s 76 75 74 73 72 71 70 69', 'zkj12 zkj13 zkj14 zkj19 zkc4 zkc6'],   // 4 資産になる差、負債になる差
    ['75 73 72 70 69', 'zkj17 zkj18 zkc5'],   // 5 圧縮記帳の積立金方式
    ['76s 76 75 74 73 72 71 70 69', 'zkc1'],   // 6 決算の最後の計算
  ],
  gaika: [
    ['', '', 1],   // 1 外貨の取引は、円に直して記帳する
    ['76s 76 73 70', 'gij1 gij2 gij3 gij4 gij8 gij9 gic1 gic5'],   // 2 取引したとき、払ったとき
    ['76s 76 74 73 71 70', 'gij5 gij6 gij7 gij10 gij11'],   // 3 決算での換算
    ['76s 75 74 69', 'gij12 gij13 gij14 gij15 gic4'],   // 4 有価証券の換算
    ['76 73 71 69', 'gij16 gij17 gij18 gij22 gic3 gic6'],   // 5 為替予約：原則の処理（独立処理）
    ['76s 75 74 73 69', 'gij19 gij20 gij21 gic2'],   // 6 為替予約：もう1つの処理（振当処理）
    ['74 71', 'gij23 gic7'],   // 7 金利スワップ
  ],
  taishoku: [
    ['76 75', 'taj1 taj2 taj3 taj4 taj9'],   // 1 給料と社会保険料
    ['76 74 73 72 71 70', 'taj5 taj6 taj7 taj8 taj10 tac1'],   // 2 賞与引当金
    ['74', 'tac6', 1],   // 3 退職給付とは
    ['76s 74 73 72 70 69', 'taj11 taj12 taj13 taj14 taj20 taj21 taj22 tac2'],   // 4 退職給付費用の計算
    ['76s 74 73 69', 'taj15 taj16 taj17 tac3 tac4'],   // 5 差異の処理
    ['', 'taj18 taj19 tac5'],   // 6 簡単な方法と、確定拠出
  ],
  junshisan: [
    ['76s 75 74 72 70 69', 'juj1 juj2'],   // 1 純資産と、株式の発行
    ['76s 75 74 70 69', 'juj3 juj4 juj5 juj6 juj7 juc1 juc2'],   // 2 自己株式
    ['76s 75 74 72 70 69', 'juj8 juj9 juj10 juj11 juc3'],   // 3 配当と準備金
    ['76s 75 74 70', 'juj12 juj13 juj14 juj15 juj16 juj17 juc6'],   // 4 新株予約権
    ['76s 76 75 74 73 71', 'juj18 juj19 juj20 juj21 juj22 juc4 juc5'],   // 5 社債
    ['74', 'juj23 juj24 juc7'],   // 6 新株予約権付社債・外貨の社債
    ['75 69', 'juc9 juc10'],   // 7 分配可能額
    ['73', 'juj25 juj29'],   // 8 株を使う報酬
  ],
  lease: [
    ['', '', 1],   // 1 リースとは
    ['74 72 71 70', 'lsj1 lsj2 lsj3 lsj5 lsc2'],   // 2 借手：始まったとき
    ['76 75 74 72 71 70', 'lsj4 lsj6 lsj7 lsj8 lsj9 lsj14 lsc1 lsc3 lsc4'],   // 3 借手：支払いと決算
    ['75', 'lsj10 lsj11 lsj12 lsj13 lsj15'],   // 4 簡単な方法と、解約
    ['75 70', 'lsj16 lsj17 lsj18 lsj19 lsj20 lsc5'],   // 5 貸手
    ['76 74 71', 'lsj21 lsj22 lsc6 lsc7'],   // 6 売ってから借りる
  ],
  shueki: [
    ['', 'shj1', 1],   // 1 収益は、いつ、いくらか
    ['76s 70', 'shj2 shj3 shj4 shj5 shj11 shj12 shc2 shc3'],   // 2 まとめて売る・ポイント
    ['76s 72', 'shj6 shj7 shj8 shj9 shj10 shc1 shc4'],   // 3 返品と割戻し
    ['71 70', 'shj13 shj14'],   // 4 割賦販売と、代理人
    ['71', 'shj15 shj29 shj30 shc5'],   // 5 割賦の利息を、別の勘定で分ける
    ['76s 73 72 69', 'shj16 shj17 shj18 shj19 shj20 shj21 shj22 shj23 shj24 shc6'],   // 6 委託・未着品・試用
    ['76s 72', 'shj25 shj26 shj27 shj28 shc7 shc8'],   // 7 工事契約
  ],
  genson: [
    ['76 72 71 69', 'gec1'],   // 1 減損とは
    ['76 72 69', 'gej1 gej2 gej3 gej4 gec2'],   // 2 減損の分け方と、その後
    ['76 72 69', 'gej5 gej6 gej7 gec3 gec4'],   // 3 のれんと共用資産
    ['76 69', 'gej29 gec9'],   // 4 のれんを、各グループに配る方法
    ['75 74', 'gej8 gej9 gej10 gej11 gej16 gej17 gec5'],   // 5 資産除去債務
    ['74 72', 'gej12 gej13 gej14 gej15 gej18 gec6'],   // 6 資産除去債務：見積もりの変更と敷金
    ['76s 73 72 70', 'gej19 gej20 gej21 gej22 gej23 gej24 gej25 gej26 gej27 gej28 gec7 gec8'],   // 7 ソフトウェアと研究開発費
  ],
  chobo: [
    ['73 71', ''],   // 1 帳簿の種類
    ['73', 'chj5 chj7 chj9 chj10 chj11 chj12 chj13 chj14 chc1'],   // 2 特殊仕訳帳
    ['73', 'chj1 chj2 chj3 chj4 chj6 chj8'],   // 3 精算勘定
    ['72 71 70', 'chc2 chc3 chc6 chc8'],   // 4 分からない額を求める
    ['76s 72 71', 'chj15 chj24 chc4 chc5 chc7'],   // 5 お金の動きから、費用と収益を求める
    ['71', 'chj16 chj17 chj18 chj19 chj20 chj21 chj22 chj23'],   // 6 個人の店と、間違いの直し方
  ],
  saihen: [
    ['76s 75 69', 'saj1 saj6 saj9 saj10'],   // 1 会社が一緒になる方法
    ['76s 76 75', 'saj2 saj3 saj4 saj5 saj13 saj14 saj15 sac1 sac2 sac3'],   // 2 受け入れる側の計算
    ['75', 'saj7 saj8 saj11 saj12 sac4'],   // 3 事業を渡す側の計算
    ['76 71 69', 'saj16 saj17 saj18 saj25 sac5'],   // 4 連結の始まり
    ['71 69', 'saj19 saj20 saj21 saj22 saj23 saj24 saj26 saj27 sac6 sac7'],   // 5 連結の2年目から
    ['74 73 72', 'saj28 saj29 saj30 sac8 sac9'],   // 6 持分法と包括利益
  ],
  honshiten: [
    ['76 71 70', 'hoj1 hoj2 hoj7 hoj8 hoj9 hoj10 hoj11 hoj12'],   // 1 支店が自分で帳簿をつける
    ['76 71', 'hoj3 hoj4 hoj5 hoj6 hoj13 hoj14'],   // 2 商品を送ったとき
    ['70', 'hoj15 hoj16 hoj17'],   // 3 まだ届いていないもの
    ['76 71 70', 'hoj22 hoj23 hoc2 hoc3'],   // 4 内部利益
    ['76 71', 'hoj19 hoj20 hoj21 hoj24 hoj25 hoj26 hoc1 hoc4'],   // 5 決算の順番
    ['76 71 70', 'hoj18 hoc5 hoc6'],   // 6 外国にある支店
  ],
  cf: [
    ['76s', 'cfj2 cfj16', 1],   // 1 お金の動きだけの計算書
    ['76', 'cfj6 cfj7 cfj15', 1],   // 2 3つの区分
    ['76', 'cfj1 cfj3 cfj4 cfj5 cfc1 cfc2 cfc3'],   // 3 直接法
    ['', 'cfc4 cfc5'],   // 4 間接法
    ['', 'cfj8 cfj9 cfj10 cfj11 cfj12 cfj13 cfj14 cfj17 cfj18 cfj19 cfj20 cfj21 cfj22 cfj23 cfj24 cfc6 cfc7'],   // 5 投資活動と財務活動
    ['', 'cfc8 cfc9'],   // 6 まとめ方と、逆からの計算
  ],
  seizo: [
    ['', 'sej5', 1],   // 1 作る会社の、お金の流れ
    ['73 71', 'sej3 sej4 sej6 sej7 sec2'],   // 2 製造原価に入れるもの
    ['73 72', 'sej1 sej2 sej11 sej12 sej13 sec1 sec8 sec9'],   // 3 売上原価まで
    ['73', 'sec3 sec6'],   // 4 期末の仕掛品の計算
    ['73', 'sej14 sej15 sej16 sec4 sec5'],   // 5 減ってしまったとき
    ['', 'sej8 sej9 sej10 sej17 sej18 sej19 sej20 sej21 sej22 sej23 sec7'],   // 6 予定の額と、決算での計算
  ]
} };

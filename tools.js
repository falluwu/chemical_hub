/*
  ツールを追加するには(フォルダは使いません)
  1. ツールのHTMLと、サムネイル画像(横長 600×384 の jpg か png)を、このファイルと同じ場所に置く
  2. 下の一覧の最後に1つ書き足す(前の項目の } のあとに , を付ける)

  cat   … 分野の見出し(例: "物理化学" "有機化学")。省くと「その他」になります
  added … 追加した日 "2026-12-23"。この日から30日間「NEW」が付きます。省いてもかまいません
  並び順は、分野ごとに、この一覧の上から順です。
*/
var TOOLS = [
  {
    title: "化学ポテンシャル曲面 μ-P-T",
    desc:  "固体・液体・気体の曲面と、P-T・μ-T・μ-P の断面を見る",
    path:  "mupt.html",
    thumb: "mupt.jpg",
    cat:   "物理化学"
  },
  {
    title: "軌道の立体モデル",
    desc:  "s・p・d・f 軌道と、σ・π 分子軌道の形を回して見る",
    path:  "orbitals.html",
    thumb: "orbitals.jpg",
    cat:   "物理化学"
  },
  {
    title: "シクロアルカンの立体配座",
    desc:  "炭素数4〜8の配座を回して見る",
    path:  "cycloalkane.html",
    thumb: "cycloalkane.jpg",
    cat:   "有機化学"
  },
  {
    title: "官能基とアルカンの綴りクイズ",
    desc:  "構造式を見て、官能基の名前やアルカンの綴りを選ぶ・入力して覚える",
    path:  "quiz.html",
    thumb: "quiz.jpg",
    cat:   "有機化学"
  },
  {
    title: "ラザフォード散乱ギャンブル",
    desc:  "金箔でのα線散乱の確率で遊ぶパチンコ風ゲーム。角度と賭けを選んで当てる",
    path:  "rutherford.html",
    thumb: "rutherford.jpg",
    cat:   "物理化学"
  },
  {
    title: "R/S判定プロセス生成",
    desc:  "置換基を配置すると、CIP順位の比較からR/S判定までを手順で表示。練習モードつき",
    path:  "rs.html",
    thumb: "rs.jpg",
    cat:   "有機化学"
  },
  {
    title: "ボルツマン分布",
    desc:  "粒子が準位に散らばる様子から、分配関数・エントロピーを確かめる",
    path:  "boltzmann.html",
    thumb: "boltzmann.jpg",
    cat:   "物理化学",
    added: "2026-12-23"
  }
];

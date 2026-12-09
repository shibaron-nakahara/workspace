# 引き継ぎ 2026-12-09 午後（ホームのチャット）

## 最初にすること
1. `orca bot item list` で Needs you を見る。中原さんの答えが来ていたら記録して進める
2. GMO の項目（item 329）が一番急ぎ。12/19 夜に切り替え、12/23 に解約を押す（予備は 12/24）

## 今日終えたこと
- 読み込みを軽くする件（item 473）は完了
  - 共通の決まりは 20KB→7KB にした。全ボットで要らないつなぎ先を切った。チョッパーで減ったのを確かめた
- ボット共通の決まりを workspace に置く PR（https://github.com/mirpet-inc/workspace/pull/20）を出した（item 484）。中原さんのマージ待ち
- マージ済みで閉じた項目：421・402・345・439・414・406・401・453・451・452
  - 452 は本番の反映を確認した。本部 Notion の HQ-3738 は、朝の見回りで 12/9 の日付で完了にする（ここの接続から開けない）

## 中原さんの決め（12/9）
- 宮本さんの業務委託は 2027年も続ける（item 479）。残りの KPI の鍵は答え待ち
- 古い AI の型は 3.5 Flash に移す → PR https://github.com/mirpet-inc/tailor/pull/478 が緑。マージ待ち（item 403）
  - マージ後に、請求の札 app=meeting / manual-check で費用を見る
- 診療会計の決済の通知の入口を直す → PR https://github.com/mirpet-inc/tailor/pull/479 が緑（item 455）
  - マージの前に、Square の署名の鍵を 1Password に入れてもらう必要がある。入ったらフランキーが本番に設定してからマージ依頼にする
- GMO の解約は 12/23 に押す。それまでに開発を終える（item 329）
- PR #467（Node と npm の版の固定）はまだ入れない。先に mise を入れる

## GMO の切り替え（item 329）
- フランキーの分：ファイルの置き場の PR https://github.com/mirpet-inc/mirpet-app/pull/141（Draft・緑）
  - binding は MEDIA。動画・PDF の見せ方と、Safari のための部分読みも足し済み
  - mirpet-app の決まりで Cloudflare の Mirpet は手元から触れない。中原さんが画面でバケット mirpet-media-dev・mirpet-media と、FILE_URL_SECRET を作る（答え待ち）
  - 作られたら作業役（最後は dispatch:ctx_39e7cda2c454）に「Ready にして開発用の配置と Safari の mp4・Chrome の PDF を確かめる」を送る
- ゾロの PR #143・#144・#145 は #141 の上に積んである。マージの順は #141→#145→#144。#143 は #141 の後
- 旧サーバーからファイルを取り出して照合するのはフランキーの分。旧サーバーに入る承認は答え待ち
  - 運んだら legacy_path と storage_key の CSV で残す（#145 の npm run legacy:media-keys）
- dev と azabu-u の残し方、エムシバの dev を使っている人がいるかも答え待ち

## ほか
- 戻す練習（mirpet-app の rollback-practice・開発用）は赤だった。Cloudflare の開発用の鍵に、配置の記録を読む権限が無い見込み。中原さんがバケットを作るときに一緒に足してもらう案
- 〆12/18 の仕組みの判断4つ（item 480）は、中原さんに「何を決めるか」をかみくだいて説明済み。答え待ち

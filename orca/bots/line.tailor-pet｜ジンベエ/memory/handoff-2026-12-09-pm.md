# 引き継ぎ 2026-12-09 13:15（ホームのチャットを新しくする前）

前の引き継ぎ memory/handoff-2026-12-09.md も読む（切り替えの手順・戻し方・本番の設定はそちら）。

## 中原さんへの報告の置き場所
- Notion「LINEアプリの進み具合 12月9日」https://app.notion.com/p/431dca8e61ac8187a140e7e881c9bad9 （作成と導入の下。今日決めること1〜5・切り替えの手順・改修の一覧・返事待ち・表2つ）。進み具合はこのページを直していく。
- Notion の本体プロジェクトは「LINEアプリ開発・改修」。子（作成と導入など）にタスクを作るときは本体も一緒につなぐ（12/9 コビー経由の決め）。

## マージ待ち（中原さん。2本はファイルが重ならない・順番はどちらでも）
1. #464 定型文の小窓（「選択」・区切り線・説明文を消す） https://github.com/mirpet-inc/tailor/pull/464 。最新の版の pr・pr-note・セキュリティの点検は success、ぶつかりなし（BLOCKED はレビュー待ちのため）。見張り ea2e6c97（前のチャットで作成）。マージ後：ロビンに画面の変化を handoff → 作業場 sandworm を消す → item 432 done → Notion タスク「定型文の小窓のボタンを選択にし…」https://app.notion.com/p/431dca8e61ac816ca15cc133b0ea3374 を完了。
2. #470 時間外の自動返信の直し（朝と夜で文を分ける・スタッフが30分以内に返した会話とスタンプだけには出さない） https://github.com/mirpet-inc/tailor/pull/470 。checks 実質緑（cancelled は draft→ready で重なった古い走り）。ルフィにマージ依頼済み。dev：https://pr-470-tailor-line-dev.tailor-pet-dev.workers.dev/settings?tab=hours&brand=tailor#after-hours 「時刻を入れて試す」08:00／18:00。マージの待ち「#470 のマージ（時間外の自動返信の直し）」（12/10 12:00 期限）がある。マージ後：ロビン → Notion https://app.notion.com/p/431dca8e61ac819da4cdc9f671a62f54 完了 → item 466 done → 作業場 tern を消す。
- 注意：watch-pr は CI の同じ知らせで何度も起きたので、#470 はマージ・閉じ・レビュー・コメント・ぶつかりだけで起きる待ちに替えた。gh の check-runs API は権限で読めない→ gh run list --commit <head> で見る。

## 中原さんの返事待ち
- item 461 予約を消したらステップ連絡も消す：調べ済み（取り消しで止める仕組みはある・本番の残りは実質0件）。穴4つ（時間外の日時変更で「変更を承りました」が届かない＝本番2件、古い回が画面に残る、止まった回が戻らない、受信箱の手作りの連絡が予約に紐づかない）。おすすめ5案で進めてよいか待ち。OK なら作業役 dispatch:ctx_3282ff4ec57b（作業場 goldfish）に PR1（穴1）から頼む。報告書は Notion のページの「今日決めること」4。
- item 48 本番の切り替え：中原さんの Webhook の URL の付け替え待ち（LINE Developers で両院を https://line-hook.tailor-pet.com/api/line-webhook に）。替えたら残りはジンベエが30分。
- 段8 の「鍵の再発行」が要るか（おすすめ：12/25 の仕上げにまとめる）。
- 377 AI の返信案の鍵の形と月の上限／438 月払いの4世帯への前もっての案内／303 空の世帯 0000197・0000186・0000182／398 返信者が分からない件（共有の Google アカウント）。

## これから
- 425 LINE自動配信の仕組みづくり16件：切り替えが落ち着いたら順番と作業役の計画を出す。
- 片付けてよい作業場（マージ済み・作業役 idle）：horseshoe・nuckelavee・pompano・stingaree・telescopefish・croaker・foxface・jiaolong・platy・snipefish・ponyfish など。消す前に PR がマージ済みか確かめる。

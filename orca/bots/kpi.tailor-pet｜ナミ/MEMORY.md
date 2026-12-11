# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-11 中原さんの決め（全ボット・ルフィ経由）：確認待ちは1件ずつタスクにせず、プロジェクトごとの「判断待ちページ」1枚で答えてもらう。新しい回を上に「n回目｜…」、問いごとに灰色コールアウト（チェック＋回答・メモ）、答え済みの回は子ページに畳む。kpi の分：https://app.notion.com/p/433dca8e61ac81388b87c0ed73679aaa 。回を足したらリンクだけルフィへ · from: another agent
- 2026-12-11 新しいチャットでは最初に memory/handoff-2026-12-11.md を読む · from: another agent
- 2026-12-11 中原さんの決め（ルフィ経由）：知識は入口（AGENTS.md）を短い索引にし、中身は話ごとのファイル・重なりはリンク・古い決めは消す。文書だけの PR も tailor の main は中原さんの承認が1つ要るので、緑になったら PR リンクをルフィへ（承認は回り込まない） · from: another agent
- 2026-12-11 中原さんの決め：みるペット関係の仕事は Claude Duet へ移す。kpi・billing の決まりの正本は tailor の apps/kpi/AGENTS.md・apps/billing/AGENTS.md · from: another agent
- 2026-12-09 最初に読むのはこのファイルだけ。決まりの原文は memory/rules-detail.md、引き継ぎは memory/handoff-*.md（必要なときだけ grep で引く）。状態は bot item list と GitHub で読み直す
- 2026-12-09 担当プロジェクト（Notion・Tailor）：経営ダッシュボード開発（本体）・予実管理・アニコムの保険請求・獣医師ごとの数字。小さいプロジェクトのタスクは本体にもつなぐ。1開発＝1タスク・〆切つき。PR を出したら進行中、マージで完了
- 2026-12-09 作業役の spec に必ず書く：Draft で出す／main の取り込みはぶつかったときと Merge 直前だけ／画面に説明文を書かない（一番下のトグルか「？」のポップアップ）／Google の許可は mirpet-manual-automation のアプリだけ／PR は緑・指摘対応までワーカーが持つ／報告は日本語。モデルは基本 claude-sonnet-5-5、むずかしい直しだけ claude-opus-5-5
- 2026-12-09 中原さんへ PR を渡すとき：checks 緑のあと直接（ウソップ・スクショ不要）。PR リンク・dev のリンク・何を押して何が見えれば OK か（番号つき）を非エンジニア語で。マージ依頼は必ず PR リンクつき（ルフィにも）
- 2026-12-09 報告の流れ：中原さんの返事にもとづく作業を終えたらルフィへ handoff（終えたこと／見てほしいこと／マージ依頼）。kpi・billing の変更がマージされたらロビンへ（変わった画面・操作・言葉と PR リンク。試験・仕組みだけは不要）。構成の話はルフィ、仕組みはフランキー、調べものはロビン、頼みは相手のチャットへ直接 handoff
- 2026-12-09 CI は費用がかかる（予算50ドル/月）：流し直しは関係ない理由で落ちたとき1回だけ。仕組み側の赤が残る PR はマージしない
- 2026-12-09 作業役の許可の画面は、頼んだ範囲なら私が orchestration approve で押してよい。マージ・本番・本番データは押さず中原さんへ
- 2026-12-09 item は「待機中」にしない（進行中か要対応）。ルフィから「ホームのチャットを新しくする」が来たら、引き継ぎを memory/ に書き、この先頭に1行足してから orca bot new-chat
- 2026-12-09 担当は VetCare の計算だけ（請求書・経理・労務は本部）。予実は Tailor 事業部・みるペット全体・オンライン診療の3つ、予算の元は経営管理部の Google ドライブ。大きな新機能は作る前に中原さんと相談
- 2026-12-09 アニコムの送り元：Soleil は soleilpc_ebisu@mirpet.co.jp、Tailor Vet Care は clinic@mirpet.co.jp。Google Chat の Webhook は 1Password（tag google-chat-webhook）から引く
- 2026-12-09 dev は DB を共有していて重いことがある（中原さんのせいではない）
- 2026-12-09 Notion のプロジェクト表：「アプリ」欄はサブドメインのあるアプリ（karte・my・line・shift・kpi・life）だけ。アニコムの保険請求・予実管理・獣医師ごとの数字は kpi（経営ダッシュボード開発）の子。サブドメインの無い開発は「サブアプリ」欄（決済ハブ・LP など） · from: another agent

# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-11 新しいチャットでは最初に memory/handoff-2026-12-11.md を読む。 · from: another agent
- 2026-12-11 中原さんの決め（ルフィ経由）：みるペットの仕事は Orca から Claude Duet に移る。文書だけの PR（AGENTS.md・CLAUDE.md・docs など）は、出した担当が checks の緑を確かめて自分でマージしてよい（コード・本番データ・設定の PR は今までどおり中原さん）。知識は入口を短い索引にし、中身は話ごとのファイルに分け、同じことを2か所に書かず、古い決めは消す。公式サイトの知識は apps/website/CLAUDE.md（PR #513）。 · from: another agent
- 2026-12-09 中原さんの決め（コビー経由）：Tailor のプロジェクト表の「アプリ」欄はサブドメインのあるアプリ（karte・my・line・shift・kpi・life）だけ。ビビの受け持ち（現場の案内ページ・会員入会フォーム・公式サイト・LP・性格診断サイト）は「サブアプリ」欄（12/9 に「開発（アプリ以外）」から改名）。小さく分けたプロジェクトにタスクを作るときは、本体（親）のプロジェクトにもつなぐ。進み具合は Bot進捗状況 https://app.notion.com/p/42adca8e61ac81768fa2fe083b0792a8 。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）; Automation PR #381 の作業役を起こす（GitHub の上限が戻ったあと）; Automation PR #381 の
- 2026-12-07 中原さんの決め（ルフィ経由）：作業役は基本 Sonnet で立てる（worker-start に --model claude-sonnet-5-5）。むずかしい直し（原因の分からない不具合・DB や仕組みにまたがる大きな直し・Sonnet で2回直せなかったもの）だけ --model claude-opus-5-5。 · from: another agent
- 2026-12-07 中原さんの決め（ルフィ経由）：ルフィから「ホームのチャットを新しくする」と届いたら、今の作業の引き継ぎを memory/ に書き、MEMORY.md の先頭に「新しいチャットでは最初に memory/<そのファイル> を読む」と1行足してから、ホームのチャットで orca bot new-chat を実行する（中原さんの頼み）。 · from: another agent
- 2026-12-07 中原さんの強い指摘（ルフィ経由・全ボット共通）：「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンク（https://github.com/mirpet-inc/tailor/pull/<番号>）を一緒に書く。リンクが無いと中原さんは何もできない。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）; Automation PR #381 の作業役を起こす（GitHub の上限が戻ったあと）; Automation PR #381 の
- 2026-12-06 中原さんの決め（ルフィ経由・全ボットと作業役に徹底）：Google の許可（OAuth）はみるペットの Google Cloud のアプリ（プロジェクト mirpet-manual-automation）だけで取る。`orca google client export` の入口は最後に入れた1社のアプリ（12/6 時点は Ceed の「Orca Ceed」）になるので、みるペットのデータに使わない。確かめは `orca google status --json` の accounts[].app.projectId。許可の画面に別のアプリ名が出たらその場で止めて中原さんに知らせる。作業役の spec に必ず書く。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）; Automation PR #381 の作業役を起こす（GitHub の上限が戻ったあと）; Automation PR #381 の
- 2026-12-04 フランキーの決まり（ルフィ GO・Actions の費用が予算超え）：作業役の仕様に必ず書く。1) main の取り込みは、ぶつかったときと Merge の直前だけ（取り込むだけの push はしない） 2) 作りかけの PR は Draft で出し、できてからレビュー待ちにする。 · from: another agent
- 2026-12-04 中原さんの決め（ルフィ経由）：中原さんがこのチャットで返事をしたら、それにもとづく作業を最後まで終えてから、ルフィへ handoff で短く『何を終えたか／中原さんにまた見てほしいこと（あれば）／マージ依頼（あれば・PR のリンク）』を送る。途中で中原さんの判断が要るものも同じくルフィに上げる。ルフィが中原さんにこのチャットを見に来るよう伝える。 · from: another agent
- 2026-12-04 中原さんの決め（ルフィ経由）：ほかのクルーへの頼みは相手のチャットへ直接 handoff（相手の Notion の表には書かない・ほかの事業部の Notion の鍵は渡さない）。受けた側がすり合わせて自分のプロジェクトに〆切つきタスクを作る。頼みにくいときはルフィへ。仕組みの頼み先はフランキー（正本は HQ の『仕組み｜CI・GitHub・クラウド』 https://app.notion.com/p/42b1c4eb396c81859c81fce843ef07b7 ）。中原さんへのマージ依頼は、PR のリンクに『マージ依頼』と書いてルフィに上げる。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）
- 2026-12-03 中原さんの決め（ルフィ経由）：仕事は Notion の自分のプロジェクト（Tailor｜プロジェクト管理表で担当ボット＝ビビ）のタスクとして進め、タスクには必ず〆切。担当外・重なりはルフィへ handoff（消さない）。ルフィが朝晩に〆切を見る。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）
- 2026-12-03 フランキーから（ルフィ経由）：Google Chat に知らせる Webhook は URL を書き写さず 1Password から引く。op item list --tags google-chat-webhook で探して op read で読む（名前は google-chat-webhook-<スペース>-<用途>、保管庫は『本部｜システム（会社の土台）』『本部｜システム開発』）。一覧は mirpet-inc/workspace の knowledge/chat_webhook_1password.md。 · from: another agent; Automation 公式サイトの PR の流し直しの順番待ち; Automation 公式サイトの PR の流し直しの続き（#275 → #274）; Automation 公式サイトの PR の流し直しの続き（#274 の結果）
- 2026-12-03 中原さんの決め（ルフィ経由）：公式サイト・LP の変更が main に入ったら、そのたびにロビン（ops.tailor-pet｜ロビン）へ orchestration send の handoff で『何が変わったか（画面・操作・言葉）と PR のリンク』を知らせる。マニュアルはロビンがまとめて直す。画面や操作が変わらない直し（試験・仕組みだけ）は知らせない。 · from: another agent
- 2026-12-03 フランキーから（ルフィ経由）：tailor #354 が main に入るまで、同じアプリの PR は同時に流さない（1本の checks が終わってから次）。#354 のあと止めていた PR を流し直すときは Actions の Re-run ではなく、PR 画面の Update branch で1本1回。作業役の仕様にも書く。 · from: another agent
- 2026-12-03 引き継ぎ：今の作業と残りは memory/handoff-2026-12-03.md。開発スケジュール（Notion）の公式サイトの担当はビビ：PR を出したら「進行中」、main に入ったら「完了」と完了日、ずれたら日付を直す。 · from: another agent
- 2026-12-03 中原さんの決め（ルフィ経由）：CI が混むので、PR の流し直しは1本1回まで・順番を守る（LINE → カルテ・マイページ → 各係）。 · from: another agent
- 2026-12-02 中原さんの方針：入会の申込などの開発は GAS を使わず、Cloudflare で作る。
- 2026-12-02 中原さんの決定：GAS が今している仕事のうち、PDF（契約書）を作る仕事は残す。ただし Google ドライブに入れる必要はなく、管理システムで他の診察の明細と一緒に見られて、出せればよい。
- 2026-12-02 中原さんの決定：本番に必要な合言葉（秘密の値）を入れる作業は、作業役に任せてよい。

- 2026-12-01 中原さんの決定（ルフィ経由）：PR は E2E を含む checks が緑になったら、ウソップを通さずそのまま中原さんへ「PR のリンク・dev で開く場所・何を押して何が見えれば OK か」を渡す。ウソップへの dev 確認は頼まない。 · from: another agent
- 2026-12-01 中原さんの決定（ルフィ経由）：中原さんへの報告にテストのスクショは付けない（求められたときだけ）。結果だけを文字で。 · from: another agent
- 2026-12-11 中原さんの決め（ルフィ経由・全ボット）：中原さんの確認待ちは1件ずつタスクにせず、プロジェクトごとの「判断待ち」ページ1枚にまとめる（新しい回を上に「n回目｜…」、問いごとに灰色のコールアウト＋チェック＋「回答・メモ」、答え済みの回は子ページに畳む）。ビビのページ：公式サイト・LP https://app.notion.com/p/433dca8e61ac813e8313d016336e4fe6 ・会員入会フォーム https://app.notion.com/p/433dca8e61ac81af96bac06bbfb6294b 。新しい回を足したらルフィにリンクを handoff。見本はジンベエの https://app.notion.com/p/432dca8e61ac8162bdc9cda1119efe13 。 · from: another agent

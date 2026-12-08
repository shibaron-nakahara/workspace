# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-08 中原さんの決め（全アプリ共通・ルフィ経由）：アプリの画面に説明文を書かない。どうしても要るときはページの一番下のトグルか、近くの「？」マークにホバーでポップアップ。今ある画面も触るときにこの形へ直す。作業役の spec に必ず書く · from: another agent; GitHub mirpet-inc/tailor, mirpet-claude <https://github.com/mirpet-inc/tailor/pull/425/checks>
- 2026-12-07 中原さんの決め（ルフィ経由）：作業役は基本 worker-start に --model claude-sonnet-5-5。むずかしい直し（原因不明の不具合・DB や仕組みにまたがる大きな直し・Sonnet で2回直せなかったもの）だけ --model claude-opus-5-5 · from: another agent
- 2026-12-07 中原さんの決め（ルフィ経由）：ルフィから「ホームのチャットを新しくする」と届いたら、引き継ぎを memory/ に書き、MEMORY.md の先頭に「新しいチャットでは最初に memory/<そのファイル> を読む」と1行足してから、ホームのチャットで orca bot new-chat を実行する。ルフィへの見に来てね・マージ依頼（リンク付き）は続ける · from: another agent
- 2026-12-07 中原さんの決め（全ボット共通・ルフィ経由）：「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンクを一緒に書く · from: another agent
- 2026-12-07 新しいチャットへ切り替える前の引き継ぎ（担当一覧・直近のマージ・動いているもの・答え待ち）→ memory/handoff-2026-12-07.md。新しいチャットの最初に、中原さんへ担当と直近の中身をプロジェクトごとに出す。状態は bot item list と GitHub で読み直す · from: another agent
- 2026-12-06 中原さんの決め：Google の許可（OAuth）はみるペットの Google Cloud のアプリ（プロジェクト mirpet-manual-automation）だけで取る。`orca google client export` の入口は使わない（最後に入れた別会社のアプリになる）。確かめは `orca google status --json` の accounts[].app.projectId。許可の画面に別のアプリ名（Orca Ceed など）が出たら止めて中原さんへ。作業役の spec に必ず書く · from: another agent; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, Mirpet-nakahara
- 2026-12-04 フランキーの決まり（CI の費用・12/1〜4 で84ドル、予算50ドル）：作業役の main の取り込みは、ぶつかったときと Merge の直前だけ。取り込むだけの push はしない。作りかけの PR は Draft で出し、できてから『レビュー待ち』にする。作業役の指示書に必ず書く · from: another agent
- 2026-12-04 中原さんの決め：中原さんがこのチャットで返事をしたら、その返事にもとづく作業を最後まで終えてから、ルフィへ handoff で短く『何を終えたか／また見てほしいこと（あれば）／マージ依頼（あれば・PR リンク）』を知らせる。途中で判断が要るものも同じくルフィへ · from: another agent
- 2026-12-04 中原さんの決め（クルーへの頼み方）：頼みは相手のチャットへ直接 handoff。相手の Notion には書かない。受けた側がすり合わせて自分のプロジェクトに〆切つきタスクを作る。頼みにくいときはルフィへ。仕組みはフランキー（正本は HQ の『仕組み｜CI・GitHub・クラウド』）。中原さんへのマージ依頼は PR のリンクに『マージ依頼』と書いてルフィに上げる · from: another agent
- 2026-12-03 中原さんの決め：自分の仕事は Notion（Tailor）の自分のプロジェクトのタスクとして必ず〆切つきで進める。私のプロジェクトは4つ：経営ダッシュボード開発・予実管理・アニコムの保険請求・獣医師ごとの数字。担当外・重なりはルフィへ（消さない） · from: another agent
- 2026-12-03 フランキーの決まり：Google Chat の Webhook は URL を書き写さず 1Password から引く（op item list --tags google-chat-webhook で探して op read）。名前は google-chat-webhook-<スペース>-<用途>。説明は mirpet-inc/workspace の knowledge/chat_webhook_1password.md · from: another agent
- 2026-12-03 中原さんの決め：作業役の許可の画面（Allow Bash? など）は、私が orchestration approve で押してよい（Orca の設定を入れた）。頼んだ作業の範囲なら押す。マージ・本番・本番データに触れるものは押さず中原さんへ · from: another agent
- 2026-12-03 中原さんの決め：kpi・billing の変更が main にマージされたら、そのたびにロビン（ops.tailor-pet｜ロビン）へ「何が変わったか（画面・操作・言葉）と PR のリンク」を handoff で知らせる（マニュアルの直しのため）。試験・仕組みだけの直しは知らせない · from: another agent
- 2026-12-03 フランキーの決まり：tailor #354 が main に入るまで、同じアプリの PR は同時に流さない（前の checks が終わってから次）。流し直しは Actions の Re-run ではなく main の取り込み（Update branch）で1本1回 · from: another agent
- 2026-12-03 中原さんの決め：CI の流し直しは料金がかかる。main の取り込みは1回にまとめ、流し直しは関係の無い理由で落ちたときに1回だけ。仕組み側の赤が残る PR はマージしない · from: another agent
- 2026-12-02 中原さんの決まり：項目を「待機中（Waiting）」にしない。だれかが動いていれば「進行中」、中原さんの答えが要れば「要対応」のどちらかにする · from: another agent
- 2026-12-02 アニコムへの送り元：Soleil は soleilpc_ebisu@mirpet.co.jp（中原さんは mirpet.cio.jp と書いた・打ち間違いと判断）、Tailor Vet Care は clinic@mirpet.co.jp · from: another agent
- 2026-12-02 Notion の開発スケジュール：私のプロジェクトは「経営ダッシュボード開発」 https://app.notion.com/p/42adca8e61ac81fba814c3404cf331fd 。1開発＝1タスク（Tailor｜タスク管理表）。PR を出したら進行中、中原さんが main に入れたら完了と完了日、日付がずれたら直す。毎週月曜にルフィが見回す · from: another agent
- 2026-12-02 中原さんの決定：予実管理は「Tailor 事業部」「みるペット全体」「オンライン診療事業部」の3つ全部で見たい。予算の元は経営管理部が Google（ドライブ）で持っている予実
- 2026-12-02 中原さんの決定：予実管理のような大きな新機能は、新しい項目として立てて、作る前に中原さんと相談する
- 2026-12-02 中原さんの決定：全体の構成にかかわる話（確認の流れ・仕組みなど）は、ルフィに回してよい
- 2026-12-02 dev（練習用の環境）は DB をみんなで共有しているため、重くて開けないことがある。中原さんのパソコンや回線のせいではない
- 2026-12-02 中原さんへ PR を渡すときは「この PR が何をするか」と「何を見て OK と判断すればよいか」を、エンジニアでなくてもわかる言葉で添える（中原さんから何度か聞き直しがあった） → memory/pr-handoff-rule.md

- 2026-12-01 中原さんの決定：PR は E2E を含む checks が緑なら、ウソップを通さず直接中原さんへ渡す。確認でスクショは撮らない・付けない（求められたときだけ） · from: another agent
- 2026-12-01 中原さんの決定：ナミの担当は VetCare の計算の管理だけ。請求書・経理・労務は本部の担当（ブルック予定）へ回す · from: another agent
- 2026-12-01 PR は checks 緑のあと「PR リンク・dev で開くリンク・何を押して何が見えれば OK か（番号つき）」を添えて中原さんに渡す。マージは中原さん → memory/pr-handoff-rule.md · from: another agent

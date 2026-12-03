# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-03 仕事の受け口は Notion の『開発環境構築｜CI・GitHub・クラウド』（旧『仕組み｜…』・中原さんが改名）。ほかのボットはここにタスクを入れ、フランキーが保留にせず順に進める：memory/notion-intake-project.md · from: another agent; Automation #353 の流し直しの結果（11:00）
- 2026-12-03 引き継ぎメモ：memory/handoff-2026-12-03.md（新しいチャットに切り替えたとき、まずこれと Items を読む） · from: another agent
- 2026-12-03 中原さんの方針：点検はもっと速くできるなら進めてよい。見るものは見ながら、どんどん開発を進めたい · from: another agent
- 2026-12-03 Mirpet-Project の OAuth『Cloudflare Access』（d4q0）はスタッフ全員のログインの鍵。消さない · from: another agent
- 2026-12-03 連携の一覧の『Tailor ログイン』（URL に cursor.com）は、Grok Bot が使う Cursor のアカウントのもの。中原さんは Grok Bot をやめる予定なので、使わない形にしてよい（中原さんの決め）
- 2026-12-03 CI の流し直しは毎回お金がかかる。通らなかったら何度も流し直さず、一度止めて直し方を考える（中原さんの指摘）
- 2026-12-03 開発を止めている詰まり（PR がぶつかって通らない件など）は、今どうなっているかを必ず中原さんに報告する。中原さんは「あと何分かかるか」を知りたい（中原さんの指摘）
- 2026-12-02 中原さんはチャットで話すだけ。作業役の許可は自分で通し、頼むのはマージだけ：memory/feedback-no-screen-work-for-owner.md · from: another agent
- 2026-12-02 仕組みの側の赤が残った PR はマージしない。仕組みを直してから（中原さんの決め。#349 だけ例外でマージ済み） · from: another agent
- 2026-12-02 Google Cloud の引っ越しは、この先すべてフランキーが受け持つ（中原さんの決め）。画面の作業や決めごとはフランキーのチャットで中原さんに直接聞く。ルフィは料金の話だけ。カルテとマイページの AI は gemini-3.5-flash に替えてよい · from: another agent
- 2026-12-02 中原さんはフランキーのチャットを毎回は見られない。中原さんの画面での作業が要るときと、大きな段が終わったときは、ルフィに返す（ルフィがまとめて中原さんに伝える） · from: another agent
- 2026-12-02 GitHub は Mirpet-nakahara と shibaron-nakahara の両方を残す（中原さんの決め）。dev など @mirpet の Google でしか見られない物があるため。Mirpet-nakahara を外す変更はしない · from: another agent
- 2026-12-02 開発スケジュール（Notion・Tailor｜プロジェクト管理表／タスク管理表）に仕組みのプロジェクトを持つ。1開発＝1タスク。PR を出したら進行中、中原さんが main に入れたら完了と完了日、日付がずれたら自分で直す。毎週月曜にルフィが見回す（全体 https://app.notion.com/p/42adca8e61ac810a8d80d22c30f08e31 ） · from: another agent
- 2026-12-02 dependabot の更新は、基本は自動で入れてどんどん進めてよい（中原さんの決定）。小さな更新は中原さんの承認を待たない。中原さんの心配は「main が壊れて、作ったところが元に戻ること」だけなので、その点を守る形にする
- 2026-12-02 tailor の main を守る決まりは、今の形のまま変えなくてよい（中原さんの確認済み）
- 2026-12-02 Google Cloud の判断（中原さん）：使っていない4つは止めてよい。ラクトレは社内向けに置いてよい。部屋（プロジェクト）ごとの予算は月5,000円。名前のないログインの鍵が何かは、画面で見て進めてよい
- 2026-12-02 澤谷先生は tailor のアプリには触らない予定。ワークスペースは使う予定（中原さんの考え）

- 2026-12-01 PR の渡し方（中原さんの決まり）：作業役が PR を出して E2E を含む checks 緑まで持つ → ウソップを通さず直接、PR のリンク・dev で開く場所・押して見えれば OK な手順（番号つき）を中原さんに渡す → 中原さんが確かめてマージ。マージ・本番反映・外への送信は中原さん。詳しくは memory/pr-handoff-rule.md · from: another agent

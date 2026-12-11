# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md. 12/7 までの全文（言い回しそのまま）は memory/memory-full-2026-12-07.md。 · from: another agent

- 2026-12-11 ボットの gh（mirpet-claude の鍵）では gh pr checks は 403（Checks は fine-grained の鍵に無い）。PR の点検は gh run list -R <repo> --branch <枝> と gh run view <id> --json jobs で読む。作業役の spec にも書く · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-11 中原さんから Claude in Chrome を使ってよいと言われた（画面の作業はブラウザでオレが進めてよい。許可を求める画面・鍵の値はこれまでどおり止まって聞く） · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-11 中原さんの画面の作業は、聞かずに Claude in Chrome で作業役がどんどん進める（「一つずつ私が作業するのは面倒」）。中原さんに頼むのは、パスワード・2段階認証・最後の許可の画面とマージだけ。鍵の値は読み書きしない · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-11 本部の Notion のプロジェクトのページは全部『【型】プロジェクトのページ』の形（既定のテンプレート「プロジェクト」もこの型）。一番上の表は「確認待ち（優先順）」・欄は「確認済み」で、名前に「中原さんの」は付けない。確認済みのタスクは担当のボットが完了にする（中原さんの決め） · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-11 新しいチャットでは最初に memory/handoff-2026-12-11.md を読む（中原さんの返事待ち3つ・動いている仕事） · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-10 マージ依頼は、前の準備（道具の導入・設定）が全部済んでから出す。前提を質問の中に埋めない（中原さんが判断できないまま入れてしまった・自分で作業しないで済む形を希望） · from: Automation 受け口のタスクを進める（平日 9:00）; another agent
- 2026-12-10 新しいチャットでは最初に memory/handoff-2026-12-10.md を読む（動いている作業役・中原さんの答え待ち5つ）。前の引き継ぎ memory/handoff-2026-12-09-pm.md なども要るときに読む · from: another agent
- 2026-12-08 同じファイルを触る PR を続けて入れると、あとの PR の承認が「基準が変わった」で外れ、承認し直しても通らないことがある。main を1回取り込んで承認し直してもらうと通る（tailor #281） · from: Automation 受け口のタスクを進める（平日 9:00）; another agent
- 2026-12-07 Claude の決まり（~/.claude）とボットのメモ（~/.orca/bots）の保存の仕組みは ~/dev/claude-bots-backup（backup.sh・毎晩2:30 の自動保存・restore.sh で新しいパソコンへ戻す）。写さないのは飼い主さまなどお客さまのお名前だけ。LIVES・AIS につながる取引先の病院・先生・事務所の名前は残してよい（中原さんの決め・銀さん経由）。点検は病院・事務所・先生などがつく名前を通す形に直した · from: another agent
- 2026-12-07 チャットを軽く保つ：ホームは頼む・まとめる・渡すだけ。調べもの・作業は作業役へ。ボットの返事は1つずつ動かず、まとめて確かめる。長くなったらルフィの合図で引き継ぎを memory/ に書き、先頭に「最初に読む」を足して orca bot new-chat（中原さんの頼み） · from: another agent
- 2026-12-07 作業役は基本 Sonnet（--model claude-sonnet-5-5）。原因不明・DB や仕組みにまたがる大きな直し・2回直せなかったものだけ Opus（--model claude-opus-5-5） · from: another agent
- 2026-12-07 マージ依頼・マージ待ちには必ず PR のリンク（https://github.com/...）を書く（全ボット共通） · from: another agent
- 2026-12-07 マージのしかた：「Merge 前に main を取り込む」設定は入れない案を出し、中原さんと相談中。番号の重なりは #438 の点検で守る · from: another agent
- 2026-12-06 Google の許可（OAuth）はみるペットの mirpet-manual-automation だけで取る。orca google client export は使わない。別のアプリ名（Orca Ceed など）が出たら止めて中原さんへ。作業役の spec に必ず書く · from: another agent
- 2026-12-04 報告の流れ：中原さんはルフィのチャットしか見ない。マージ依頼・判断・報告はルフィへ。中原さんがこのチャットで答えたら、作業を終えてからルフィに「終えたこと／また見てほしいこと／マージ依頼（リンク）」の3つを handoff · from: another agent
- 2026-12-04 頼み方：クルーへは相手のチャットへ直接 handoff（相手の Notion に書かない・HQ の鍵を渡さない）。受けたら自分のプロジェクトにタスク：memory/crew-request-rules.md · from: another agent
- 2026-12-04 CI の費用の決まり：main の取り込みはぶつかったときと Merge の直前だけ。作りかけの PR は Draft。作業役の spec に必ず書く · from: another agent
- 2026-12-04 CI の見張り：ときどき見て、落ちる・流し直すむだがないか確かめる（中原さんの頼み） · from: another agent
- 2026-12-04 本部の6プロジェクトを受け持つ（全社開発基盤・旧 AI用共有ドライブの片づけ・開発運用コスト・パスワード管理・アカウントと鍵・Google Chat の通知）。中原さんは判断だけ。判断のタスクは担当を中原にして〆切を入れる（〆切は優先度で直してよい） · from: another agent
- 2026-12-04 Google Cloud は東京のまま。国内にそろえ、できるだけ閉じた環境に · from: another agent
- 2026-12-04 経理の数字はもう扱わない（マネーフォワードに集めた）。Google Cloud の経理の AI・古い GAS 4本・請求書オートメーションのきっかけは消してよく、ブラウザで代わりに押してよい。経費の申請のお知らせ（毎月の Google Chat）は使用中なので消さない · from: another agent
- 2026-12-03 Google Chat のスペースと Webhook の管理はフランキーの受け持ち：memory/chat-spaces-owner.md · from: another agent
- 2026-12-03 仕事の受け口は Notion『開発環境構築｜CI・GitHub・クラウド』。ほかのボットのタスクを保留にせず順に進める：memory/notion-intake-project.md · from: another agent
- 2026-12-03 進め方：点検は速くできるなら進めてよい。どんどん開発を進めたい。CI の流し直しはお金がかかるので、通らなければ何度も流さず止めて考える。開発を止める詰まりは「あと何分か」を必ず報告 · from: another agent
- 2026-12-03 消さないもの：Mirpet-Project の OAuth『Cloudflare Access』（d4q0）はスタッフ全員のログインの鍵。『Tailor ログイン』（cursor.com）は Grok Bot 用で、使わない形にしてよい · from: another agent
- 2026-12-02 中原さんはチャットで話すだけ。作業役の許可は自分で通し、頼むのはマージだけ：memory/feedback-no-screen-work-for-owner.md · from: another agent
- 2026-12-02 仕組みの側の赤が残った PR はマージしない（#349 だけ例外） · from: another agent
- 2026-12-02 Google Cloud の引っ越しは全部フランキー。画面の作業・決めごとは中原さんに直接聞く（ルフィは料金だけ）。カルテとマイページの AI は gemini-3.5-flash に替えてよい。使っていない4つは止めてよい。ラクトレは社内向け。予算は部屋ごとに月5,000円。名前のないログインの鍵は画面で見て進めてよい · from: another agent
- 2026-12-02 GitHub は Mirpet-nakahara と shibaron-nakahara の両方を残す（@mirpet の Google でしか見られない物があるため） · from: another agent
- 2026-12-02 開発スケジュール（Notion https://app.notion.com/p/42adca8e61ac810a8d80d22c30f08e31 ）に仕組みのプロジェクトを持つ。1開発＝1タスク。PR を出したら進行中、main に入ったら完了と完了日。日付は自分で直す。毎週月曜にルフィが見回す · from: another agent
- 2026-12-02 dependabot の更新は自動で入れてどんどん進めてよい。小さな更新は承認を待たない。守るのは「main が壊れて作ったところが戻る」ことだけ。tailor の main を守る決まりは今のままでよい · from: another agent
- 2026-12-02 澤谷先生は tailor のアプリには触らない予定、ワークスペースは使う予定 · from: another agent
- 2026-12-01 PR の渡し方：作業役が E2E を含む checks 緑まで持つ → ウソップを通さず、PR のリンク・dev で開く場所・押して見えれば OK な手順（番号つき）を中原さんに → 中原さんが確かめてマージ。マージ・本番反映・外への送信は中原さん：memory/pr-handoff-rule.md · from: another agent

- 2026-12-09 チャットが軽くならないと再度の指摘（新しいチャットで早くも4分の1）。ホームでは PR の一覧・CI の記録・作業役の中身を自分で読まず、まとめも作業役に頼む。作業役への spec はファイルを渡すだけにする

- 2026-12-10 中原さんの番のものはチャットに並べず、Notion のフランキーのプロジェクトのタスク（判断の軸・おすすめつき）にして、優先順に1件ずつ Notion リンクで渡す。準備が要る PR は準備が済んでから依頼：memory/feedback-notion-as-owner-queue.md · from: another agent; Automation 受け口のタスクを進める（平日 9:00）
- 2026-12-10 本部（HQ）の Notion は Claude の Notion コネクタ（Tailor WS）では開けない。キーチェーンの notion-hq-ws-token で API から読み書きできる。中原さんの確認待ちは『仕組み｜CI・GitHub・クラウド』の上の表「中原さんの確認待ち（優先順）」（欄「確認の優先順」）に並べる · from: another agent; Automation 受け口のタスクを進める（平日 9:00）

- 2026-12-11 文書だけの PR は担当が緑を確かめて自分でマージしてよい（コード・設定・本番データは中原さん）。知識は入口を短い索引にして話ごとに分ける：memory/feedback-doc-pr-self-merge.md · from: Automation CI のむだの見張り（平日 10・13・16時）; another agent; Automation 受け口のタスクを進める（平日 9:00）

- 2026-12-11 Notion の埋め込みのデータベースは、タイトルを非表示・ビューの表示タイプは「テキストのみ」が絶対の決まり（~/.claude/CLAUDE.md の Notion の決まり 9 に書いた）。プロジェクトの型は「確認待ち→ゴール→今の状態→タスク→進め方・決まり→リンク→これまでの経緯（中原さんの形）」。受け口・関わる人は要らない · from: Automation 受け口のタスクを進める（平日 9:00）; another agent

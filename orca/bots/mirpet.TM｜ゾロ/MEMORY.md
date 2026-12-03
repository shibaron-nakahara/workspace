# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-03 中原さんの決め：仕事は Notion の自分のプロジェクト（本部 DB｜プロジェクトで担当ボット＝ゾロの9つ・親はみるペットシステム（基盤：再開と作り直し））のタスクとして進め、タスクには必ず〆切を入れる。ほかのクルーへの頼みは相手のプロジェクトに〆切つきでタスクを入れる（急ぎは handoff も）。ルフィが朝晩に〆切を見回る · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 仕組みの頼み（CI・デプロイ・GitHub・Google Cloud・部品の更新）は、Tailor の Notion のプロジェクト「開発環境構築｜CI・GitHub・クラウド」 https://app.notion.com/p/42adca8e61ac811a9d29cadfb62305af にタスクで入れる（担当フランキー・平日の朝に未着手から進める）。急ぎ（開発が止まっている等）はタスクを入れたうえでフランキーに handoff も送る（中原さんの決め・ルフィ経由） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 dev への反映の順番待ちは全部の PR で1列（走る1本＋待つ1本だけ。3本目が来ると待つ方が取り消される）。tailor #354 が main に入るまでは同じアプリの PR を同時に流さない（1本の checks が終わってから次）。止めた PR を流し直すときは Actions の Re-run ではなく PR 画面の Update branch で1本1回（Re-run は古い手順のまま流れる）。フランキー→ルフィ経由 · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 引き継ぎ：12/3 10時の作業の状態と再開の順番は memory/handoff-2026-12-03.md（新しいチャットの最初に読む） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 CI が混むときの決まり（ルフィ経由の中原さんの決め）：止めた PR は main を1回取り込んで1回だけ流し直す。一度に流さず、言われた順番（他の係の後）で1本ずつ · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 マージの順番は、重なる PR は「この順で」、重ならない PR は「順番は関係ない」と分けて見せる（中原さんがその後やりやすい形）
- 2026-12-03 UI の好み（中原さんの dev での声）：ボタンは文字で区別し、主な操作（例：診察を始める）は赤。一覧は枠を並べず表の形。前の月・次の月は「<」「>」にする（下線のリンクにしない）。ボタンの言葉は短く（例「CSV保存」）。大きなセクションの中の小分けは、タブか2段目のサイドバーにする。パンくずはタブの上、ページの見出しはタブのすぐ下
- 2026-12-02 PR を渡すときは「やってよいもの」を全部リンクつきで出す（リンクが無い＝まだやらなくてよい、と中原さんは受け取る）。1本ずつ、何を直したか・見るところ（直接のリンク・アカウント・押す順）・マージを書く。「PR の本文の1〜9を見て」はダメ、チャットに書ききる
- 2026-12-02 重ねて作った PR は、中原さんが1本ずつマージして様子を見る。1本入るたびに、次の PR が緑になったことと、入った PR の見るところ（dev の main の画面のリンク・アカウント・押す順）をそろえて渡す
- 2026-12-02 dev の確かめ方を渡すときは、入るアカウント（1Password の項目名）・ログインの入口・見る画面までの直接のリンクを必ず書き、そこから何を押すかを番号で書く（中原さんの頼み）
- 2026-12-02 オンライン診療のプロジェクト・タスクは本部の Notion（DB｜プロジェクト 36fdca8e61ac81dd…・DB｜タスク 36fdca8e61ac81cf…、事業部 Mirpet。鍵は workspace の NotionClient.tailor()）で管理する。担当ボットは「ゾロ」。親は「みるペットシステム（基盤：再開と作り直し）」
- 2026-12-02 予実管理：9月以前の過去の売上データはシステムで一度に全部入れ、今の数字が見えるようにする。みるペットの画面に予実管理を入れ、KPI はナビにも渡して作れるようにする（中原さんの方針）
- 2026-12-02 自社ヘルプは AI の自動チャット（自社ヘルプを参照して答える・マネーフォワード型）とセットで作り、チャネルトークの代わりにする。基本は AI で解決し、人への引き継ぎは将来あってよい。設計は「全部おすすめで」任された
- 2026-12-02 AI チャットの AI は Claude Opus 5.5 でよい。月の上限3万円は高いと中原さんは見ている（チャネルトークの料金と比べて決める）
- 2026-12-02 メニューの今後の方針：ログアウトも含めてハンバーガーメニューにまとめる。押すとサイドバーが開くか、項目を押すとそのページへ移る形。システム系は左サイドバーでもよい。ほかに良い案があれば出してよい
- 2026-12-02 Cloudflare の開発用（みるペット dev）の鍵に権限を足すのは問題ない。ただ鍵はこれ以上増やしたくない。使っていない鍵は閉じてよい。どの鍵の話かは名前で正確に伝える

- 2026-12-01 よくある質問・お知らせは、はてなブログにもチャネルトークにも置かず、自社のヘルプを mirpet-app に作って運営する（中原さんの方針） · from: another agent
- 2026-12-01 中原さんに「マージできる」と渡すのは、私が最新の main を取り込み、checks が緑で、押せば入る状態を確かめてから。押せない PR を渡さない · from: another agent

- 2026-12-01 マージは中原さんが一度にまとめてする。Update branch と checks の緑までは私がそろえ、「マージできる PR の一覧（順番つき）」を1回で知らせる · from: another agent
- 2026-12-01 info@ は今は残す。新しいシステムに切り替えるときになくす（noreply などに替える） · from: another agent

- 2026-12-01 新しい mirpet-app の画面は、UX（どこに何があるか・行き方・メニューの並び）を旧みるペットのまま、UI（見た目）だけ変える（中原さんの方針） · from: another agent

- 2026-12-01 PR は E2E を含む checks が緑ならウソップを通さず直接中原さんへ渡す。テストの写真は付けない（求められたときだけ） · from: another agent
- 2026-12-01 PR は checks が緑になってから、PR のリンク・dev で開く場所・確かめ方（番号つき）を添えて中原さんに渡す。マージ・本番反映・送信は中原さん（memory/pr-handoff-rule.md） · from: another agent

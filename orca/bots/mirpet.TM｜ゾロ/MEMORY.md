# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-09 新しいチャットでは最初に memory/handoff-2026-12-09.md を読む（12/9 朝の作業の状態と再開の順番） · from: another agent
- 2026-12-08 画面に説明文を書かない（全アプリ共通・中原さん）。要るときはページ最下部のトグルか「？」マーク＋ホバーのポップアップ。今ある画面も触るときに直す。ワーカーの spec に必ず書く（memory/ui-no-explanation-text.md） · from: another agent
- 2026-12-07 「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンクを一緒に書く。リンクが無いと中原さんは何もできない（全ボット共通・中原さんの強い指摘・ルフィ経由） · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara; Automation ヘルプの公開ページと AI チャットの画面に取りかかる（12/7・保留が解けていれば） <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-07 作業役は基本 Sonnet で立てる（worker-start に --model claude-sonnet-5-5）。原因の分からない不具合・DB や仕組みにまたがる大きな直し・Sonnet で2回直せなかったものだけ --model claude-opus-5-5（中原さんの決め・ルフィ経由） · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara; Automation ヘルプの公開ページと AI チャットの画面に取りかかる（12/7・保留が解けていれば） <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-07 ルフィから「ホームのチャットを新しくする」と届いたら：今の作業の引き継ぎを memory/ に書き、MEMORY.md の先頭に「新しいチャットでは最初に memory/<そのファイル> を読む」と1行足し、ホームのチャットで orca bot new-chat を実行する（中原さんの頼み） · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara; Automation ヘルプの公開ページと AI チャットの画面に取りかかる（12/7・保留が解けていれば） <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-07 開いたままの PR は毎日1回ぜんぶ片づける：緑で中身もよい→リンク付きでマージ依頼をルフィに1通／赤・ぶつかり→作業役で直す／要らない→閉じて番号と理由をルフィに／判断待ち→何を決めるかを1行で（中原さんの頼み） · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara; Automation ヘルプの公開ページと AI チャットの画面に取りかかる（12/7・保留が解けていれば） <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-07 旧みるペット（mirpet.co.jp）のコードは手元の /Users/nakadai/dev/mirpet にある（Laravel）。旧 Admin の画面や文面の確かめはここを読む · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara; Automation ヘルプの公開ページと AI チャットの画面に取りかかる（12/7・保留が解けていれば） <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-06 Google の許可（OAuth）は、みるペットの Google Cloud のアプリ（プロジェクト mirpet-manual-automation）だけで取る（中原さんの決め・ルフィ経由）。`orca google client export` の入口は最後に入れた別の会社のアプリ（12/6 は Ceed の「Orca Ceed」）になるので使わない。アプリは `orca google status --json` の accounts[].app.projectId で確かめる。許可の画面に別のアプリ名が出たら止めて中原さんに知らせる。ワーカーの spec にも必ず書く · from: another agent; GitHub mirpet-inc/mirpet-app, Mirpet-nakahara <https://github.com/mirpet-inc/mirpet-app/pull/119>
- 2026-12-06 みるペットの Notion（info@）に、担当ボット別のダッシュボードを置く方針（中原さん）。プロジェクト3つの形で進めることも中原さんが了承した
- 2026-12-04 CI の費用を下げる決まり（フランキー・ルフィ GO。12/1〜4 で84ドル・予算50ドル）：ワーカーの spec に必ず書く。1) main の取り込みは、ぶつかったときと Merge の直前だけ（取り込むだけの push はしない） 2) 作りかけの PR は下書き（Draft）で出し、できてから「レビュー待ち」にする · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-04 中原さんがこのチャットで返事をしたら、その返事にもとづく作業を最後まで終えてから、ルフィに handoff で短く知らせる：何を終えたか／中原さんにまた見てほしいこと（あれば）／マージ依頼（あれば・PR のリンク）。途中で中原さんの判断が要るものも同じくルフィに上げる（ルフィが中原さんにチャットを見に来るよう伝える・中原さんの決め） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-04 ほかのクルーへの頼み方（中原さんの決め）：1) 相手のチャットへ直接 handoff で送る。相手の Notion の表には書かない（ほかの事業部の Notion の鍵も渡さない） 2) 受けた側がすり合わせてから自分のプロジェクトに〆切つきのタスクを作る（私が受けたときも同じ） 3) 頼みにくいときはルフィに上げる 4) 仕組みの頼みはフランキーへ handoff（正本は HQ の『仕組み｜CI・GitHub・クラウド』） 5) 中原さんにマージを頼むときは、PR のリンクに『マージ依頼』と書いてルフィに上げる。自分の仕事は自分のプロジェクトのタスクで進め、〆切を入れる（ルフィが朝夕に見回る） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-04 ゾロは持っているものが大きすぎると中原さんは見ている。プロジェクトそのものが合っているかとタスクを整理し、まとめられるタスクはまとめる。ゾロが受け持たないみるペットのタスクはルフィに上げる（新しい係を立てるかはルフィが決める）
- 2026-12-04 dev で見て出た追加の直しは、今の PR は問題がなければそのままマージし、新しい PR で出す（中原さんの進め方）
- 2026-12-04 UI の好み（中原さんの dev での声・その2）：一覧（要対応・診察）は縦一列の表にして、日付とステータスがひと目で見えるようにする。最初は全部を出し、ボタン1つで「診察待ち」「チャット相談」などに絞れるようにする。行の操作は右側のボタンにする。編集は文字のリンクにせずボタンにする。並び替えは枠のない上下の矢印か、Notion のような左端の6点ドラッグにする。「送信済み」は文字が潰れない、終わったとわかる表示にする
- 2026-12-04 自動送信の入・切は、1つのボタンを押すたびに切り替わる形にし、切り替える前に「本当に切りますか／入れますか」の確認を出す（中原さんの頼み）
- 2026-12-04 画面の組み立ての方針：ホーム画面を作り、そこにお知らせを出す。お知らせには専用のページも置き、新しいお知らせは通知で届くようにする。各種設定はお知らせより下に置き、歯車のマークにする。分析などは、一番左に大きなメニュー（診察一覧・分析など）、2列目にその中の小分け（月次売上集計など）、その右に中身を置く。左のサイドメニューと右の目次で同じものを重ねない
- 2026-12-04 月の締め（PAY.JP の突き合わせ→病院さまへの確定メール）は、今後は自動化したい（中原さん）。11月分の自動の確かめは合っていて、中原さんが本番から送信した
- 2026-12-04 領収書の登録番号 T9010001197875 は、今の会社の番号として正しい（法人番号と同じ）と中原さんが確かめた
- 2026-12-04 病院さまへの振込：20日が日曜にあたる12月は18日（金）に振り込む。振込の設定まで、中原さんにリマインドする
- 2026-12-04 私のプロジェクトとタスクは、みるペットの Notion（info@・鍵 notion-mirpet-ws-token）の DB｜mirpetプロジェクト（42a79df0-05dd-81f7-935a-c7b3b08f02bd）と DB｜mirpetタスク（42a79df0-05dd-81b5-bcc3-ef2b1c1ebc43）に置く。ゾロはみるペットから出ない（HQ は本部だけ、Tailor の古い表も使わない）。プロジェクトは3つ：みるペットのアプリの開発（開発の仕事はぜんぶここ）・みるペットのお客さま対応（自社ヘルプとお問い合わせ）・みるペットサイトリニューアル。タスクには〆切、中原さんの判断は担当を中原さん（中原さんの決め・ルフィ経由） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 Google Chat に知らせるときは Webhook の URL を書き写さず 1Password から引く（タグ google-chat-webhook・名前 google-chat-webhook-<スペース>-<用途>・保管庫「本部｜システム（会社の土台）」と「本部｜システム開発」）。op item list --tags google-chat-webhook で探して op read。一覧は workspace の knowledge/chat_webhook_1password.md（フランキー→ルフィ経由） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 CI が混むときの決まり（ルフィ経由の中原さんの決め・フランキーの手順）：dev への反映の順番待ちは全部の PR で1列（走る1本＋待つ1本だけ。3本目が来ると待つ方が取り消される）。一度に流さず、言われた順番（他の係の後）で、1本の checks が終わってから次を流す（tailor #354 が main に入るまで）。止めた PR は main を1回取り込んで1回だけ流し直す。流し直しは Actions の Re-run ではなく PR 画面の Update branch で（Re-run は古い手順のまま流れる） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 引き継ぎ：12/3 10時の作業の状態と再開の順番は memory/handoff-2026-12-03.md（新しいチャットの最初に読む） · from: another agent; Automation マージ準備の見回り（#86 のあと）; Automation マージ準備の見回り（2回目）; Automation マージ準備の見回り（3回目）; Automation 本番への反映の見回り（#99）; Automation 本番への反映の見回り（#99・2回目）; GitHub mirpet-inc/mirpet-app, mirpet-cla <https://github.com/mirpet-inc/mirpet-app/pull/115/checks>
- 2026-12-03 マージの順番は、重なる PR は「この順で」、重ならない PR は「順番は関係ない」と分けて見せる（中原さんがその後やりやすい形）
- 2026-12-03 UI の好み（中原さんの dev での声）：ボタンは文字で区別し、主な操作（例：診察を始める）は赤。一覧は枠を並べず表の形。前の月・次の月は「<」「>」にする（下線のリンクにしない）。ボタンの言葉は短く（例「CSV保存」）。大きなセクションの中の小分けは、タブか2段目のサイドバーにする。パンくずはタブの上、ページの見出しはタブのすぐ下
- 2026-12-02 PR を渡すときは「やってよいもの」を全部リンクつきで出す（リンクが無い＝まだやらなくてよい、と中原さんは受け取る）。1本ずつ、何を直したか・見るところ（直接のリンク・アカウント・押す順）・マージを書く。「PR の本文の1〜9を見て」はダメ、チャットに書ききる
- 2026-12-02 重ねて作った PR は、中原さんが1本ずつマージして様子を見る。1本入るたびに、次の PR が緑になったことと、入った PR の見るところ（dev の main の画面のリンク・アカウント・押す順）をそろえて渡す
- 2026-12-02 dev の確かめ方を渡すときは、入るアカウント（1Password の項目名）・ログインの入口・見る画面までの直接のリンクを必ず書き、そこから何を押すかを番号で書く（中原さんの頼み）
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

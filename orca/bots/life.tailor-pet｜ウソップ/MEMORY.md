# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-04 中原さん：請求書の単価表で品目を1つずつ分けて並べる見せ方は好まない（AIっぽく見づらい）。違う見せ方にする。
- 2026-12-04 中原さん：マージなどがある程度片付いた区切りで、コンテキストを刷新するためにチャットを乗り換える方針。
- 2026-12-03 中原さん：業務委託の請求書では源泉徴収を引かない。本人が「提出する」ボタンを押して提出すれば OK で、本人へのメールは控えだけでよい。
- 2026-12-03 中原さん：請求書の単価は品目ごとに全員同じだが、その人に払うマージンの割合は人によって変わる。契約内容や単価も将来は人ごとに調整できる形にしたい。
- 2026-12-03 中原さんの希望：Money Forward の契約で契約書を送って OK をもらったら、口座情報などの必要事項を集め、それが Money Forward に自動で入るところまで自動化したい。
- 2026-12-02 中原さんの決定：このボット（チャット）は今後 life.tailor-pet.com（apps/life）の修正・開発を進める場所。 · from: another agent
- 2026-12-02 life の開発の予定表とリストは、Notion の Tailor WS のプロジェクト「スタッフアプリ（トレーナー・トリマー共通の業務画面）」（https://app.notion.com/p/423dca8e61ac81c1a4f7e775094e6917 ）に置く。タスクは Tailor｜タスク管理表に、実行日と〆切を入れて足す。 · from: another agent
- 2026-12-02 中原さん：開発の管理はタスクと分けない。1つの開発＝Tailor｜タスク管理表の1タスクで完結させる（別の開発管理表は作らない）。 · from: another agent
- 2026-12-02 中原さん：業務委託の請求書は life に置く。対象はトレーナー（のちにトリマー）。獣医師・看護師は life に入れない（やるならシフト管理アプリ側）。病院向けとトレーナー向けは分ける。life では今後トレーナーのシフト管理もする予定。 · from: another agent
- 2026-12-02 中原さん：開発はどんどん進めてよい。裏で ultracode を使ってもよいが、進み具合はこのチャットで見えるように。 · from: another agent
- 2026-12-02 中原さん：life は全員スマホで見る前提。パソコンはほかのアプリと同じ左サイドバー、スマホはマイページのようなハンバーガーメニュー。担当の子には飼い主さまの名字（姓だけ）を付けて出す。
- 2026-12-03 引き継ぎ：進めている開発と残りは memory/handoff-2026-12-03.md（新しいチャットで最初に読む）。 · from: another agent; Automation PR #332 の E2E の流し直しの結果; Automation PR #332 の E2E の流し直しの結果（2回目）
- 2026-12-03 中原さん：CI が混むので、PR の流し直しは main を1回取り込んで1本1回まで。順番は LINE → カルテ #330・マイページ #325 → 各係。 · from: another agent; Automation PR #332 の E2E の流し直しの結果; Automation PR #332 の E2E の流し直しの結果（2回目）
- 2026-12-03 CI の決まり：Actions の Re-run は使わず、main の取り込み（Update branch）で流し直す。同じアプリの PR は同時に流さない（1本の checks が終わってから次）。 · from: another agent
- 2026-12-03 中原さん：画面の言葉は体言止め・漢字の名詞で短く（例「名簿管理」。「名簿の管理」は不可）。
- 2026-12-03 中原さん：life のパソコン画面は karte と同じく左端にアイコンの列。アイコンを押すとその分類の2列目のサイドバーが開く。大分類は Tailor Edu・Tailor Salon・Life Care 設定（招待・契約状況の修正＝名簿管理）。スマホのメニューは画面の高さいっぱいの引き出しで、閉じるで全部閉じる。
- 2026-12-03 中原さんの決め：life の変更が main にマージされたら、そのたびにロビン（ops.tailor-pet｜ロビン）へ「何が変わったか（画面・操作・言葉）と PR のリンク」を handoff で知らせる。試験・仕組みだけの直しは知らせない。 · from: another agent
- 2026-12-03 Google Chat の Webhook は URL を書き写さず 1Password から引く（タグ google-chat-webhook、名前 google-chat-webhook-<スペース>-<用途>。op item list --tags google-chat-webhook → op read）。説明は mirpet-inc/workspace の knowledge/chat_webhook_1password.md。 · from: another agent
- 2026-12-04 中原さんの決め：ウソップは開発だけ（スタッフアプリ・Edu 記録基盤・Edu 申込〜決済の作り直し・Edu/Salon スタッフ向けマニュアル）。Life Care の事業・新サービスの15件は lifecare｜ヤマトに渡した。
- 2026-12-04 中原さんの決め：中原さんは手を動かさず判断だけ。判断が要るときは Notion のタスクの担当者を中原さんにして〆切を入れる。 · from: another agent
- 2026-12-04 中原さんの決め：仕組み（CI・デプロイ・GitHub・Google Cloud・Cloudflare・部品の更新・鍵と1Password・Chat の Webhook）の頼みは、HQ の Notion『仕組み｜CI・GitHub・クラウド』（https://app.notion.com/p/42b1c4eb396c81859c81fce843ef07b7 、担当フランキー）に〆切つきタスクで入れる。急ぎはフランキーに直接 handoff も。 · from: another agent
- 2026-12-04 中原さんの決め：ほかのクルーへの頼みは相手のチャットへ直接 handoff（相手の Notion に直接書かない）。受けた側がすり合わせて自分のプロジェクトに〆切つきタスクを作る。頼みにくいときはルフィ経由。仕組みはフランキー。中原さんにマージを頼むときは、PR のリンクに「マージ依頼」と書いてルフィに上げる。 · from: another agent; Automation PR #332 の E2E の流し直しの結果; Automation PR #332 の E2E の流し直しの結果（2回目）; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, Mirpet-nakahara
- 2026-12-04 中原さんの決め：中原さんがこのチャットで返事をしたら、その作業を終えてからルフィに handoff で「何を終えたか／中原さんにまた見てほしいこと／マージ依頼（PR リンク）」の3つを短く知らせる。途中で判断が要るものもルフィに上げる。 · from: another agent
- 2026-12-04 中原さんの決め：Edu は記録より申込（申込・決済・売り方・冊子）を先に進める。 · from: another agent
- 2026-12-04 CI の費用の決まり：main の取り込みは、ぶつかったときと Merge の直前だけ（取り込むだけの push はしない）。作りかけの PR は Draft で出し、できてから「レビュー待ち」にする。作業役の指示に必ず入れる。 · from: another agent

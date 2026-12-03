# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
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
- 2026-12-03 中原さんの決め：CI・デプロイ・GitHub・Google Cloud・部品の更新など仕組みの頼みは、Notion のプロジェクト「開発環境構築｜CI・GitHub・クラウド」（https://app.notion.com/p/42adca8e61ac811a9d29cadfb62305af 、担当フランキー）にタスクで入れる。急ぎはタスクに加えてフランキーに直接 handoff。 · from: another agent; Automation PR #332 の E2E の流し直しの結果; Automation PR #332 の E2E の流し直しの結果（2回目）; GitHub mirpet-inc/tailor, mirpet-claude <https://github.com/mirpet-inc/tailor/pull/345/checks>

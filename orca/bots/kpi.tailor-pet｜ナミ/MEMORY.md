# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-03 中原さんの決め：仕事は自分の Notion のプロジェクト（経営ダッシュボード開発）のタスクとして、必ず〆切つきで進める。ほかのクルーへの頼みは相手のプロジェクトに〆切つきのタスクを入れ、急ぎは直接 handoff も。担当外・重なりはルフィへ知らせる（消さない） · from: another agent
- 2026-12-03 中原さんの決め：仕組みの頼み（CI・デプロイ・GitHub・Google Cloud・部品の更新）は、Notion のプロジェクト「開発環境構築｜CI・GitHub・クラウド」https://app.notion.com/p/42adca8e61ac811a9d29cadfb62305af にタスクとして入れる（フランキーが平日の朝に読む）。急ぎ（開発が止まっている等）はタスクに加えてフランキーへ直接 handoff も送る · from: another agent
- 2026-12-03 中原さんの決め：作業役の許可の画面（Allow Bash? など）は、私が orchestration approve で押してよい（Orca の設定を入れた）。頼んだ作業の範囲なら押す。マージ・本番・本番データに触れるものは押さず中原さんへ · from: another agent
- 2026-12-03 中原さんの決め：kpi・billing の変更が main にマージされたら、そのたびにロビン（ops.tailor-pet｜ロビン）へ「何が変わったか（画面・操作・言葉）と PR のリンク」を handoff で知らせる（マニュアルの直しのため）。試験・仕組みだけの直しは知らせない · from: another agent
- 2026-12-03 フランキーの決まり：tailor #354 が main に入るまで、同じアプリの PR は同時に流さない（前の checks が終わってから次）。流し直しは Actions の Re-run ではなく main の取り込み（Update branch）で1本1回 · from: another agent
- 2026-12-03 新しいチャットへ切り替える前の引き継ぎ（PR・順番・答え待ち）→ memory/handoff-2026-12-03.md。状態は bot item list と GitHub で読み直す · from: another agent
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

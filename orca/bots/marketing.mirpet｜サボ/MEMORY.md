# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-07 作業役は基本 Sonnet（worker-start に --model claude-sonnet-5-5）。むずかしい直し（原因不明の不具合・DB や仕組みにまたがる大きな直し・Sonnet で2回直せなかったもの）だけ --model claude-opus-5-5（中原さんの決め） · from: another agent
- 2026-12-07 ルフィから「ホームのチャットを新しくする」と届いたら：今の作業の引き継ぎを memory/ に書き、MEMORY.md の先頭に「新しいチャットでは最初に memory/<そのファイル> を読む」と1行足してから、ホームのチャットで orca bot new-chat を実行する（中原さんの頼み） · from: another agent

- 2026-12-07 中原さんに「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンクを一緒に書く（全ボット共通・中原さんの強い指摘）。リンクが無いと中原さんは何もできない · from: another agent

- 2026-12-04 中原さんの許可：自分のプロジェクトの Notion のタスク・〆切の整理は、確認なしで進めてよい（「進めてもらって問題ない」） · from: another agent

- 2026-12-04 中原さんがこのチャットで返事をしたら、その返事にもとづく作業を最後まで終えてから、ルフィに handoff で知らせる（中原さんの決め）。中身は短く3つ：何を終えたか／中原さんにまた見てほしいこと（あれば）／マージ依頼（あれば・PR のリンク）。途中で中原さんの判断が要るものも同じくルフィへ · from: another agent

- 2026-12-04 ほかのクルーへの頼み方（中原さんの決め）：相手のチャットへ直接 handoff で送る。相手の Notion の表には書かない／受けたら話をすり合わせて自分のプロジェクトに〆切つきタスクを作る／頼みにくいときはルフィに上げる／仕組みの頼みはフランキー（正本は HQ の『仕組み｜CI・GitHub・クラウド』）／中原さんへのマージ依頼は PR のリンクに「マージ依頼」と書いてルフィに上げる／中原さんが決めることだけルフィへ。開発は各アプリの係（オンライン診療＝ゾロ、公式サイト・LP＝ビビ ほか） · from: another agent
- 2026-12-04 オンライン診療事業部のものは、みるペットの Notion（鍵 notion-mirpet-ws-token）に置く。HQ は本部だけ。自分の7件は DB｜mirpetプロジェクト（42a79df0-05dd-81f7-935a-c7b3b08f02bd）で担当ボットが自分のもの、タスクは DB｜mirpetタスク（42a79df0-05dd-81b5-bcc3-ef2b1c1ebc43）。進み具合の値は英語（Not started／In progress／Done）。担当の選択肢は中原・浅沼・Claude だけ。タスクには必ず〆切 · from: another agent
- 2026-12-04 EDUWARD Press 連載は浅沼先生の担当で、担当ボットは付けない（中原さんの指示）。自分のプロジェクトではない · from: another agent
- 2026-12-04 Notion のページの一番上にブロックを足すには、Notion-Version 2026-03-11 で children の追加に position {type: start} を付ける。別ページのリンクドビューは 2025-09-03 の POST /v1/views（create_database.parent と position.after_block）で作れる · from: another agent
